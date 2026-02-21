from flask import Flask, request, jsonify
from flask_cors import CORS
from db import Database
from ai_service import ai_service
import json
import os
from werkzeug.utils import secure_filename
from werkzeug.security import generate_password_hash, check_password_hash
import PyPDF2

app = Flask(__name__)
CORS(app)

db = Database()

UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route('/api/onboarding', methods=['POST'])
def onboarding():
    data = request.json
    try:
        # Save user to DB
        user_id = db.execute_query(
            "INSERT INTO users (name, email, degree, branch, dream_role, target_companies, skills, study_hours) VALUES (%s, %s, %s, %s, %s, %s, %s, %s)",
            (data['name'], data['email'], data['degree'], data['branch'], data['dreamRole'], data['targetCompanies'], str(data['skills']), data['studyHours'])
        )
        
        # Trigger AI for plan
        plan = ai_service.generate_study_plan(data)
        
        # Save plan to DB
        db.execute_query(
            "INSERT INTO study_plans (user_id, plan_json) VALUES (%s, %s)",
            (user_id, json.dumps(plan))
        )
        
        return jsonify({"success": True, "user_id": user_id, "plan": plan}), 201

    except Exception as e:
        print(f"Error in onboarding: {e}")
        return jsonify({"error": "Failed to process onboarding"}), 500

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    name = data.get('name')
    
    if not email or not password or not name:
        return jsonify({"error": "Missing required fields"}), 400
        
    try:
        # Check if user exists
        existing = db.execute_query("SELECT id FROM users WHERE email=%s", (email,))
        if existing:
            return jsonify({"error": "User already exists"}), 400
            
        hashed_password = generate_password_hash(password)
        
        # Insert user
        db.execute_query(
            "INSERT INTO users (name, email, password_hash) VALUES (%s, %s, %s)",
            (name, email, hashed_password)
        )
        
        # Get the new user ID
        user = db.execute_query("SELECT id, name, email FROM users WHERE email=%s", (email,))
        
        return jsonify({"success": True, "user": user[0]}), 201
    except Exception as e:
        error_msg = f"Error in signup: {str(e)}"
        print(error_msg)
        with open('error.log', 'a') as f:
            f.write(error_msg + '\n')
        return jsonify({"error": f"Signup failed: {str(e)}"}), 500

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    
    if not email or not password:
        return jsonify({"error": "Missing credentials"}), 400
        
    try:
        users = db.execute_query("SELECT * FROM users WHERE email=%s", (email,))
        if not users:
            return jsonify({"error": "Invalid credentials"}), 401
            
        user = users[0]
        if check_password_hash(user['password_hash'], password):
            # Return user info (excluding password)
            user_data = {
                "id": user['id'],
                "name": user['name'],
                "email": user['email'],
                "degree": user.get('degree'),
                "branch": user.get('branch')
            }
            return jsonify({"success": True, "user": user_data}), 200
        else:
            return jsonify({"error": "Invalid credentials"}), 401
    except Exception as e:
        print(f"Error in login: {e}")
        return jsonify({"error": "Login failed"}), 500

@app.route('/api/profile/update', methods=['POST'])
def update_profile():
    data = request.json
    user_id = data.get('user_id')
    
    try:
        # fields to update
        name = data.get('name')
        dream_role = data.get('dream_role')
        skills = data.get('skills') # comma separated string
        target_companies = data.get('target_companies')
        
        # Construct query dynamically or just update all
        query = "UPDATE users SET name=%s, dream_role=%s, skills=%s, target_companies=%s WHERE id=%s"
        db.execute_query(query, (name, dream_role, skills, target_companies, user_id))
        
        return jsonify({"success": True})
    except Exception as e:
        print(f"Error updating profile: {e}")
        return jsonify({"error": str(e)}), 500


@app.route('/api/plan/<int:user_id>', methods=['GET'])
def get_plan(user_id):
    try:
        rows = db.execute_query("SELECT plan_json FROM study_plans WHERE user_id=%s ORDER BY generated_at DESC LIMIT 1", (user_id,))
        if rows:
            return jsonify(json.loads(rows[0]['plan_json']))
        return jsonify({"error": "No plan found"}), 404
    except Exception as e:
        print(f"Error fetching plan: {e}")
        return jsonify({"error": "Failed to fetch plan"}), 500

@app.route('/api/roadmap/generate', methods=['POST'])
def generate_roadmap():
    data = request.json
    user_id = data.get('user_id')
    
    try:
        # Get User Profile
        user_rows = db.execute_query("SELECT * FROM users WHERE id=%s", (user_id,))
        if not user_rows:
            return jsonify({"error": "User not found"}), 404
        user = user_rows[0]
        
        # Get Assessment Results (optional but helpful for context)
        assessment_rows = db.execute_query("SELECT * FROM assessment_results WHERE user_id=%s ORDER BY created_at DESC LIMIT 1", (user_id,))
        assessment_context = assessment_rows[0] if assessment_rows else {}
        
        # Merge context for AI
        context = {
            "name": user['name'],
            "dream_role": user.get('dream_role', 'Software Engineer'),
            "target_companies": user.get('target_companies', 'Top Tech'),
            "skills": user.get('skills', 'Beginner'),
            "study_hours": user.get('study_hours', 2),
            "assessment_feedback": assessment_context.get('detailed_feedback', {})
        }
        
        # Generate Plan
        plan = ai_service.generate_study_plan(context)
        
        if "error" in plan:
             return jsonify(plan), 500

        # Save Plan
        plan_json = json.dumps(plan)
        db.execute_query("INSERT INTO study_plans (user_id, plan_json) VALUES (%s, %s)", (user_id, plan_json))
        
        return jsonify(plan)
    except Exception as e:
        print(f"Error generating roadmap: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    message = data.get('message', '')
    history = data.get('history', [])
    interview_type = data.get('type', 'General')
    
    try:
        # Using Gemini via AI service
        response = ai_service.get_interview_response(history, message, interview_type)
        return jsonify({"role": "ai", "text": response})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/interview/end', methods=['POST'])
def end_interview():
    data = request.json
    user_id = data.get('user_id')
    history = data.get('history', [])
    interview_type = data.get('type', 'General')
    
    try:
        # Generate Feedback
        feedback_data = ai_service.generate_interview_feedback(history, interview_type)
        
        # Save to DB
        chat_log = json.dumps(history)
        feedback_str = json.dumps(feedback_data)
        score = feedback_data.get('score', 0)
        
        if user_id:
            db.execute_query(
                "INSERT INTO interviews (user_id, topic, score, feedback, chat_log) VALUES (%s, %s, %s, %s, %s)",
                (user_id, interview_type, score, feedback_str, chat_log)
            )
            # Add XP
            db.execute_query("UPDATE user_stats SET total_xp = total_xp + 50 WHERE user_id=%s", (user_id,))
            
        return jsonify(feedback_data)
    except Exception as e:
        print(f"Error ending interview: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/resume/analyze', methods=['POST'])
def analyze_resume():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    
    file = request.files['file']
    dream_role = request.form.get('dream_role', 'General Role')
    
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    if file:
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)

        # Extract text from PDF
        text = ""
        try:
            with open(filepath, 'rb') as f:
                reader = PyPDF2.PdfReader(f)
                for page in reader.pages:
                    text += page.extract_text()
        except Exception as e:
             return jsonify({"error": f"Failed to read PDF: {str(e)}"}), 500

        # AI Analysis
        analysis = ai_service.analyze_resume(text, dream_role)
        return jsonify(analysis)

@app.route('/api/jobs', methods=['POST'])
def recommend_jobs():
    data = request.json
    try:
        # data should contain user profile (dream_role, skills)
        jobs = ai_service.get_job_recommendations(data)
        return jsonify({"jobs": jobs})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

from datetime import date, datetime

@app.route('/api/progress/<int:user_id>', methods=['GET'])
def get_progress(user_id):
    try:
        # Get Streak
        stats = db.execute_query("SELECT streak, last_activity_date FROM user_stats WHERE user_id=%s", (user_id,))
        streak = stats[0]['streak'] if stats else 0
        
        # Get Completed Tasks
        completed = db.execute_query("SELECT task_description FROM completed_tasks WHERE user_id=%s", (user_id,))
        completed_tasks = [row['task_description'] for row in completed] if completed else []
        
        return jsonify({"streak": streak, "completed_tasks": completed_tasks})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/progress/complete', methods=['POST'])
def complete_task():
    data = request.json
    user_id = data.get('user_id')
    task_desc = data.get('task')
    task_type = data.get('type') # New field
    
    try:
        # Record task completion
        day_number = data.get('day_number', 1)
        db.execute_query("INSERT INTO completed_tasks (user_id, task_description, day_number) VALUES (%s, %s, %s)", (user_id, task_desc, day_number))
        
        # Update Streak
        today = date.today()
        stats = db.execute_query("SELECT * FROM user_stats WHERE user_id=%s", (user_id,))
        
        if not stats:
            db.execute_query("INSERT INTO user_stats (user_id, streak, last_activity_date, total_xp) VALUES (%s, 1, %s, 10)", (user_id, today))
            streak = 1
        else:
            last_date = stats[0]['last_activity_date'] 
            streak = stats[0]['streak']
            
            # Convert last_date to date object if it's not already
            if hasattr(last_date, 'date'):
                 last_date = last_date.date()
            elif isinstance(last_date, str):
                 try:
                     last_date = datetime.strptime(last_date, '%Y-%m-%d').date()
                 except:
                     pass # Fallback

            delta = (today - last_date).days
            
            if delta == 0:
                pass # Already active today
            elif delta == 1:
                streak += 1
                db.execute_query("UPDATE user_stats SET streak=%s, last_activity_date=%s WHERE user_id=%s", (streak, today, user_id))
            else:
                streak = 1 # Streak broken
                db.execute_query("UPDATE user_stats SET streak=%s, last_activity_date=%s WHERE user_id=%s", (streak, today, user_id))
        
        # Add XP (base task XP)
        db.execute_query("UPDATE user_stats SET total_xp = total_xp + 10, current_level = FLOOR((total_xp + 10) / 100) + 1 WHERE user_id=%s", (user_id,))

        # Update Daily Quests
        quest_updates = []
        if task_type:
            quests = db.execute_query("SELECT * FROM daily_quests WHERE user_id=%s AND quest_date=%s AND type=%s AND is_completed=FALSE", (user_id, today, task_type))
            for quest in quests:
                new_count = quest['current_count'] + 1
                is_completed = 1 if new_count >= quest['target_count'] else 0
                
                db.execute_query("UPDATE daily_quests SET current_count=%s, is_completed=%s WHERE id=%s", (new_count, is_completed, quest['id']))
                
                if is_completed:
                    db.execute_query("UPDATE user_stats SET total_xp = total_xp + %s WHERE user_id=%s", (quest['reward_xp'], user_id))
                    quest_updates.append(f"Quest Complete: {quest['description']}")

        return jsonify({"success": True, "streak": streak, "quest_updates": quest_updates})
    except Exception as e:
        print(e)
        return jsonify({"error": str(e)}), 500

@app.route('/api/dashboard/<int:user_id>', methods=['GET'])
def get_dashboard(user_id):
    try:
        # 1. Get User Profile & Stats
        user = db.execute_query("SELECT name, dream_role, skills, target_companies FROM users WHERE id=%s", (user_id,))
        if not user:
             return jsonify({"error": "User not found"}), 404
        
        stats = db.execute_query("SELECT * FROM user_stats WHERE user_id=%s", (user_id,))
        stats_data = stats[0] if stats else {"streak": 0, "total_xp": 0, "current_level": 1}
        
        # 2. Get Study Plan
        plan_rows = db.execute_query("SELECT plan_json FROM study_plans WHERE user_id=%s ORDER BY generated_at DESC LIMIT 1", (user_id,))
        plan = {}
        if plan_rows:
            raw_plan = plan_rows[0]['plan_json']
            if isinstance(raw_plan, str):
                try:
                    plan = json.loads(raw_plan)
                except:
                    plan = {}
            elif isinstance(raw_plan, dict):
                plan = raw_plan
            else:
                plan = {}
        
        # 3. Determine Current Day
        # simple logic: count completed tasks to estimate progress, or just show Day 1 if no plan
        completed = db.execute_query("SELECT day_number, task_description FROM completed_tasks WHERE user_id=%s", (user_id,))
        completed_tasks = [c['task_description'] for c in completed] if completed else []
        
        # Logic to find first incomplete day
        current_day_plan = None
        current_day_number = 1
        
        # Calculate Category Progress
        category_progress = {
            'aptitude': {'completed': 0, 'total': 0},
            'coding': {'completed': 0, 'total': 0},
            'cs': {'completed': 0, 'total': 0},
            'communication': {'completed': 0, 'total': 0}
        }
        
        if plan and 'weeks' in plan:
            found = False
            for week in plan['weeks']:
                for day in week.get('days', []):
                    # Check if all tasks in this day are complete
                    tasks = day.get('tasks', {})
                    is_day_complete = True
                    
                    # specific check for our known task types
                    for task_type in ['aptitude', 'coding', 'cs', 'communication']:
                        task_detail = tasks.get(task_type)
                        if task_detail:
                            category_progress[task_type]['total'] += 1
                            if task_detail.get('desc') in completed_tasks:
                                category_progress[task_type]['completed'] += 1
                            else:
                                is_day_complete = False
                    
                    if not is_day_complete and not found:
                        current_day_plan = day
                        current_day_number = day.get('day_number', 1)
                        found = True
                        
            # If all done, show last day or a "All caught up" message
            if not found and plan['weeks']:
                 current_day_plan = {"theme": "Review", "day_number": 43, "tasks": {}}
        
        return jsonify({
            "user": user[0],
            "stats": stats_data,
            "today": current_day_plan,
            "completed_tasks": completed_tasks,
            "readiness": plan.get('readiness_score', 0) if plan else 0,
            "progress": category_progress
        })
    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"Error dashboard: {e}")
        return jsonify({"error": str(e), "traceback": traceback.format_exc()}), 500

@app.route('/test', methods=['GET'])
def test():
    return jsonify({"message": "Backend is running!"})

@app.route('/api/assessment/submit', methods=['POST'])
def submit_assessment():
    data = request.json
    # Assume user_id is passed in data
    user_id = data.get('user_id')
    
    try:
        if not user_id:
             # Basic handling if user_id missing
             return jsonify({"error": "User ID required"}), 400

        # AI Logic
        evaluation = ai_service.evaluate_assessment(data)
        
        # Save to DB - Ensure detailed_feedback is JSON string
        feedback_json = json.dumps(evaluation.get('detailed_feedback', {}))
        
        db.execute_query(
            "INSERT INTO assessment_results (user_id, aptitude_score, coding_score, cs_basics_score, communication_score, detailed_feedback) VALUES (%s, %s, %s, %s, %s, %s)",
            (user_id, evaluation.get('aptitude_score', 0), evaluation.get('coding_score', 0), evaluation.get('cs_basics_score', 0), evaluation.get('communication_score', 0), feedback_json)
        )
        
        # Update user stats - XP and Level (Simple formula: 100 XP per level)
        db.execute_query("UPDATE user_stats SET total_xp = total_xp + 100, current_level = FLOOR((total_xp + 100) / 100) + 1 WHERE user_id=%s", (user_id,))
        
        return jsonify(evaluation)
    except Exception as e:
        print(f"Error submitting assessment: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/assessment/latest/<int:user_id>', methods=['GET'])
def get_latest_assessment(user_id):
    try:
        rows = db.execute_query("SELECT * FROM assessment_results WHERE user_id=%s ORDER BY created_at DESC LIMIT 1", (user_id,))
        if rows:
            result = rows[0]
            # Ensure feedback is parsed as JSON if it's a string
            if isinstance(result.get('detailed_feedback'), str):
                try:
                    result['detailed_feedback'] = json.loads(result['detailed_feedback'])
                except:
                    pass
            return jsonify(result)
        return jsonify({"error": "No assessment found"}), 404
    except Exception as e:
        print(f"Error fetching assessment: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/career-advice/<int:user_id>', methods=['GET'])
def get_career_advice(user_id):
    try:
        user_rows = db.execute_query("SELECT * FROM users WHERE id=%s", (user_id,))
        if not user_rows:
            return jsonify({"error": "User not found"}), 404
        user = user_rows[0]
        
        # Get latest assessment
        assessments = db.execute_query("SELECT * FROM assessment_results WHERE user_id=%s ORDER BY created_at DESC LIMIT 1", (user_id,))
        assessment_results = assessments[0] if assessments else {}
        
        advice = ai_service.generate_career_advice(user, assessment_results)
        
        # Determine fallback if AI fails
        if "error" in advice:
             # retry or return partial
             pass
             
        # Save advice to DB ? (Optional)
        
        return jsonify(advice)
    except Exception as e:
        print(f"Error career advice: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/backup-plan/<int:user_id>', methods=['GET'])
def get_backup_plan(user_id):
    try:
        user_rows = db.execute_query("SELECT * FROM users WHERE id=%s", (user_id,))
        if not user_rows:
             return jsonify({"error": "User not found"}), 404
        user = user_rows[0]
        
        plan = ai_service.generate_backup_plan(user)
        return jsonify(plan)
    except Exception as e:
        print(f"Error backup plan: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/leaderboard', methods=['GET'])
def get_leaderboard():
    try:
        # Join user_stats with users to get names
        query = """
            SELECT u.name, s.total_xp, s.current_level, s.streak 
            FROM user_stats s
            JOIN users u ON s.user_id = u.id
            ORDER BY s.total_xp DESC
            LIMIT 10
        """
        leaderboard = db.execute_query(query)
        return jsonify(leaderboard)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/gamification/<int:user_id>', methods=['GET'])
def get_gamification(user_id):
    try:
        # User Stats
        stats = db.execute_query("SELECT total_xp, current_level, streak FROM user_stats WHERE user_id=%s", (user_id,))
        stats_data = stats[0] if stats else {"total_xp": 0, "current_level": 1, "streak": 0}
        
        # Badges
        badges = db.execute_query("""
            SELECT b.name, b.description, b.icon_icon, ub.earned_at 
            FROM badges b
            JOIN user_badges ub ON b.id = ub.badge_id
            WHERE ub.user_id = %s
        """, (user_id,))
        
        return jsonify({
            **stats_data,
            "badges": badges
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/quests/<int:user_id>', methods=['GET'])
def get_daily_quests(user_id):
    try:
        today = date.today()
        
        # Check existing quests for today
        quests = db.execute_query("SELECT * FROM daily_quests WHERE user_id=%s AND quest_date=%s", (user_id, today))
        
        if not quests:
            # Generate new quests (Simple logic for now, could be AI)
            new_quests = [
                {"description": "Complete 1 Aptitude Practice", "type": "aptitude", "target": 1, "xp": 20},
                {"description": "Solve 3 Coding Problems", "type": "coding", "target": 3, "xp": 50},
                {"description": "Finish 1 Mock Interview", "type": "interview", "target": 1, "xp": 100}
            ]
            
            for q in new_quests:
                db.execute_query(
                    "INSERT INTO daily_quests (user_id, quest_date, description, type, target_count, reward_xp) VALUES (%s, %s, %s, %s, %s, %s)",
                    (user_id, today, q['description'], q['type'], q['target'], q['xp'])
                )
            
            quests = db.execute_query("SELECT * FROM daily_quests WHERE user_id=%s AND quest_date=%s", (user_id, today))
            
        return jsonify({"quests": quests})
    except Exception as e:
        print(f"Error getting quests: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/quests/progress', methods=['POST'])
def update_quest_progress():
    data = request.json
    user_id = data.get('user_id')
    action_type = data.get('type') # 'aptitude', 'coding', 'interview'
    
    try:
        today = date.today()
        
        # Find matching quests
        quests = db.execute_query("SELECT * FROM daily_quests WHERE user_id=%s AND quest_date=%s AND type=%s AND is_completed=FALSE", (user_id, today, action_type))
        
        updates = []
        for quest in quests:
            new_count = quest['current_count'] + 1
            is_completed = new_count >= quest['target_count']
            
            db.execute_query("UPDATE daily_quests SET current_count=%s, is_completed=%s WHERE id=%s", (new_count, is_completed, quest['id']))
            
            if is_completed:
                # Award XP
                db.execute_query("UPDATE user_stats SET total_xp = total_xp + %s WHERE user_id=%s", (quest['reward_xp'], user_id))
                updates.append(f"Quest Complete: {quest['description']} (+{quest['reward_xp']} XP)")
                
                # Check for badges (e.g., first quest)
                # This could be more complex
        
        return jsonify({"success": True, "updates": updates})
    except Exception as e:
        print(f"Error quest progress: {e}")
        return jsonify({"error": str(e)}), 500


@app.route('/api/practice/code/run', methods=['POST'])
def run_practice_code():
    data = request.json
    code = data.get('code')
    language = data.get('language', 'python')
    problem = data.get('problem', 'General')
    test_cases = data.get('test_cases', [])
    
    try:
        result = ai_service.analyze_code_solution(code, problem, language, test_cases)
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/practice/aptitude/result', methods=['POST'])
def analyze_aptitude():
    data = request.json
    # Expected: { total: 10, score: 6, breakdown: {"Probability": "0/2", ...} }
    try:
        analysis = ai_service.analyze_aptitude_result(data.get('total'), data.get('score'), data.get('breakdown'))
        return jsonify(analysis)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/analytics/<int:user_id>', methods=['GET'])
def get_analytics(user_id):
    try:
        # 1. Aptitude Progression (using assessment results)
        apt_rows = db.execute_query("SELECT created_at, aptitude_score FROM assessment_results WHERE user_id=%s ORDER BY created_at ASC", (user_id,))
        apt_data = [{"date": row['created_at'].strftime("%Y-%m-%d"), "score": row['aptitude_score']} for row in apt_rows]

        # 2. Coding Progression (using assessment results for now as proxy for skill level)
        code_rows = db.execute_query("SELECT created_at, coding_score FROM assessment_results WHERE user_id=%s ORDER BY created_at ASC", (user_id,))
        code_data = [{"date": row['created_at'].strftime("%Y-%m-%d"), "level": row['coding_score']} for row in code_rows]

        # 3. Mock Interview Ratings
        interview_rows = db.execute_query("SELECT created_at, score, topic FROM interviews WHERE user_id=%s ORDER BY created_at ASC", (user_id,))
        interview_data = [{"date": row['created_at'].strftime("%Y-%m-%d"), "score": row['score'], "topic": row['topic']} for row in interview_rows]

        # 4. Milestones
        # Count coding tasks
        coding_count_rows = db.execute_query("SELECT COUNT(*) as count FROM completed_tasks WHERE user_id=%s AND (task_description LIKE '%code%' OR task_description LIKE '%problem%' OR task_description LIKE '%leetcode%')", (user_id,))
        coding_count = coding_count_rows[0]['count'] if coding_count_rows else 0

        # Count interviews
        interview_count = len(interview_rows)

        milestones = []
        if coding_count >= 100:
            milestones.append("Solved 100+ Coding Problems")
        elif coding_count >= 50:
            milestones.append("Solved 50+ Coding Problems")
        elif coding_count >= 10:
            milestones.append("Solved 10+ Coding Problems")
            
        if interview_count >= 10:
             milestones.append("Completed 10+ Mock Interviews")
        elif interview_count > 0:
             milestones.append("Completed First Mock Interview")

        return jsonify({
            "aptitude": apt_data,
            "coding": code_data,
            "interviews": interview_data,
            "counts": {
                "coding_problems": coding_count,
                "interviews": interview_count
            },
            "milestones": milestones
        })
    except Exception as e:
        print(f"Error analytics: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/nudge/<int:user_id>', methods=['GET'])
def get_nudge(user_id):
    try:
        # Get Context
        stats = db.execute_query("SELECT streak, last_activity_date FROM user_stats WHERE user_id=%s", (user_id,))
        if not stats:
            return jsonify({"nudge": "Welcome! Start your first task today."})
        
        stat = stats[0]
        streak = stat['streak']
        last_active = stat['last_activity_date']
        
        # Determine urgency
        today = date.today()
        # Convert last_active to date object if needed
        if hasattr(last_active, 'date'):
             last_active_date = last_active.date()
        elif isinstance(last_active, str):
             try:
                 last_active_date = datetime.strptime(last_active, '%Y-%m-%d').date()
             except:
                 last_active_date = today # Fallback
        else:
            last_active_date = today

        delta = (today - last_active_date).days
        
        nudge = ""
        
        if delta > 1:
            nudge = "You missed yesterday's plan. Let's do a lighter session today to get back on track."
        elif streak > 5:
            nudge = f"You're on a {streak}-day streak! Keep the momentum going!"
        elif delta == 0:
            nudge = "Great job today! Review your weak areas before sleeping."
        else:
             nudge = "Your placements are getting closer. Time to focus on mocks."
        
        return jsonify({"nudge": nudge})

    except Exception as e:
        print(f"Error nudge: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(debug=False, host='0.0.0.0', port=port)
