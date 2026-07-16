from database import db
from datetime import datetime

class Alert(db.Model):
    __tablename__ = 'alerts'

    id = db.Column(db.Integer, primary_key=True)
    alert_id = db.Column(db.String(50), unique=True, nullable=False)
    user_id = db.Column(db.String(50), db.ForeignKey('users.user_id'), nullable=False, index=True)
    severity = db.Column(db.String(20), nullable=False) # LOW, MEDIUM, HIGH, CRITICAL
    risk_score = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(20), default='OPEN', index=True) # OPEN, UNDER_INVESTIGATION, RESOLVED
    message = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)
