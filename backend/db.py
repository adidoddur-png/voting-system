"""Database persistence (MongoDB Atlas with local JSON fallback) and hash-chain ledger."""

import hashlib
import json
import math
import os
import secrets
from datetime import datetime
from backend.config import DB_FILE, MONGO_URI

db = None
if MONGO_URI and 'your_mongodb_atlas_connection_string_here' not in MONGO_URI:
    try:
        from pymongo import MongoClient
        client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=2500)
        client.server_info()
        db = client['voting_system']
        print('Connected to MongoDB Atlas!')
    except Exception as e:
        print(f'MongoDB Atlas connection failed: {e}. Falling back to local DB.')
else:
    print('No MongoDB URI provided. Using local persistent database.')


def load_local_db():
    if os.path.exists(DB_FILE):
        try:
            with open(DB_FILE, 'r', encoding='utf-8') as f:
                return json.load(f)
        except Exception:
            pass
    return {'voters': {}, 'votes': []}


def save_local_db(data):
    try:
        with open(DB_FILE, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=4)
    except Exception as e:
        print(f'Error saving local DB: {e}')


local_db_data = load_local_db()

voters_db = local_db_data.get('voters', {
    '123456789012': {'name': 'Ravi Kumar', 'aadhar': '123456789012', 'has_voted': False, 'phone': '9999999999'},
    '987654321098': {'name': 'Priya Sharma', 'aadhar': '987654321098', 'has_voted': False, 'phone': '9888888888'},
})
otp_storage = {}
votes_storage = local_db_data.get('votes', [])


def bootstrap_db():
    if db is not None:
        try:
            if db.voters.count_documents({}) == 0:
                db.voters.insert_many([
                    {'name': 'Ravi Kumar', 'aadhar': '123456789012', 'has_voted': False, 'phone': '9999999999', 'created_at': datetime.now().isoformat()},
                    {'name': 'Priya Sharma', 'aadhar': '987654321098', 'has_voted': False, 'phone': '9888888888', 'created_at': datetime.now().isoformat()}
                ])
        except Exception as e:
            print(f'Bootstrap failed: {e}')


def euclidean_distance(d1, d2):
    if not d1 or not d2 or len(d1) != len(d2):
        return 1.0
    return math.sqrt(sum((a - b) ** 2 for a, b in zip(d1, d2)))


def get_voters():
    if db is not None:
        return {v['aadhar']: v for v in db.voters.find()}
    return voters_db


def get_voter(aadhar):
    if db is not None:
        return db.voters.find_one({'aadhar': aadhar})
    return voters_db.get(aadhar)


def register_voter(voter_data):
    if db is not None:
        db.voters.insert_one(voter_data)
    else:
        voters_db[voter_data['aadhar']] = voter_data
        save_local_db({'voters': voters_db, 'votes': votes_storage})


def delete_voter_by_aadhar(aadhar):
    if db is not None:
        res = db.voters.delete_one({'aadhar': aadhar})
        return res.deleted_count > 0
    if aadhar in voters_db:
        del voters_db[aadhar]
        save_local_db({'voters': voters_db, 'votes': votes_storage})
        return True
    return False


def mark_voted(aadhar):
    if db is not None:
        db.voters.update_one({'aadhar': aadhar}, {'$set': {'has_voted': True}})
    elif aadhar in voters_db:
        voters_db[aadhar]['has_voted'] = True
        save_local_db({'voters': voters_db, 'votes': votes_storage})


def get_all_votes():
    if db is not None:
        return list(db.votes.find({}, {'_id': 0}))
    return votes_storage


def compute_block_hash(prev_hash: str, vote_hash: str, timestamp: str) -> str:
    return hashlib.sha256(f'{prev_hash}|{vote_hash}|{timestamp}'.encode()).hexdigest()


def save_vote(record):
    all_votes = get_all_votes()
    prev_hash = all_votes[-1].get('block_hash', 'GENESIS') if all_votes else 'GENESIS'
    record['prev_hash'] = prev_hash
    record['block_hash'] = compute_block_hash(prev_hash, record['vote_hash'], record['timestamp'])
    if db is not None:
        db.votes.insert_one(dict(record))
    else:
        votes_storage.append(record)
        save_local_db({'voters': voters_db, 'votes': votes_storage})
    return record


def verify_ledger_integrity():
    """Verify hash-chain integrity across all recorded votes."""
    all_votes = get_all_votes()
    expected_prev = 'GENESIS'
    for idx, v in enumerate(all_votes):
        # Support legacy votes recorded before hash-chaining
        if 'block_hash' not in v:
            expected_prev = 'GENESIS'
            continue
        if v.get('prev_hash') != expected_prev:
            return {'valid': False, 'total_blocks': len(all_votes), 'broken_at': idx}
        recomputed = compute_block_hash(v['prev_hash'], v['vote_hash'], v['timestamp'])
        if v.get('block_hash') != recomputed:
            return {'valid': False, 'total_blocks': len(all_votes), 'broken_at': idx}
        expected_prev = v['block_hash']
    return {'valid': True, 'total_blocks': len(all_votes), 'broken_at': None}


def generate_otp():
    return ''.join([str(secrets.randbelow(10)) for _ in range(6)])


def hash_vote(aadhar, candidate_id):
    salt = secrets.token_hex(16)
    return hashlib.sha256(f'{aadhar}_{candidate_id}_{salt}'.encode()).hexdigest(), salt
