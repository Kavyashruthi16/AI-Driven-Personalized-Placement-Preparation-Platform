import mysql.connector
from dotenv import load_dotenv
import os

load_dotenv()

# Step 1: Connect to MySQL Server (without specifying a database)
try:
    print("Connecting to MySQL...")
    conn = mysql.connector.connect(
        host=os.getenv("MYSQL_HOST", "localhost"),
        user=os.getenv("MYSQL_USER", "root"),
        password=os.getenv("MYSQL_PASSWORD", "")
    )
    cursor = conn.cursor()
    print("Connected successfully!")
    
    # Step 2: Create Database if not exists
    db_name = os.getenv("MYSQL_DB", "placement_prep_ai")
    cursor.execute(f"CREATE DATABASE IF NOT EXISTS {db_name}")
    print(f"Database '{db_name}' created/checked.")
    
    # Step 3: Use the database
    cursor.execute(f"USE {db_name}")
    
    # Step 4: Create Tables
    print("Creating tables...")
    with open('schema.sql', 'r') as f:
        schema_sql = f.read()
        # Splitting by semicolon to execute multiple statements
        statements = schema_sql.split(';')
        for statement in statements:
            if statement.strip():
                cursor.execute(statement)
    
    print("Tables created successfully!")
    conn.commit()
    cursor.close()
    conn.close()
    print("Setup complete. You can now run 'python app.py'.")

except mysql.connector.Error as err:
    print(f"Error: {err}")
    print("\nTroubleshooting:")
    print("1. Check if MySQL server is running.")
    print("2. Verify credentials in .env file.")
    if err.errno == 1045:
        print("   -> Access denied. You might need a password or use a different user.")
