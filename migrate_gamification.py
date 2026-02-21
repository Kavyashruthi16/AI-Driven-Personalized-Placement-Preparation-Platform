
from db import Database

db = Database()

print("Migrating Gamification Schema...")

# 1. Create daily_quests table
print("Creating daily_quests table...")
db.execute_query("""
CREATE TABLE IF NOT EXISTS daily_quests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    quest_date DATE,
    description VARCHAR(255),
    type VARCHAR(50), -- 'coding', 'aptitude', 'login', 'interview'
    target_count INT DEFAULT 1,
    current_count INT DEFAULT 0,
    reward_xp INT DEFAULT 20,
    is_completed BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
""")

# 2. Seed Badges
print("Seeding Badges...")
badges = [
    ("First Steps", "Completed your first task.", "footprints"),
    ("Streak Starter", "Maintained a 3-day streak.", "flame"),
    ("Week Warrior", "Maintained a 7-day streak.", "zap"),
    ("Code Novice", "Solved 10 coding problems.", "code"),
    ("Code Master", "Solved 50 coding problems.", "terminal"),
    ("Interview Ready", "Completed 5 mock interviews.", "mic"),
    ("Aptitude Ace", "Scored high in an aptitude test.", "brain")
]

for name, desc, icon in badges:
    # Check if exists
    existing = db.execute_query("SELECT id FROM badges WHERE name=%s", (name,))
    if not existing:
        db.execute_query("INSERT INTO badges (name, description, icon_icon) VALUES (%s, %s, %s)", (name, desc, icon))
        print(f"Added badge: {name}")

print("Gamification migration complete.")
