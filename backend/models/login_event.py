from database import db
from datetime import datetime

class LoginEvent(db.Model):
    __tablename__ = 'login_events'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.String(50), db.ForeignKey('users.user_id'), nullable=False, index=True)
    device_id = db.Column(db.String(100), nullable=True)
    city = db.Column(db.String(100), nullable=True)
    ip_address = db.Column(db.String(50), nullable=True)
    is_vpn = db.Column(db.Integer, default=0)
    is_new_device = db.Column(db.Integer, default=0)
    failed_logins = db.Column(db.Integer, default=0)
    login_time = db.Column(db.DateTime, default=datetime.utcnow, index=True)
