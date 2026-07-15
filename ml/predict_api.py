import os
import pandas as pd
import joblib
from flask import Flask, request, jsonify

app = Flask(__name__)

# Load model once at startup
script_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(script_dir, "model_correlated.joblib")

if not os.path.exists(model_path):
    raise FileNotFoundError(f"Model file not found at {model_path}. Please run correlate_and_train.py first.")

clf = joblib.load(model_path)
feature_names = list(clf.feature_names_in_)

@app.route('/predict', methods=['POST'])
def predict():
    """
    POST /predict
    Accepts JSON input, preprocesses it, and returns fraud prediction and risk score.
    
    Sample curl command:
    curl -X POST http://127.0.0.1:5000/predict \
         -H "Content-Type: application/json" \
         -d "{\"amount\": 150000, \"is_new_device\": 1, \"is_vpn\": 1, \"failed_logins\": 5, \"is_new_beneficiary\": 1, \"transaction_type\": \"NEFT\"}"
    """
    try:
        data = request.get_json(silent=True)
        if data is None:
            return jsonify({"error": "Invalid or missing JSON payload"}), 400
        
        # Check required fields
        required_fields = ["amount", "is_new_device", "is_vpn", "failed_logins", "is_new_beneficiary", "transaction_type"]
        missing_fields = [f for f in required_fields if f not in data]
        if missing_fields:
            return jsonify({"error": f"Missing required fields: {', '.join(missing_fields)}"}), 400

        # Extract and validate types
        try:
            amount = float(data["amount"])
            is_new_device = int(data["is_new_device"])
            is_vpn = int(data["is_vpn"])
            failed_logins = int(data["failed_logins"])
            is_new_beneficiary = int(data["is_new_beneficiary"])
            transaction_type = str(data["transaction_type"])
        except (ValueError, TypeError) as e:
            return jsonify({"error": f"Invalid data type for fields: {str(e)}"}), 400

        # Construct features dictionary matching the one-hot columns
        features = {
            "amount": amount,
            "is_new_device": is_new_device,
            "is_vpn": is_vpn,
            "failed_logins": failed_logins,
            "is_new_beneficiary": is_new_beneficiary,
            "transaction_type_IMPS": 0,
            "transaction_type_NEFT": 0,
            "transaction_type_RTGS": 0,
            "transaction_type_UPI": 0,
            "transaction_type_payment": 0,
            "transaction_type_transfer": 0,
            "transaction_type_wire": 0
        }

        # Handle one-hot encoding for transaction_type
        target_col = f"transaction_type_{transaction_type}"
        if target_col in features:
            features[target_col] = 1
        
        # Convert to DataFrame with the exact feature column order
        df = pd.DataFrame([features])
        df = df[feature_names]

        # Make prediction
        prediction = int(clf.predict(df)[0])
        risk_score = float(clf.predict_proba(df)[0][1])

        return jsonify({
            "prediction": prediction,
            "risk_score": round(risk_score, 2)
        }), 200

    except Exception as e:
        return jsonify({"error": f"An unexpected error occurred: {str(e)}"}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)
