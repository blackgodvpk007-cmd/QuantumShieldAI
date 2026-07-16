from database import db
from datetime import datetime

class FraudPrediction(db.Model):
    __tablename__ = 'fraud_predictions'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.String(50), db.ForeignKey('users.user_id'), nullable=False, index=True)
    risk_score = db.Column(db.Float, nullable=False, index=True)
    prediction = db.Column(db.Integer, nullable=False) # 1 for fraud, 0 for safe
    amount = db.Column(db.Float, nullable=False)
    is_vpn = db.Column(db.Integer, default=0)
    is_new_device = db.Column(db.Integer, default=0)
    failed_logins = db.Column(db.Integer, default=0)
    is_new_beneficiary = db.Column(db.Integer, default=0)
    transaction_type = db.Column(db.String(50), nullable=True)
    prediction_time = db.Column(db.DateTime, default=datetime.utcnow, index=True)
