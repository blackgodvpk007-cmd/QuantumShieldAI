import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "quantumshield_secret")
    
    DATABASE_TYPE = os.environ.get("DATABASE_TYPE", "sqlite").lower()
    
    if DATABASE_TYPE == "sqlite":
        basedir = os.path.abspath(os.path.dirname(__file__))
        DATABASE_URL = os.environ.get("DATABASE_URL", "sqlite:///quantumshield_ai.db")
        if DATABASE_URL.startswith("sqlite:///") and not DATABASE_URL.startswith("sqlite:////"):
            # Ensure database is created in the backend folder
            db_name = DATABASE_URL.split("sqlite:///")[1]
            DATABASE_URL = f"sqlite:///{os.path.join(basedir, db_name)}"
        SQLALCHEMY_DATABASE_URI = DATABASE_URL
    else:
        MYSQL_HOST = os.environ.get("MYSQL_HOST", "localhost")
        MYSQL_PORT = os.environ.get("MYSQL_PORT", "3306")
        MYSQL_USER = os.environ.get("MYSQL_USER", "root")
        MYSQL_PASSWORD = os.environ.get("MYSQL_PASSWORD", "")
        MYSQL_DATABASE = os.environ.get("MYSQL_DATABASE", "quantumshield_ai")
        SQLALCHEMY_DATABASE_URI = f"mysql+pymysql://{MYSQL_USER}:{MYSQL_PASSWORD}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DATABASE}"

    SQLALCHEMY_TRACK_MODIFICATIONS = False
