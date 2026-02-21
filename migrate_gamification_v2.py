
from db import Database

db = Database()

print("Migrating Gamification Schema V2...")

# 1. Create user_badges table
print("Creating user_badges table...")
db.execute_query("""
CREATE TABLE IF NOT EXISTS user_badges (
    user_id INT,
    badge_id INT,
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, badge_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (badge_id) REFERENCES badges(id) ON DELETE CASCADE
);
""")

print("Gamification migration V2 complete.")
