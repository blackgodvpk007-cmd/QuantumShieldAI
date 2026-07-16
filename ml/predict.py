import os
import pandas as pd
import joblib

def main():
    # 1. Define file paths relative to this script for consistency
    script_dir = os.path.dirname(os.path.abspath(__file__))
    model_path = os.path.join(script_dir, "model.joblib")
    
    # 2. Check if the trained model file exists
    if not os.path.exists(model_path):
        print(f"Error: Model file '{model_path}' not found.")
        print("Please run 'train.py' first to train and save the model.")
        return
        
    # 3. Load the saved model
    print(f"Loading trained RandomForest model from: {model_path}")
    clf = joblib.load(model_path)
    
    # 4. Define sample transactions to test the model
    # The dictionary keys must match the exact feature names the model was trained on.
    
    # Sample A: Typical normal transaction
    # (Low amount, old device, not using VPN, zero failed logins, existing beneficiary, low speed)
    normal_transaction = {
        "amount": 25.0,
        "is_new_device": 0,
        "is_vpn": 0,
        "failed_logins": 0,
        "is_new_beneficiary": 0,
        "transaction_velocity": 0.5,
        "geo_anomaly": 0
    }
    
    # Sample B: Highly suspicious transaction
    # (High amount, new device, using VPN, multiple failed logins, new beneficiary, high speed, geo anomaly)
    suspicious_transaction = {
        "amount": 5500.0,
        "is_new_device": 1,
        "is_vpn": 1,
        "failed_logins": 4,
        "is_new_beneficiary": 1,
        "transaction_velocity": 9.5,
        "geo_anomaly": 1
    }
    
    # 5. Convert transactions to pandas DataFrames
    # Scikit-learn models expect input as 2D tabular formats (like pandas DataFrames or 2D numpy arrays).
    df_normal = pd.DataFrame([normal_transaction])
    df_suspicious = pd.DataFrame([suspicious_transaction])
    
    # 6. Make predictions
    # - predict() returns 0 for normal, and 1 for fraud.
    # - predict_proba() returns probabilities for both outcomes: [probability_normal, probability_fraud].
    
    print("\n--- Evaluating Sample A (Low-risk User) ---")
    pred_a = clf.predict(df_normal)[0]
    prob_a = clf.predict_proba(df_normal)[0]
    print(f"Prediction (is_fraud): {pred_a}")
    print(f"Normal Probability: {prob_a[0] * 100:.2f}%")
    print(f"Fraud Probability: {prob_a[1] * 100:.2f}%")
    if pred_a == 1:
        print("Verdict: ALERT! Potential Fraud Detected.")
    else:
        print("Verdict: APPROVED. Normal Transaction.")
        
    print("\n--- Evaluating Sample B (High-risk User) ---")
    pred_b = clf.predict(df_suspicious)[0]
    prob_b = clf.predict_proba(df_suspicious)[0]
    print(f"Prediction (is_fraud): {pred_b}")
    print(f"Normal Probability: {prob_b[0] * 100:.2f}%")
    print(f"Fraud Probability: {prob_b[1] * 100:.2f}%")
    if pred_b == 1:
        print("Verdict: ALERT! Potential Fraud Detected.")
    else:
        print("Verdict: APPROVED. Normal Transaction.")

if __name__ == "__main__":
    main()
