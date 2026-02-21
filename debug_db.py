from db import Database
import json

db = Database()

print("--- Users ---")
users = db.execute_query("SELECT id, name, email FROM users")
for u in users:
    print(u)

print("\n--- Assessment Results ---")
results = db.execute_query("SELECT id, user_id, aptitude_score, created_at FROM assessment_results ORDER BY created_at DESC LIMIT 5")
if results:
    for r in results:
        print(r)
else:
    print("No results found.")
