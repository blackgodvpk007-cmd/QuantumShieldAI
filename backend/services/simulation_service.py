from database import db
from models import LoginEvent, TransactionEvent, Alert, User
import uuid
from datetime import datetime

def ensure_user(user_id):
    user = User.query.filter_by(user_id=user_id).first()
    if not user:
        user = User(user_id=user_id, name=f"User {user_id}", account_number=f"ACC-{user_id}")
        db.session.add(user)
        db.session.commit()
    return user

def create_login_event(user_id, device_id, city, ip_address, is_vpn, is_new_device, failed_logins):
    ensure_user(user_id)
    le = LoginEvent(
        user_id=user_id,
        device_id=device_id,
        city=city,
        ip_address=ip_address,
        is_vpn=is_vpn,
        is_new_device=is_new_device,
        failed_logins=failed_logins
    )
    db.session.add(le)
    db.session.commit()
    return le

def create_transaction_event(user_id, amount, beneficiary_id, is_new_beneficiary, transaction_type):
    ensure_user(user_id)
    te = TransactionEvent(
        user_id=user_id,
        amount=amount,
        beneficiary_id=beneficiary_id,
        is_new_beneficiary=is_new_beneficiary,
        transaction_type=transaction_type
    )
    db.session.add(te)
    db.session.commit()
    return te

def create_alert(user_id, severity, risk_score, message):
    ensure_user(user_id)
    alert_id = f"QS-{datetime.utcnow().year}-{str(uuid.uuid4())[:8]}"
    alert = Alert(
        alert_id=alert_id,
        user_id=user_id,
        severity=severity,
        risk_score=risk_score,
        status="OPEN",
        message=message
    )
    db.session.add(alert)
    db.session.commit()
    return alert
