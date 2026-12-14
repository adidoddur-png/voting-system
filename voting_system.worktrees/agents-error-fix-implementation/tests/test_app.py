"""Automated API & security tests for Bharat e-Gov Digital Voting System."""

import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

# Point DB_FILE to an isolated temp file before importing app
_tmp_dir = tempfile.mkdtemp()
os.environ['DB_FILE'] = os.path.join(_tmp_dir, 'test_db.json')
os.environ['MONGO_URI'] = ''

from app import create_app  # noqa: E402
from backend.db import voters_db, votes_storage, otp_storage  # noqa: E402


class VotingSystemTestCase(unittest.TestCase):
    def setUp(self):
        voters_db.clear()
        voters_db['123456789012'] = {
            'name': 'Ravi Kumar',
            'aadhar': '123456789012',
            'phone': '9999999999',
            'has_voted': False,
        }
        votes_storage.clear()
        otp_storage.clear()
        self.app = create_app()
        self.client = self.app.test_client()

    def test_health_endpoint(self):
        res = self.client.get('/api/health')
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.get_json()['status'], 'ok')

    def test_admin_routes_require_auth(self):
        self.assertEqual(self.client.get('/api/admin/voters').status_code, 401)
        self.assertEqual(self.client.post('/api/register', json={}).status_code, 401)
        self.assertEqual(self.client.get('/api/admin/audit').status_code, 401)

    def test_admin_login_and_audit(self):
        bad = self.client.post('/api/admin/login', json={'username': 'admin', 'password': 'wrong'})
        self.assertEqual(bad.status_code, 401)

        ok = self.client.post('/api/admin/login', json={'username': 'admin', 'password': 'admin123'})
        self.assertEqual(ok.status_code, 200)
        self.assertTrue(ok.get_json()['success'])

        audit = self.client.get('/api/admin/audit')
        self.assertEqual(audit.status_code, 200)
        self.assertTrue(audit.get_json()['ledger']['valid'])

    def test_cast_vote_requires_verified_auth_and_verifies_receipt(self):
        # Step 1: Validate Aadhaar
        v_res = self.client.post('/api/validate-aadhar', json={'aadhar': '123456789012', 'bioType': 'face'})
        self.assertEqual(v_res.status_code, 200)
        otp = v_res.get_json()['otp_demo']

        # Step 2: Casting vote before OTP/Face verification must fail (403)
        blocked = self.client.post('/api/cast-vote', json={'candidate_id': 1})
        self.assertEqual(blocked.status_code, 403)

        # Step 3: Verify OTP server-side
        otp_res = self.client.post('/api/verify-otp', json={'otp': otp})
        self.assertEqual(otp_res.status_code, 200)

        # Step 4: Cast vote
        cast = self.client.post('/api/cast-vote', json={'candidate_id': 1})
        self.assertEqual(cast.status_code, 200)
        cast_data = cast.get_json()
        self.assertTrue(cast_data['success'])
        self.assertIn('block_hash', cast_data)

        # Step 5: Verify receipt publicly
        rec = self.client.get(f'/api/verify-receipt?q={cast_data["vote_hash"]}')
        self.assertEqual(rec.status_code, 200)
        self.assertTrue(rec.get_json()['found'])
        self.assertTrue(rec.get_json()['ledger_valid'])

        # Step 6: Duplicate voting blocked
        dup = self.client.post('/api/validate-aadhar', json={'aadhar': '123456789012', 'bioType': 'face'})
        self.assertEqual(dup.status_code, 400)


if __name__ == '__main__':
    unittest.main()
