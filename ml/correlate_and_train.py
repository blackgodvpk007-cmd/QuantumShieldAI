import os
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix
)
import joblib

def main():
    # 1. Define file paths relative to this script
    script_dir = os.path.dirname(os.path.abspath(__file__))
    logins_path = os.path.join(script_dir, "..", "data", "logins_synthetic_augmented_v2.csv")
    txns_path = os.path.join(script_dir, "..", "data", "transactions_synthetic_augmented_v2.csv")
    model_path = os.path.join(script_dir, "model_correlated.joblib")
    
    print("Loading datasets...")
    print(f"Logins path: {logins_path}")
    print(f"Transactions path: {txns_path}")
    
    if not os.path.exists(logins_path):
        raise FileNotFoundError(f"Logins dataset not found at {logins_path}")
    if not os.path.exists(txns_path):
        raise FileNotFoundError(f"Transactions dataset not found at {txns_path}")
        
    df_logins = pd.read_csv(logins_path)
    df_txns = pd.read_csv(txns_path)
    
    print(f"Logins shape: {df_logins.shape}")
    print(f"Transactions shape: {df_txns.shape}")
    
    # 2. Merge them by user_id
    # Each user has one login + one transaction, join on user_id
    merged_df = pd.merge(df_txns, df_logins, on="user_id", suffixes=("_txn", "_login"))
    print(f"Merged shape: {merged_df.shape}")
    
    # Verify that is_fraud matches on both sides
    match_mask = merged_df["is_fraud_txn"] == merged_df["is_fraud_login"]
    matches_all = match_mask.all()
    print(f"Do all is_fraud columns match between login and transaction? {matches_all}")
    if not matches_all:
        mismatches = merged_df[~match_mask]
        print(f"Warning: {len(mismatches)} rows had mismatched is_fraud labels!")
    
    # Keep transaction is_fraud as the ground truth label, drop the duplicate is_fraud column from login side
    merged_df = merged_df.rename(columns={"is_fraud_txn": "is_fraud"}).drop(columns=["is_fraud_login"])
    
    # 3. One-hot encodes transaction_type
    merged_df = pd.get_dummies(merged_df, columns=["transaction_type"], prefix="transaction_type", dtype=int)
    
    # 4. Builds the feature set: amount, is_new_device, is_vpn, failed_logins, is_new_beneficiary, plus the one-hot transaction_type columns
    one_hot_cols = [col for col in merged_df.columns if col.startswith("transaction_type_")]
    feature_cols = ["amount", "is_new_device", "is_vpn", "failed_logins", "is_new_beneficiary"] + one_hot_cols
    
    print("\nSelected features for training:")
    for f in feature_cols:
        print(f" - {f}")
        
    X = merged_df[feature_cols]
    y = merged_df["is_fraud"]
    
    # 5. Splits into train/test (stratified by is_fraud)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print(f"\nTraining set size: {X_train.shape[0]} rows")
    print(f"Testing set size: {X_test.shape[0]} rows")
    
    # 6. Trains a RandomForestClassifier with class_weight='balanced'
    print("\nTraining RandomForestClassifier (class_weight='balanced')...")
    clf = RandomForestClassifier(n_estimators=100, class_weight='balanced', random_state=42)
    clf.fit(X_train, y_train)
    
    # 7. Prints accuracy, precision, recall, f1, and confusion matrix
    y_pred = clf.predict(X_test)
    
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, zero_division=0)
    rec = recall_score(y_test, y_pred, zero_division=0)
    f1 = f1_score(y_test, y_pred, zero_division=0)
    cm = confusion_matrix(y_test, y_pred)
    
    print("\n--- Model Performance Metrics ---")
    print(f"Accuracy:  {acc:.4f}")
    print(f"Precision: {prec:.4f}")
    print(f"Recall:    {rec:.4f}")
    print(f"F1-Score:  {f1:.4f}")
    print("\nConfusion Matrix:")
    print(cm)
    
    # 8. Prints feature_importances_ sorted highest to lowest
    importances = clf.feature_importances_
    feat_importances = pd.DataFrame({
        "Feature": feature_cols,
        "Importance": importances
    }).sort_values(by="Importance", ascending=False)
    
    print("\n--- Feature Importances ---")
    for _, row in feat_importances.iterrows():
        print(f"{row['Feature']}: {row['Importance']:.6f}")
        
    # 9. Saves the trained model to ml/model_correlated.joblib
    print(f"\nSaving the trained model to: {model_path}")
    joblib.dump(clf, model_path)
    print("Model saved successfully!")

if __name__ == "__main__":
    main()
