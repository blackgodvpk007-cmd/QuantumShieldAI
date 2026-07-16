# QuantumShieldAI — Full Stack Application

A full-stack AI-powered bank security platform featuring:
- 🛡️ **Cinematic Intro** — animated loading sequence
- 📊 **SOC Dashboard** — fraud charts, metrics, and recent alerts
- 🚨 **Live Alerts** — filterable threat log with search
- 🔬 **Investigations** — detailed fraud case files + forensic network graph
- 📈 **Analytics** — heatmaps, timeline charts, and risk distributions
- 🤖 **Fraud Predictor** — real-time ML prediction via backend API
- 🧠 **Threat Intelligence** — CVE bulletins, APT actors, IP blacklists
- 📄 **Reports** — compliance reports and CSV/Excel/PDF export
- ⚙️ **Settings** — MFA, AI automation levels, SIEM configuration

---

## Project Structure

```
QuantumShieldAI-main/
├── backend/          ← Flask REST API
│   ├── app.py        ← Application factory (port 5000)
│   └── routes.py     ← /dashboard, /alerts, /predict, /health
├── ml/               ← ML model files
│   ├── model_correlated.joblib  ← Trained Random Forest model
│   └── correlate_and_train.py  ← Training script
├── data/             ← Synthetic banking dataset CSVs
├── frontend/         ← React + Vite + TypeScript app
│   └── src/
│       ├── pages/    ← All page components
│       └── components/ ← UI components + Layout
└── README.md
```

---

## Running the Application

### Step 1: Start the Flask Backend
```bash
cd backend
python app.py
# ✅ Backend running at http://localhost:5000
```

### Step 2: Start the Frontend Dev Server
```bash
cd frontend
npm run dev
# ✅ Frontend running at http://localhost:5173
```

### API Endpoints (Backend)
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/health` | Health check |
| GET | `/dashboard` | Aggregate fraud statistics |
| GET | `/alerts?limit=20` | Recent fraud alerts |
| POST | `/predict` | ML fraud prediction |

### Fraud Prediction Request (POST /predict)
```json
{
  "amount": 150000,
  "is_new_device": 1,
  "is_vpn": 1,
  "failed_logins": 5,
  "is_new_beneficiary": 1,
  "transaction_type": "NEFT"
}
```

### Credentials
Any username works — just enter anything in the login screen.

---

## Tech Stack
- **Frontend**: React 19, Vite, TypeScript, TailwindCSS v4, Framer Motion, Recharts, Lucide
- **Backend**: Python 3, Flask, Flask-CORS, Pandas, Scikit-learn, Joblib
- **ML Model**: Random Forest Classifier (trained on synthetic banking data)