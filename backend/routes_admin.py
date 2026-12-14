"""Administrator-only authentication, voter enrollment, registry, and audit routes."""

from datetime import datetime, timedelta
import re
from flask import Blueprint, jsonify, request, session
from werkzeug.security import check_password_hash
from backend.config import ADMIN_PASS_HASH, ADMIN_USER
from backend.db import (
    delete_voter_by_aadhar,
    euclidean_distance,
    generate_otp,
    get_voter,
    get_voters,
    otp_storage,
    register_voter,
    verify_ledger_integrity,
)
from backend.ml_security import ml_analyzer

admin_bp = Blueprint('admin', __name__)


@admin_bp.route('/api/admin/login', methods=['POST'])
def admin_login():
    data = request.get_json() or {}
    username = (data.get('username') or '').strip()
    password = (data.get('password') or '').strip()
    if username == ADMIN_USER and check_password_hash(ADMIN_PASS_HASH, password):
        session['is_admin'] = True
        return jsonify({'success': True, 'message': 'Administrator authorized'})
    return jsonify({'success': False, 'message': 'Invalid administrator credentials'}), 401


@admin_bp.route('/api/admin/logout', methods=['POST'])
def admin_logout():
    session['is_admin'] = False
    return jsonify({'success': True, 'message': 'Logged out'})


@admin_bp.route('/api/reg-otp-send', methods=['POST'])
def reg_otp_send():
    if not session.get('is_admin'):
        return jsonify({'success': False, 'message': 'Administrator authentication required'}), 401
    try:
        data = request.get_json() or {}
        phone = data.get('phone')
        if not phone:
            return jsonify({'success': False, 'message': 'Phone number required'}), 400

        otp = generate_otp()
        otp_storage[f'reg_{phone}'] = {
            'otp': otp,
            'expires_at': datetime.now() + timedelta(minutes=5)
        }
        print(f'[REG-OTP] Phone: {phone} | OTP: {otp}')
        return jsonify({'success': True, 'otp_demo': otp})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500


@admin_bp.route('/api/reg-otp-verify', methods=['POST'])
def reg_otp_verify():
    if not session.get('is_admin'):
        return jsonify({'success': False, 'message': 'Administrator authentication required'}), 401
    try:
        data = request.get_json() or {}
        phone = data.get('phone')
        provided = data.get('otp')

        key = f'reg_{phone}'
        if key not in otp_storage:
            return jsonify({'success': False, 'message': 'OTP expired'}), 400

        if otp_storage[key]['otp'] == provided:
            del otp_storage[key]
            return jsonify({'success': True, 'message': 'Phone verified'})
        return jsonify({'success': False, 'message': 'Invalid code'}), 400
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500


@admin_bp.route('/api/register', methods=['POST'])
def register_voter_ep():
    if not session.get('is_admin'):
        return jsonify({'success': False, 'message': 'Only authorized administrators can register voters'}), 401
    try:
        data = request.get_json() or {}
        aadhar = data.get('aadhar')
        name = data.get('name')
        phone = data.get('phone')
        face_descriptor = data.get('face_descriptor')
        photo_url = data.get('photo_url')

        if not all([aadhar, name, phone, face_descriptor]):
            return jsonify({'success': False, 'message': 'All fields are required'}), 400

        if get_voter(aadhar):
            return jsonify({'success': False, 'message': 'Aadhaar already registered'}), 400

        all_voters = get_voters()
        for _, v_data in all_voters.items():
            if 'face_descriptor' in v_data:
                dist = euclidean_distance(face_descriptor, v_data['face_descriptor'])
                if dist < 0.5:
                    return jsonify({
                        'success': False,
                        'message': f'Face Match Detected (Dist: {round(dist, 3)}): Same face not allowed. This person is already registered.'
                    }), 400

        voter_data = {
            'name': name,
            'aadhar': aadhar,
            'phone': phone,
            'face_descriptor': face_descriptor,
            'photo_url': photo_url,
            'has_voted': False,
            'created_at': datetime.now().isoformat()
        }

        register_voter(voter_data)
        return jsonify({'success': True, 'message': 'Voter registered successfully'})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500


@admin_bp.route('/api/admin/voters')
def admin_voters():
    if not session.get('is_admin'):
        return jsonify({'success': False, 'message': 'Administrator authentication required'}), 401
    try:
        voters_dict = get_voters()
        voter_list = []
        for aadhar, v in voters_dict.items():
            voter_list.append({
                'name': v.get('name', 'Unknown'),
                'aadhar': aadhar,
                'phone': v.get('phone', 'N/A'),
                'has_voted': v.get('has_voted', False),
                'photo_url': v.get('photo_url', f"https://ui-avatars.com/api/?name={v.get('name', 'User')}&background=random")
            })
        return jsonify({'success': True, 'voters': voter_list})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500


@admin_bp.route('/api/admin/delete-voter', methods=['POST'])
def admin_delete_voter():
    if not session.get('is_admin'):
        return jsonify({'success': False, 'message': 'Administrator authentication required'}), 401
    try:
        data = request.get_json() or {}
        aadhar = (data.get('aadhar') or '').strip()
        if not re.match(r'^\d{12}$', aadhar):
            return jsonify({'success': False, 'message': 'Invalid Aadhaar provided'}), 400

        if not delete_voter_by_aadhar(aadhar):
            return jsonify({'success': False, 'message': 'Voter not found'}), 404
        return jsonify({'success': True, 'message': 'Voter deleted successfully'})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500


@admin_bp.route('/api/admin/audit')
def admin_audit():
    if not session.get('is_admin'):
        return jsonify({'success': False, 'message': 'Administrator authentication required'}), 401
    return jsonify({
        'success': True,
        'ledger': verify_ledger_integrity(),
        'ml_logs': list(reversed(ml_analyzer.audit_logs[-10:]))
    })
