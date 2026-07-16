import pymysql
import os
from dotenv import load_dotenv

load_dotenv()

host = os.environ.get("MYSQL_HOST", "localhost")
port = int(os.environ.get("MYSQL_PORT", 3306))
user = os.environ.get("MYSQL_USER", "root")
password = os.environ.get("MYSQL_PASSWORD", "your_password")
database = os.environ.get("MYSQL_DATABASE", "quantumshield_ai")

try:
    conn = pymysql.connect(host=host, port=port, user=user, password=password)
    cursor = conn.cursor()
    cursor.execute(f"CREATE DATABASE IF NOT EXISTS {database}")
    print(f"Database {database} created or already exists.")
    conn.close()
except Exception as e:
    print(f"Failed to create database: {e}")
