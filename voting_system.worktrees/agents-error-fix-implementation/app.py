"""
Digital Voting System - Modular Python Backend
Features: MongoDB Atlas + Local JSON Fallback, ML-based OTP Anomaly Detection,
          Aadhaar Login, Server-Side Face Auth, Hash-Chained Vote Ledger, Live Analytics
"""

from datetime import datetime
import os
from dotenv import load_dotenv
from flask import Flask, jsonify
from flask_cors import CORS
from flask_session import Session

load_dotenv()

from backend.config import SECRET_KEY
from backend.db import bootstrap_db, db, voters_db
from backend.routes_admin import admin_bp
from backend.routes_auth import auth_bp
from backend.routes_voting import voting_bp


def create_app():
    flask_app = Flask(__name__, static_folder='.', static_url_path='', template_folder='.')
    CORS(flask_app, supports_credentials=True)

    flask_app.config['SECRET_KEY'] = SECRET_KEY
    flask_app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'

    if os.getenv('VERCEL'):
        # Vercel serverless functions have a read-only filesystem and ephemeral /tmp,
        # so use Flask's signed cookie sessions instead of filesystem sessions.
        flask_app.config['SESSION_COOKIE_SECURE'] = True
    else:
        session_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'flask_session')
        flask_app.config['SESSION_TYPE'] = 'filesystem'
        flask_app.config['SESSION_FILE_DIR'] = session_dir
        os.makedirs(session_dir, exist_ok=True)
        Session(flask_app)

    bootstrap_db()

    flask_app.register_blueprint(auth_bp)
    flask_app.register_blueprint(voting_bp)
    flask_app.register_blueprint(admin_bp)

    @flask_app.route('/')
    def index():
        return flask_app.send_static_file('index.html')

    @flask_app.route('/api/health')
    def health():
        voters_count = 0
        try:
            voters_count = db.voters.count_documents({}) if db is not None else len(voters_db)
        except Exception:
            pass
        return jsonify({
            'status': 'ok',
            'db': 'atlas' if db is not None else 'local_json',
            'voters_in_db': voters_count,
            'persistence': 'enabled',
            'ts': datetime.now().isoformat()
        })

    @flask_app.route('/api/test-db')
    def test_db():
        try:
            if db is not None:
                db.command('ping')
                return jsonify({'success': True, 'message': 'MongoDB Atlas is responding', 'voters': db.voters.count_documents({})})
            return jsonify({'success': True, 'message': 'Using local JSON database', 'voters': len(voters_db)})
        except Exception as e:
            return jsonify({'success': False, 'error': str(e)})

    @flask_app.errorhandler(404)
    def not_found(e):
        return jsonify({'success': False, 'message': 'Not found'}), 404

    @flask_app.errorhandler(500)
    def server_error(e):
        return jsonify({'success': False, 'message': 'Internal server error'}), 500

    return flask_app


app = create_app()

if __name__ == '__main__':
    bootstrap_db()
    print('Digital Voting System starting...')
    print('Visit: http://localhost:5000')
    app.run(host='0.0.0.0', port=int(os.getenv('PORT', 5000)), debug=True, use_reloader=False)
