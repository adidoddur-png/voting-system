"""Voting, candidates, live stats, and receipt verification routes."""

from datetime import datetime
from flask import Blueprint, jsonify, request, session
from backend.config import CANDIDATES
from backend.db import get_all_votes, get_voter, get_voters, hash_vote, mark_voted, save_vote, verify_ledger_integrity

voting_bp = Blueprint('voting', __name__)


@voting_bp.route('/api/candidates')
def get_candidates():
    try:
        all_votes = get_all_votes()
        vote_counts = {}
        for v in all_votes:
            cid = v.get('candidate_id')
            vote_counts[cid] = vote_counts.get(cid, 0) + 1

        candidates_out = []
        for c in CANDIDATES:
            c_copy = dict(c)
            c_copy['votes'] = vote_counts.get(c['id'], 0)
            candidates_out.append(c_copy)

        return jsonify({'success': True, 'candidates': candidates_out})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500


@voting_bp.route('/api/cast-vote', methods=['POST'])
def cast_vote():
    try:
        aadhar = session.get('aadhar')
        if not aadhar:
            return jsonify({'success': False, 'message': 'Authentication required. Please login.'}), 401

        if not session.get('auth_verified'):
            return jsonify({'success': False, 'message': 'Identity verification (OTP or Biometric) required before voting.'}), 403

        data = request.get_json() or {}
        candidate_id = data.get('candidate_id')

        if not candidate_id:
            return jsonify({'success': False, 'message': 'Please select a candidate.'}), 400

        voter = get_voter(aadhar)
        if not voter:
            return jsonify({'success': False, 'message': 'Voter record not found.'}), 404
        if voter['has_voted']:
            return jsonify({'success': False, 'message': 'You have already cast your vote.'}), 403

        candidate = next((c for c in CANDIDATES if c['id'] == candidate_id), None)
        if not candidate:
            return jsonify({'success': False, 'message': 'Invalid candidate.'}), 400

        vote_hash, salt = hash_vote(aadhar, candidate_id)
        timestamp = datetime.now()

        record = {
            'vote_hash': vote_hash,
            'salt': salt,
            'candidate_id': candidate_id,
            'party': candidate['party'],
            'timestamp': timestamp.isoformat(),
            'voter_id': session.get('voter_id')
        }
        saved = save_vote(record)

        mark_voted(aadhar)
        session['otp_verified'] = False
        session['auth_verified'] = False

        return jsonify({
            'success': True,
            'message': 'Your vote has been cast securely!',
            'vote_hash': vote_hash,
            'block_hash': saved.get('block_hash'),
            'receipt_id': session.get('voter_id'),
            'timestamp': timestamp.strftime('%d %B %Y at %I:%M %p'),
            'candidate_name': candidate['name'],
            'party_name': candidate['party'],
            'party_symbol': candidate['symbol']
        })
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500


@voting_bp.route('/api/verify-receipt')
def verify_receipt():
    """Publicly verify a vote receipt hash/ID without exposing candidate choice."""
    query = (request.args.get('q') or '').strip()
    if not query:
        return jsonify({'success': False, 'message': 'Receipt ID or Vote Hash is required'}), 400

    all_votes = get_all_votes()
    match = next(
        (v for v in all_votes if v.get('vote_hash') == query or v.get('voter_id') == query),
        None
    )
    ledger = verify_ledger_integrity()

    if not match:
        return jsonify({
            'success': False,
            'found': False,
            'ledger_valid': ledger['valid'],
            'message': 'No matching vote receipt found on the ledger.'
        }), 404

    return jsonify({
        'success': True,
        'found': True,
        'receipt_id': match.get('voter_id'),
        'vote_hash': match.get('vote_hash'),
        'block_hash': match.get('block_hash', 'LEGACY'),
        'timestamp': match.get('timestamp'),
        'ledger_valid': ledger['valid'],
        'message': 'Vote verified on tamper-evident digital ledger.'
    })


@voting_bp.route('/api/live-stats')
def live_stats():
    try:
        all_votes = get_all_votes()
        voters = get_voters()
        total_voters = len(voters) if isinstance(voters, dict) else voters.count()
        votes_cast = len(all_votes)
        pct = round(votes_cast / total_voters * 100, 1) if total_voters > 0 else 0

        party_counts = {}
        for v in all_votes:
            p = v.get('party', 'Unknown')
            party_counts[p] = party_counts.get(p, 0) + 1

        return jsonify({
            'success': True,
            'total_voters': total_voters,
            'votes_cast': votes_cast,
            'voting_percentage': pct,
            'party_counts': party_counts,
            'timestamp': datetime.now().isoformat()
        })
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500
