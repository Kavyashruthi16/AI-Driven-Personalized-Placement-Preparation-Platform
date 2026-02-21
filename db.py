
import mysql.connector
from mysql.connector import pooling
from dotenv import load_dotenv
import os

load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

class Database:
    def __init__(self):
        # Create a connection pool
        self.dbconfig = {
            "host": os.getenv("MYSQL_HOST", "localhost"),
            "user": os.getenv("MYSQL_USER", "root"),
            "password": os.getenv("MYSQL_PASSWORD", ""),
            "database": os.getenv("MYSQL_DB", "placement_prep_ai"),
            "pool_name": "mypool",
            "pool_size": 10,
            "autocommit": False
        }
        try:
            self.pool = mysql.connector.pooling.MySQLConnectionPool(**self.dbconfig)
            print("Database connection pool created")
        except mysql.connector.Error as err:
            print(f"Error creating pool: {err}")
            self.pool = None

    def get_connection(self):
        try:
            return self.pool.get_connection()
        except mysql.connector.Error as err:
             print(f"Error getting connection from pool: {err}")
             # Fallback? or just fail. 
             # If pool is exhausted or server gone, we might try to recreate pool?
             return None

    def execute_query(self, query, params=None):
        if not self.pool:
             print("Database pool not initialized.")
             return None

        connection = None
        cursor = None
        try:
            connection = self.get_connection()
            if not connection:
                 return None
            
            if not connection.is_connected():
                connection.reconnect(attempts=3, delay=0)
            
            cursor = connection.cursor(dictionary=True)
            cursor.execute(query, params or ())
            
            if query.strip().upper().startswith("SELECT"):
                result = cursor.fetchall()
                return result
            else:
                connection.commit()
                return cursor.lastrowid
        except mysql.connector.Error as err:
            print(f"Database Error: {err}")
            if connection:
                try:
                    connection.rollback()
                except:
                    pass
            # Don't raise, just return None or empty? Or raise for app.py to handle 500
            # Raising lets app.py catch it
            raise err
        finally:
            if cursor:
                cursor.close()
            if connection:
                connection.close() # Returns to pool

db = Database()
