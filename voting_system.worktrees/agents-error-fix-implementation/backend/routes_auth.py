"""Authentication & biometric verification routes."""

from datetime import datetime, timedelta
import re
import secrets
from flask import Blueprint, jsonify, request, session
from backend.db import euclidean_distance, generate_otp, get_voter, get_voters, otp_storage
from backend.ml_security import ml_analyzer

auth_bp = Blueprint('auth', __name__)


def validate_aadhar(aadhar):
    if not re.match(r'^\d{12}$', aadhar):
        return False, 'Aadhaar must be exactly 12 digits'
    voter = get_voter(aadhar)
    if not voter:
        return False, 'Aadhaar not registered in this constituency'
    if voter['has_voted']:
        return False, 'This Aadhaar has already been used to vote today'
    return True, 'Valid Aadhaar'


@auth_bp.route('/api/validate-aadhar', methods=['POST'])
def validate_aadhar_ep():
    try:
        data = request.get_json() or {}
        aadhar = (data.get('aadhar') or '').strip()
        bio_type = (data.get('bioType') or '').strip()

        if not aadhar or not bio_type:
            return jsonify({'success': False, 'message': 'Aadhaar and biometric type are required'}), 400

        valid, msg = validate_aadhar(aadhar)
        if not valid:
            return jsonify({'success': False, 'message': msg}), 400

        voter = get_voter(aadhar)
        ip = request.environ.get('HTTP_X_FORWARDED_FOR', request.remote_addr)
        ml_result = ml_analyzer.analyze(aadhar, bio_type, ip)

        otp = generate_otp()
        otp_storage[aadhar] = {
            'otp': otp,
            'expires_at': datetime.now() + timedelta(minutes=10),
            'attempts': 0,
            'bio_type': bio_type,
            'ml_result': ml_result
        }

        voter_id = f'VID{secrets.token_hex(6).upper()}'
        session['voter_id'] = voter_id
        session['aadhar'] = aadhar
        session['otp_verified'] = False
        session['auth_verified'] = False

        print(f'[LOGIN] Aadhaar: {aadhar[-4:]}XXXX | OTP: {otp}')

        return jsonify({
            'success': True,
            'message': 'Identity confirmed',
            'voter_name': voter['name'],
            'phone_last4': voter['phone'][-4:] if voter.get('phone') else '****',
            'otp_demo': otp,
            'ml_analysis': ml_result
        })
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500


@auth_bp.route('/api/verify-otp', methods=['POST'])
def verify_otp_ep():
    try:
        data = request.get_json() or {}
        aadhar = session.get('aadhar')
        provided = (data.get('otp') or '').strip()

        if not aadhar:
            return jsonify({'success': False, 'message': 'Session expired. Please login again.'}), 401

        if aadhar not in otp_storage:
            return jsonify({'success': False, 'message': 'OTP expired. Please request a new one.'}), 400

        rec = otp_storage[aadhar]
        if rec['attempts'] >= 3:
            return jsonify({'success': False, 'message': 'Too many failed attempts. Please request a new OTP.'}), 429

        if datetime.now() > rec['expires_at']:
            del otp_storage[aadhar]
            return jsonify({'success': False, 'message': 'OTP has expired. Please request a new one.'}), 400

        if rec['otp'] != provided:
            rec['attempts'] += 1
            left = 3 - rec['attempts']
            return jsonify({'success': False, 'message': f'Incorrect OTP. {left} attempt(s) remaining.', 'attempts_left': left}), 400

        del otp_storage[aadhar]
        session['otp_verified'] = True
        session['auth_verified'] = True

        return jsonify({'success': True, 'message': 'Identity verified successfully!', 'can_vote': True})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500


@auth_bp.route('/api/resend-otp', methods=['POST'])
def resend_otp():
    try:
        aadhar = session.get('aadhar')
        if not aadhar:
            return jsonify({'success': False, 'message': 'Session expired.'}), 401

        otp = generate_otp()
        bio_type = otp_storage.get(aadhar, {}).get('bio_type', 'fingerprint')
        otp_storage[aadhar] = {
            'otp': otp,
            'expires_at': datetime.now() + timedelta(minutes=3),
            'attempts': 0,
            'bio_type': bio_type
        }
        print(f'[RESEND OTP] Aadhaar: {aadhar[-4:]}XXXX | OTP: {otp}')

        voter = get_voter(aadhar)
        return jsonify({
            'success': True,
            'message': f'New OTP sent to mobile ending in {voter["phone"][-4:]}',
            'otp_demo': otp,
            'expires_in': 180
        })
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500


@auth_bp.route('/api/verify-face', methods=['POST'])
def verify_face_ep():
    """Server-side biometric face verification setting session auth_verified."""
    try:
        aadhar = session.get('aadhar')
        if not aadhar:
            return jsonify({'success': False, 'message': 'Session expired. Please login again.'}), 401

        data = request.get_json() or {}
        live_descriptor = data.get('face_descriptor')
        if not live_descriptor or not isinstance(live_descriptor, list):
            return jsonify({'success': False, 'message': 'Valid face descriptor required'}), 400

        voter = get_voter(aadhar)
        if not voter or 'face_descriptor' not in voter:
            return jsonify({'success': False, 'message': 'Face data not found for this Aadhaar.'}), 404

        dist = euclidean_distance(live_descriptor, voter['face_descriptor'])
        if dist < 0.6:
            session['auth_verified'] = True
            return jsonify({'success': True, 'message': 'Biometric face verified', 'distance': round(dist, 4)})

        return jsonify({'success': False, 'message': 'Face mismatch. Please try again.', 'distance': round(dist, 4)}), 401
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500


@auth_bp.route('/api/verify-biometric-sim', methods=['POST'])
def verify_biometric_sim():
    """Authorizes simulated hardware/iris scan for active voter session."""
    aadhar = session.get('aadhar')
    if not aadhar:
        return jsonify({'success': False, 'message': 'Session expired. Please login again.'}), 401
    data = request.get_json() or {}
    method = data.get('method')
    if method not in ('fingerprint', 'eye'):
        return jsonify({'success': False, 'message': 'Unsupported method'}), 400
    session['auth_verified'] = True
    return jsonify({'success': True, 'message': f'{method} verification confirmed'})


@auth_bp.route('/api/get-voter-face')
def get_voter_face():
    try:
        aadhar = request.args.get('aadhar')
        if not aadhar:
            return jsonify({'success': False, 'message': 'Aadhaar is required'}), 400

        voter = get_voter(aadhar)
        if not voter:
            return jsonify({'success': False, 'message': 'Voter not found'}), 404

        if 'face_descriptor' not in voter:
            return jsonify({'success': False, 'message': 'Face data not found for this Aadhaar. Please register your face.'}), 404

        return jsonify({'success': True, 'face_descriptor': voter['face_descriptor']})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500


@auth_bp.route('/api/identify-by-face', methods=['POST'])
def identify_by_face():
    try:
        data = request.get_json() or {}
        face_descriptor = data.get('face_descriptor')

        if not face_descriptor:
            return jsonify({'success': False, 'message': 'Face descriptor required'}), 400

        all_voters = get_voters()
        best_match = None
        min_dist = 0.5

        for _, voter in all_voters.items():
            if 'face_descriptor' in voter:
                dist = euclidean_distance(face_descriptor, voter['face_descriptor'])
                if dist < min_dist:
                    min_dist = dist
                    best_match = voter

        if best_match:
            return jsonify({
                'success': True,
                'message': 'Citizen identified successfully',
                'name': best_match['name'],
                'aadhar_masked': f'XXXX XXXX {best_match["aadhar"][-4:]}',
                'phone_masked': f'XXXXXX{best_match["phone"][-4:]}',
                'has_voted': best_match['has_voted']
            })
        return jsonify({'success': False, 'message': 'Citizen not found in national registry'}), 404
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500
