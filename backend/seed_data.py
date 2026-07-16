import random
import string
import uuid
from datetime import datetime, timedelta
from app import create_app
from database import db
from models import User, LoginEvent, TransactionEvent, FraudPrediction, Alert

app = create_app()

def random_string(length=10):
    return ''.join(random.choices(string.ascii_uppercase + string.digits, k=length))

with app.app_context():
    # Clear existing
    db.drop_all()
    db.create_all()

    print("Generating 1000 users...")
    users = []
    for i in range(1000):
        uid = f"U{1000+i}"
        user = User(
            user_id=uid,
            name=f"User {uid}",
            account_number=f"ACC-{random_string(8)}"
        )
        users.append(user)
    db.session.add_all(users)
    db.session.commit()

    print("Generating 10000 login events...")
    logins = []
    for i in range(10000):
        uid = f"U{1000 + random.randint(0, 999)}"
        le = LoginEvent(
            user_id=uid,
            device_id=f"DEV-{random.randint(100, 999)}",
            city=random.choice(["New York", "London", "Tokyo", "Sydney", "Moscow", "Shenzhen", "Lagos"]),
            ip_address=f"192.168.{random.randint(1,255)}.{random.randint(1,255)}",
            is_vpn=random.choices([0, 1], weights=[0.9, 0.1])[0],
            is_new_device=random.choices([0, 1], weights=[0.8, 0.2])[0],
            failed_logins=random.choices([0, 1, 2, 5], weights=[0.8, 0.1, 0.05, 0.05])[0],
            login_time=datetime.utcnow() - timedelta(minutes=random.randint(1, 10000))
        )
        logins.append(le)
        if len(logins) > 1000:
            db.session.add_all(logins)
            db.session.commit()
            logins = []
    db.session.add_all(logins)
    db.session.commit()

    print("Generating 10000 transaction events...")
    txns = []
    for i in range(10000):
        uid = f"U{1000 + random.randint(0, 999)}"
        amount = random.uniform(10, 5000)
        te = TransactionEvent(
            user_id=uid,
            amount=amount,
            beneficiary_id=f"B{random.randint(1000, 9999)}",
            is_new_beneficiary=random.choices([0, 1], weights=[0.8, 0.2])[0],
            transaction_type=random.choice(["IMPS", "NEFT", "RTGS", "UPI", "payment", "transfer", "wire"]),
            transaction_time=datetime.utcnow() - timedelta(minutes=random.randint(1, 10000))
        )
        txns.append(te)
        if len(txns) > 1000:
            db.session.add_all(txns)
            db.session.commit()
            txns = []
    db.session.add_all(txns)
    db.session.commit()

    print("Generating 2000 predictions...")
    preds = []
    for i in range(2000):
        uid = f"U{1000 + random.randint(0, 999)}"
        prediction = random.choices([0, 1], weights=[0.95, 0.05])[0]
        risk_score = random.uniform(80, 100) if prediction == 1 else random.uniform(0, 50)
        fp = FraudPrediction(
            user_id=uid,
            risk_score=risk_score,
            prediction=prediction,
            amount=random.uniform(10, 5000),
            is_vpn=random.choice([0, 1]),
            is_new_device=random.choice([0, 1]),
            failed_logins=random.choice([0, 1, 2, 5]),
            is_new_beneficiary=random.choice([0, 1]),
            transaction_type=random.choice(["IMPS", "NEFT", "transfer", "wire"]),
            prediction_time=datetime.utcnow() - timedelta(minutes=random.randint(1, 10000))
        )
        preds.append(fp)
        if len(preds) > 500:
            db.session.add_all(preds)
            db.session.commit()
            preds = []
    db.session.add_all(preds)
    db.session.commit()

    print("Generating 300 alerts...")
    alerts = []
    for i in range(300):
        uid = f"U{1000 + random.randint(0, 999)}"
        risk = random.uniform(60, 100)
        severity = "CRITICAL" if risk > 90 else "HIGH" if risk > 80 else "MEDIUM"
        status = random.choice(["OPEN", "UNDER_INVESTIGATION", "RESOLVED"])
        a = Alert(
            alert_id=f"QS-{datetime.utcnow().year}-{str(uuid.uuid4())[:8]}",
            user_id=uid,
            severity=severity,
            risk_score=risk,
            status=status,
            message="Suspicious transaction pattern detected",
            created_at=datetime.utcnow() - timedelta(minutes=random.randint(1, 10000))
        )
        alerts.append(a)
    db.session.add_all(alerts)
    db.session.commit()

    print("Seed data generation complete.")
