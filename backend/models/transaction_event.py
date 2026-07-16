from database import db
from datetime import datetime

class TransactionEvent(db.Model):
    __tablename__ = 'transaction_events'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.String(50), db.ForeignKey('users.user_id'), nullable=False, index=True)
    amount = db.Column(db.Float, nullable=False)
    beneficiary_id = db.Column(db.String(50), nullable=True)
    is_new_beneficiary = db.Column(db.Integer, default=0)
    transaction_type = db.Column(db.String(50), nullable=True)
    transaction_time = db.Column(db.DateTime, default=datetime.utcnow, index=True)
