
import mysql.connector
import os
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

try:
    conn = mysql.connector.connect(
        host=os.getenv("MYSQL_HOST", "localhost"),
        user=os.getenv("MYSQL_USER", "root"),
        password=os.getenv("MYSQL_PASSWORD", ""),
        database=os.getenv("MYSQL_DB", "placement_prep_ai")
    )
    cursor = conn.cursor()
    cursor.execute("DESCRIBE users;")
    columns = cursor.fetchall()
    
    with open('users_schema.txt', 'w') as f:
        for col in columns:
            f.write(str(col) + '\n')
            
    conn.close()
except Exception as e:
    with open('users_schema.txt', 'w') as f:
        f.write(f"Error: {e}")
