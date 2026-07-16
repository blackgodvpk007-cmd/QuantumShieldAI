from database import db
from models import FraudPrediction, User, Alert
import uuid
from datetime import datetime

def save_prediction(user_id, risk_score, prediction, amount, is_vpn, is_new_device, failed_logins, is_new_beneficiary, transaction_type):
    user = User.query.filter_by(user_id=user_id).first()
    if not user:
        user = User(user_id=user_id, name=f"User {user_id}", account_number=f"ACC-{user_id}")
        db.session.add(user)
        db.session.commit()

    fp = FraudPrediction(
        user_id=user_id,
        risk_score=risk_score,
        prediction=prediction,
        amount=amount,
        is_vpn=is_vpn,
        is_new_device=is_new_device,
        failed_logins=failed_logins,
        is_new_beneficiary=is_new_beneficiary,
        transaction_type=transaction_type
    )
    db.session.add(fp)
    db.session.commit()
    return fp

def get_prediction_history(limit=50):
    preds = FraudPrediction.query.order_by(FraudPrediction.prediction_time.desc()).limit(limit).all()
    return [{
        "id": p.id,
        "user_id": p.user_id,
        "risk_score": p.risk_score,
        "prediction": p.prediction,
        "amount": p.amount,
        "prediction_time": p.prediction_time.isoformat() + "Z"
    } for p in preds]

def get_high_risk_users():
    high_risk_preds = FraudPrediction.query.filter(FraudPrediction.prediction == 1).all()
    users_map = {}
    for p in high_risk_preds:
        if p.user_id not in users_map:
            users_map[p.user_id] = {"user_id": p.user_id, "max_risk": p.risk_score, "fraud_count": 0}
        users_map[p.user_id]["max_risk"] = max(users_map[p.user_id]["max_risk"], p.risk_score)
        users_map[p.user_id]["fraud_count"] += 1
    
    lst = list(users_map.values())
    lst.sort(key=lambda x: x["max_risk"], reverse=True)
    return lst
