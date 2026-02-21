from db import Database
import os

def init_db():
    db = Database()
    
    with open('schema.sql', 'r') as f:
        schema = f.read()
    
    # Split by semicolon to execute statement by statement
    statements = schema.split(';')
    
    for statement in statements:
        if statement.strip():
            print(f"Executing: {statement[:50]}...")
            try:
                db.execute_query(statement)
            except Exception as e:
                print(f"Error: {e}")
                
if __name__ == '__main__':
    init_db()
    print("Database initialized.")
