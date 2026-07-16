from database import db
from models import TransactionEvent, Alert, FraudPrediction, LoginEvent, User
from sqlalchemy import func

def get_dashboard_statistics():
    total_transactions = db.session.query(func.count(TransactionEvent.id)).scalar() or 0
    fraud_alerts = db.session.query(func.count(Alert.id)).filter(Alert.severity.in_(['HIGH', 'CRITICAL'])).scalar() or 0
    blocked_attacks = db.session.query(func.count(FraudPrediction.id)).filter(FraudPrediction.prediction == 1).scalar() or 0
    
    # count unique users with high risk
    high_risk_accounts = db.session.query(func.count(func.distinct(FraudPrediction.user_id))).filter(FraudPrediction.prediction == 1).scalar() or 0

    return {
        "total_transactions": total_transactions,
        "fraud_alerts": fraud_alerts,
        "blocked_attacks": blocked_attacks,
        "high_risk_accounts": high_risk_accounts
    }

def get_recent_alerts(limit=20):
    alerts = Alert.query.order_by(Alert.created_at.desc()).limit(limit).all()
    return [{
        "id": a.alert_id,
        "user_id": a.user_id,
        "severity": a.severity,
        "risk_score": a.risk_score,
        "status": a.status,
        "message": a.message,
        "created_at": a.created_at.isoformat() + "Z"
    } for a in alerts]
