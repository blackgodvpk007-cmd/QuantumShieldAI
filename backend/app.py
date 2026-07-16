"""
QuantumShieldAI — Flask Backend Entry Point
Member 3 (Backend Engineer): integrates the trained ML model with a REST API.
"""

import os
import joblib
from flask import Flask
from flask_cors import CORS
from flask_migrate import Migrate

from routes import api_bp
from config import Config
from database import db
import models



def create_app() -> Flask:
    """Application factory."""
    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)
    Migrate(app, db)

    # ── CORS ────────────────────────────────────────────────────────────────────
    # Allow all origins in development; restrict to your frontend origin in prod.
    CORS(app, resources={r"/*": {"origins": "*"}})

    # ── Load ML model once at startup ───────────────────────────────────────────
    model_path = os.path.join(
        os.path.dirname(os.path.abspath(__file__)),
        "..", "ml", "model_correlated.joblib"
    )
    if not os.path.exists(model_path):
        raise FileNotFoundError(
            f"Trained model not found at: {model_path}\n"
            "Run ml/correlate_and_train.py first."
        )
    app.config["MODEL"] = joblib.load(model_path)
    app.config["FEATURE_NAMES"] = list(app.config["MODEL"].feature_names_in_)

    # ── Register Blueprint ───────────────────────────────────────────────────────
    app.register_blueprint(api_bp)

    return app


if __name__ == "__main__":
    flask_app = create_app()
    flask_app.run(host="0.0.0.0", port=5000, debug=True)
