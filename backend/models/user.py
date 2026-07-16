from database import db
from datetime import datetime

class User(db.Model):
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.String(50), unique=True, nullable=False, index=True)
    name = db.Column(db.String(100), nullable=True)
    account_number = db.Column(db.String(50), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    login_events = db.relationship('LoginEvent', backref='user', lazy=True)
    transaction_events = db.relationship('TransactionEvent', backref='user', lazy=True)
    fraud_predictions = db.relationship('FraudPrediction', backref='user', lazy=True)
    alerts = db.relationship('Alert', backref='user', lazy=True)
