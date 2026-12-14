"""ML-style anomaly detection and security event logging."""

from datetime import datetime


class MLSecurityAnalyzer:
    """Pure Python ML-style Anomaly Detection for login & OTP security."""

    def __init__(self):
        self.weights = {
            'aadhar_entropy': 0.3,
            'bio_trust': 0.4,
            'time_risk': 0.3
        }
        self.audit_logs = []

    def analyze(self, aadhar: str, bio_type: str, ip: str) -> dict:
        hour = datetime.now().hour
        unique_digits = len(set(aadhar))
        aadhar_entropy = unique_digits / 10.0
        bio_trust = {'fingerprint': 0.6, 'face': 0.85, 'iris': 0.95}.get(bio_type, 0.5)
        time_risk = 0.9 if 1 <= hour <= 5 else 0.2

        score = (
            (aadhar_entropy * self.weights['aadhar_entropy'])
            + (bio_trust * self.weights['bio_trust'])
            - (time_risk * self.weights['time_risk'])
        )
        normalized_score = max(0.0, min(1.0, score + 0.3))
        is_anomaly = normalized_score < 0.4
        risk = 'low' if normalized_score > 0.7 else ('medium' if normalized_score > 0.4 else 'high')
        confidence = round(normalized_score * 100, 2)

        result = {
            'is_anomaly': bool(is_anomaly),
            'risk_level': risk,
            'confidence': confidence,
            'security_score': confidence,
            'ml_decision': 'ALLOW' if not is_anomaly else 'EXTRA_OTP',
            'timestamp': datetime.now().isoformat()
        }

        self.audit_logs.append({
            'aadhar_masked': f'XXXX-XXXX-{aadhar[-4:]}',
            'bio_type': bio_type,
            'risk_level': risk,
            'security_score': confidence,
            'decision': result['ml_decision'],
            'timestamp': result['timestamp']
        })
        if len(self.audit_logs) > 50:
            self.audit_logs.pop(0)
        return result


ml_analyzer = MLSecurityAnalyzer()
