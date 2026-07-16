import os
import datetime
import random
import io
import pandas as pd
from flask import Blueprint, current_app, jsonify, request
from services.dashboard_service import get_dashboard_statistics, get_recent_alerts
from services.prediction_service import save_prediction, get_prediction_history, get_high_risk_users
from services.simulation_service import create_login_event, create_transaction_event, create_alert
from services.upload_service import save_uploaded_predictions

api_bp = Blueprint("api", __name__)

_ALLOWED_TXN_TYPES = ["IMPS", "NEFT", "RTGS", "UPI", "payment", "transfer", "wire"]
_ONE_HOT_COLS = [f"transaction_type_{t}" for t in _ALLOWED_TXN_TYPES]

def _build_feature_df(amount, is_new_device, is_vpn, failed_logins, is_new_beneficiary, transaction_type):
    features = {
        "amount": amount,
        "is_new_device": is_new_device,
        "is_vpn": is_vpn,
        "failed_logins": failed_logins,
        "is_new_beneficiary": is_new_beneficiary,
    }
    for col in _ONE_HOT_COLS:
        features[col] = 0

    target_col = f"transaction_type_{transaction_type}"
    if target_col in features:
        features[target_col] = 1

    df = pd.DataFrame([features])
    model_feature_names = current_app.config["FEATURE_NAMES"]
    df = df[model_feature_names]
    return df

@api_bp.route("/api/dashboard", methods=["GET"])
def dashboard():
    stats = get_dashboard_statistics()
    return jsonify(stats), 200

@api_bp.route("/api/alerts", methods=["GET"])
def alerts():
    limit = int(request.args.get("limit", 20))
    alerts_data = get_recent_alerts(limit)
    return jsonify({"count": len(alerts_data), "alerts": alerts_data}), 200

@api_bp.route("/api/predictions", methods=["GET"])
def predictions():
    limit = int(request.args.get("limit", 50))
    preds = get_prediction_history(limit)
    return jsonify({"count": len(preds), "predictions": preds}), 200

@api_bp.route("/api/predict", methods=["POST"])
def predict():
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON"}), 400

    amount = float(data.get("amount", 0))
    is_new_device = int(data.get("is_new_device", 0))
    is_vpn = int(data.get("is_vpn", 0))
    failed_logins = int(data.get("failed_logins", 0))
    is_new_beneficiary = int(data.get("is_new_beneficiary", 0))
    transaction_type = str(data.get("transaction_type", "transfer"))

    df = _build_feature_df(amount, is_new_device, is_vpn, failed_logins, is_new_beneficiary, transaction_type)
    clf = current_app.config["MODEL"]
    
    prediction = int(clf.predict(df)[0])
    fraud_prob = float(clf.predict_proba(df)[0][1])
    risk_score = round(fraud_prob * 100, 2)
    status = "Fraud" if prediction == 1 else "Safe"

    user_id = data.get("user_id", f"U{random.randint(1000,9999)}")
    
    create_login_event(user_id, "Unknown", "Unknown", "0.0.0.0", is_vpn, is_new_device, failed_logins)
    create_transaction_event(user_id, amount, f"B{random.randint(1000,9999)}", is_new_beneficiary, transaction_type)
    
    save_prediction(user_id, risk_score, prediction, amount, is_vpn, is_new_device, failed_logins, is_new_beneficiary, transaction_type)

    if prediction == 1:
        severity = "CRITICAL" if risk_score > 95 else "HIGH" if risk_score > 80 else "MEDIUM"
        create_alert(user_id, severity, risk_score, f"Fraudulent {transaction_type} transaction of {amount}")

    return jsonify({
        "risk_score": risk_score,
        "status": status,
    }), 200

@api_bp.route("/api/upload-dataset", methods=["POST"])
def upload_dataset():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400
    file = request.files["file"]
    
    df_raw = pd.read_csv(io.StringIO(file.stream.read().decode("utf-8")))
    clf = current_app.config["MODEL"]
    
    predictions_to_save = []
    
    for idx, row in df_raw.iterrows():
        try:
            txn_type = str(row.get("transaction_type", "transfer")).strip()
            amount = float(row.get("amount", 0))
            is_new_device = int(row.get("is_new_device", 0))
            is_vpn = int(row.get("is_vpn", 0))
            failed_logins = int(row.get("failed_logins", 0))
            is_new_beneficiary = int(row.get("is_new_beneficiary", 0))
            user_id = str(row.get("user_id", f"User_{idx}"))

            feature_df = _build_feature_df(amount, is_new_device, is_vpn, failed_logins, is_new_beneficiary, txn_type)
            prediction = int(clf.predict(feature_df)[0])
            risk_score = round(float(clf.predict_proba(feature_df)[0][1]) * 100, 2)
            
            predictions_to_save.append({
                "user_id": user_id,
                "amount": amount,
                "transaction_type": txn_type,
                "risk_score": risk_score,
                "status": "Fraud" if prediction == 1 else "Safe",
                "prediction": prediction
            })
        except Exception as e:
            pass

    save_uploaded_predictions(file.filename, predictions_to_save, [])
    
    return jsonify({
        "message": "Dataset processed and stored successfully",
        "records_processed": len(predictions_to_save)
    }), 200

@api_bp.route("/api/simulate-login", methods=["POST"])
def simulate_login():
    data = request.get_json(silent=True) or {}
    profile = data.get("profile", "normal")
    user_id = f"U{random.randint(1000, 9999)}"
    
    if profile == "fraud":
        is_vpn, is_new_device, failed_logins = 1, 1, random.randint(3, 8)
    else:
        is_vpn, is_new_device, failed_logins = 0, 0, 0
        
    create_login_event(user_id, "Dev-Sim", "City", "IP", is_vpn, is_new_device, failed_logins)
    
    return jsonify({
        "user_id": user_id,
        "is_vpn": is_vpn,
        "is_new_device": is_new_device,
        "failed_logins": failed_logins
    }), 200

@api_bp.route("/api/simulate-transaction", methods=["POST"])
def simulate_transaction():
    data = request.get_json(silent=True) or {}
    user_id = data.get("user_id", f"U{random.randint(1000, 9999)}")
    amount = random.uniform(100, 5000)
    
    create_transaction_event(user_id, amount, "B-Sim", 0, "transfer")
    
    return jsonify({
        "user_id": user_id,
        "amount": round(amount, 2),
    }), 200

@api_bp.route("/api/simulate-attack", methods=["POST"])
def simulate_attack():
    data = request.get_json(silent=True) or {}
    user_id = f"U{random.randint(1000, 9999)}"
    amount = random.uniform(80000, 900000)
    
    create_login_event(user_id, "Dev-Sim", "City", "IP", 1, 1, 5)
    create_transaction_event(user_id, amount, "B-Sim", 1, "wire")
    
    df = _build_feature_df(amount, 1, 1, 5, 1, "wire")
    clf = current_app.config["MODEL"]
    prediction = int(clf.predict(df)[0])
    risk_score = round(float(clf.predict_proba(df)[0][1]) * 100, 2)
    
    save_prediction(user_id, risk_score, prediction, amount, 1, 1, 5, 1, "wire")
    
    if prediction == 1:
        create_alert(user_id, "CRITICAL", risk_score, "Simulated Attack Detected")
        
    return jsonify({
        "status": "Attack simulated and logged",
        "risk_score": risk_score
    }), 200

@api_bp.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "QuantumShieldAI Backend"}), 200
