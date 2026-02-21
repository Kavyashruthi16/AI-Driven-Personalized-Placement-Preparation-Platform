import mysql.connector
import os
from dotenv import load_dotenv

# Explicitly point to the .env file in the same directory
load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

print("Attempting to connect to DB...")
try:
    conn = mysql.connector.connect(
        host=os.getenv("MYSQL_HOST", "localhost"),
        user=os.getenv("MYSQL_USER", "root"),
        password=os.getenv("MYSQL_PASSWORD", ""),
        database=os.getenv("MYSQL_DB", "placement_prep_ai")
    )
    cursor = conn.cursor()
    print("Connected.")

    try:
        cursor.execute("ALTER TABLE user_stats ADD COLUMN total_xp INT DEFAULT 0;")
        print("Added total_xp")
    except Exception as e:
        print(f"total_xp error (likely exists): {e}")

    try:
        cursor.execute("ALTER TABLE user_stats ADD COLUMN current_level INT DEFAULT 1;")
        print("Added current_level")
    except Exception as e:
        print(f"current_level error (likely exists): {e}")
        
    conn.commit()
    conn.close()
    print("Migration complete.")

except Exception as e:
    print(f"Connection failed: {e}")
