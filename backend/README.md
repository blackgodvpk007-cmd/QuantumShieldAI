# QuantumShieldAI — Backend README

> **Member 3 — Backend Engineer**
> Responsibility: Integrate the trained ML model with a Flask REST API and expose endpoints for the frontend.

---

## Overview

This backend is a **Flask** application that:
- Loads the pre-trained `model_correlated.joblib` (RandomForestClassifier) **once** at startup.
- Exposes three REST API endpoints consumed by the frontend.
- Applies identical preprocessing to the ML model's requirements (one-hot encoding for `transaction_type`).
- Returns a **risk score (0–100)** and a **status** (`Fraud` or `Safe`) for every transaction submitted.

---

## Project Structure

```
backend/
├── app.py            ← Flask application factory + model loader
├── routes.py         ← Blueprint with all API route handlers
├── requirements.txt  ← Python dependencies
└── README.md         ← This file

ml/
├── model_correlated.joblib   ← Trained model (DO NOT DELETE)
├── correlate_and_train.py    ← Training script (reference only)
└── ...

data/
├── transactions_synthetic_augmented_v2.csv
└── logins_synthetic_augmented_v2.csv
```

---

## Prerequisites

| Tool | Version |
|------|---------|
| Python | ≥ 3.10 |
| pip | latest |

---

## Setup & Run

### 1. Create a virtual environment (recommended)

```bash
# From the project root (QuantumShieldAI-main/)
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate
```

### 2. Install dependencies

```bash
pip install -r backend/requirements.txt
```

### 3. Start the development server

```bash
# From the project root (QuantumShieldAI-main/)
python backend/app.py
```

The server starts at **http://127.0.0.1:5000**.

---

## API Reference

### `GET /health`
Simple liveness check.

**Response**
```json
{ "status": "ok", "service": "QuantumShieldAI Backend" }
```

---

### `GET /dashboard`
Returns aggregate statistics for the frontend dashboard.

**Response**
```json
{
  "total_transactions": 576,
  "total_fraud_transactions": 200,
  "total_safe_transactions": 376,
  "fraud_rate_percent": 34.72,
  "total_login_events": 576,
  "total_fraud_logins": 200,
  "fraud_login_rate_percent": 34.72,
  "transaction_type_breakdown": {
    "NEFT": { "total": 180, "fraud": 80 },
    "UPI":  { "total": 170, "fraud": 75 }
  },
  "top_fraud_amounts": [249765.04, 247963.25, 245126.94, 244185.81, 243075.24],
  "avg_fraud_amount": 175432.12,
  "avg_safe_amount": 2631.04,
  "generated_at": "2026-07-15T10:00:00Z"
}
```

---

### `GET /alerts?limit=<N>`
Returns the **N most recent** fraud transactions (default 20, max 100).

**Query Parameters**

| Param | Type | Default | Max |
|-------|------|---------|-----|
| `limit` | int | 20 | 100 |

**Response**
```json
{
  "count": 20,
  "alerts": [
    {
      "txn_id": "T00418",
      "user_id": "U00418",
      "timestamp": "2026-07-18 23:36:39",
      "amount": 239758.22,
      "transaction_type": "NEFT",
      "is_new_beneficiary": 1,
      "beneficiary_id": "B9485"
    }
  ]
}
```

---

### `POST /predict`
Runs the ML model on a single transaction and returns a fraud prediction.

**Request Headers**
```
Content-Type: application/json
```

**Request Body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `amount` | float > 0 | ✅ | Transaction amount |
| `is_new_device` | 0 or 1 | ✅ | 1 if device is new/unrecognised |
| `is_vpn` | 0 or 1 | ✅ | 1 if user is behind a VPN |
| `failed_logins` | int ≥ 0 | ✅ | Recent failed login count |
| `is_new_beneficiary` | 0 or 1 | ✅ | 1 if payee is new/unknown |
| `transaction_type` | string | ✅ | One of: `IMPS`, `NEFT`, `RTGS`, `UPI`, `payment`, `transfer`, `wire` |

**Example Request**
```bash
curl -X POST http://127.0.0.1:5000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 150000,
    "is_new_device": 1,
    "is_vpn": 1,
    "failed_logins": 5,
    "is_new_beneficiary": 1,
    "transaction_type": "NEFT"
  }'
```

**Response (Fraud)**
```json
{
  "risk_score": 97.0,
  "status": "Fraud"
}
```

**Response (Safe)**
```json
{
  "risk_score": 3.0,
  "status": "Safe"
}
```

**Error Responses**

| Code | Cause |
|------|-------|
| 400 | Missing fields, wrong types, invalid `transaction_type` |
| 500 | Model inference or internal server error |

---

## Model Details

| Property | Value |
|----------|-------|
| File | `ml/model_correlated.joblib` |
| Algorithm | `RandomForestClassifier` (100 trees, `class_weight='balanced'`) |
| `predict_proba()` | ✅ Available — used to derive `risk_score` |
| Feature count | 12 |
| Features | `amount`, `is_new_device`, `is_vpn`, `failed_logins`, `is_new_beneficiary`, `transaction_type_IMPS`, `transaction_type_NEFT`, `transaction_type_RTGS`, `transaction_type_UPI`, `transaction_type_payment`, `transaction_type_transfer`, `transaction_type_wire` |
| Preprocessing | Manual one-hot encoding of `transaction_type` (no external scaler) |

---

## Notes for the Team

- **Do NOT retrain or modify** `ml/model_correlated.joblib`.
- The frontend must send `Content-Type: application/json` with `POST /predict`.
- CORS is enabled for all origins (`*`) in development. Restrict this in production.
- The `/dashboard` and `/alerts` endpoints read from the CSV files in `data/`; swap these with a real database query in production.
