from database import db
from models import UploadedFile, FraudPrediction, Alert, User
from datetime import datetime
import uuid

def save_uploaded_predictions(filename, predictions, high_risk_cases):
    fraud_count = len([p for p in predictions if p.get('status') == 'Fraud'])
    uf = UploadedFile(
        file_name=filename,
        record_count=len(predictions),
        fraud_count=fraud_count
    )
    db.session.add(uf)
    
    for p in predictions:
        uid = p.get("user_id")
        user = User.query.filter_by(user_id=uid).first()
        if not user:
            user = User(user_id=uid, name=f"User {uid}", account_number=f"ACC-{uid}")
            db.session.add(user)
            db.session.commit() 

        prediction_val = 1 if p.get("status") == "Fraud" else 0
        fp = FraudPrediction(
            user_id=uid,
            risk_score=p.get("risk_score"),
            prediction=prediction_val,
            amount=p.get("amount"),
            transaction_type=p.get("transaction_type")
        )
        db.session.add(fp)
        
        if prediction_val == 1:
            alert = Alert(
                alert_id=f"QS-{datetime.utcnow().year}-{str(uuid.uuid4())[:8]}",
                user_id=uid,
                severity="HIGH" if fp.risk_score >= 90 else "MEDIUM",
                risk_score=fp.risk_score,
                message=f"Fraud detected in batch upload for transaction of type {fp.transaction_type} amount {fp.amount}"
            )
            db.session.add(alert)

    db.session.commit()
    return uf

def generate_batch_statistics(uploaded_file_id):
    uf = UploadedFile.query.get(uploaded_file_id)
    return {
        "file_name": uf.file_name,
        "record_count": uf.record_count,
        "fraud_count": uf.fraud_count,
        "uploaded_at": uf.uploaded_at.isoformat() + "Z"
    } if uf else {}
