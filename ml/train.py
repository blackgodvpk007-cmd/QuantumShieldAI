import os
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib

def main():
    # 1. Define file paths relative to this script for consistency
    script_dir = os.path.dirname(os.path.abspath(__file__))
    data_path = os.path.join(script_dir, "sample_data", "sample_events.csv")
    model_path = os.path.join(script_dir, "model.joblib")
    
    print(f"Loading sample dataset from: {data_path}")
    
    # 2. Load the dataset using pandas
    if not os.path.exists(data_path):
        raise FileNotFoundError(f"Dataset not found at {data_path}. Please check the folder structure.")
        
    df = pd.read_csv(data_path)
    
    # Print basic details to help understand the dataset
    print("\n--- Dataset Preview (First 5 Rows) ---")
    print(df.head())
    print(f"Total rows: {df.shape[0]}, Total columns: {df.shape[1]}")
    
    # 3. Prepare our training data
    # - 'user_id' is just an identifier (not a pattern we want the model to learn), so we drop it.
    # - 'is_fraud' is the label we want to predict (target), so we separate it.
    X = df.drop(columns=["user_id", "is_fraud"])
    y = df["is_fraud"]
    
    print("\nFeatures used for prediction:")
    for col in X.columns:
        print(f" - {col}")
        
    # 4. Split dataset into train and test sets
    # We use 80% of data for training the model, and reserve 20% for testing its performance.
    # 'random_state' is set to 42 so the random split is exactly the same every time we run the script.
    # 'stratify=y' ensures that both train and test sets have the same proportion of fraud/non-fraud.
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print(f"\nTraining set size: {X_train.shape[0]} rows")
    print(f"Testing set size: {X_test.shape[0]} rows")
    
    # 5. Initialize and train the Random Forest Classifier
    # A Random Forest trains multiple Decision Trees and averages their predictions.
    print("\nTraining Random Forest model...")
    clf = RandomForestClassifier(n_estimators=100, random_state=42)
    clf.fit(X_train, y_train)
    
    # 6. Make predictions on the test set and evaluate performance
    y_pred = clf.predict(X_test)
    
    accuracy = accuracy_score(y_test, y_pred)
    report = classification_report(y_test, y_pred, zero_division=0)
    
    print("\n--- Model Evaluation Results ---")
    print(f"Accuracy: {accuracy * 100:.2f}%")
    print("\nClassification Report:")
    print(report)
    
    # 7. Save the trained model to a file
    # This allows us to load the model in predict.py to make predictions on new data.
    print(f"\nSaving the trained model to: {model_path}")
    joblib.dump(clf, model_path)
    print("Model saved successfully!")

if __name__ == "__main__":
    main()
