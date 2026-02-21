import google.generativeai as genai
import os
import json
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

class AIService:
    def __init__(self):
        api_key = os.getenv("GOOGLE_API_KEY")
        if not api_key:
            print("WARNING: GOOGLE_API_KEY not found in .env")
        else:
            genai.configure(api_key=api_key)
            self.model = genai.GenerativeModel('gemini-2.5-flash')

    def generate_study_plan(self, user_profile):
        prompt = f"""
        Act as an expert career coach. Based on this profile:
        - Name: {user_profile.get('name')}
        - Dream Role: {user_profile.get('dream_role')}
        - Target Companies: {user_profile.get('target_companies')}
        - Current Skills: {user_profile.get('skills')}
        - Study Hours/Day: {user_profile.get('study_hours')}
        
        Generate a detailed 6-week study plan in valid JSON format.
        The JSON should have a 'weeks' array (length 6). Each week has a 'days' array (length 7).
        Each 'day' object MUST have:
        - 'day_number' (1 to 42)
        - 'theme' (e.g., "Arrays & Probability")
        - 'tasks': {{
            "aptitude": {{"desc": "Topic description...", "time": "20 min"}},
            "coding": {{"desc": "Problem description...", "time": "30 min"}},
            "cs": {{"desc": "Topic description...", "time": "15 min"}},
            "communication": {{"desc": "Exercise description...", "time": "10 min"}}
        }}
        
        Also include a 'readiness_score' (0-100) based on skills and dream role match.
        Return ONLY valid JSON, no markdown.
        """
        try:
            response = self.model.generate_content(prompt)
            # Basic cleanup if model returns markdown ticks
            text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text)
        except Exception as e:
            print(f"Error generating plan: {e}")
            return {"weeks": [], "error": str(e)}

    def get_interview_response(self, history, message, interview_type="General"):
        try:
            # Sanitize history for Gemini API
            formatted_history = []
            
            # System prompt to set context
            system_instruction = f"""
            Act as a strict but encouraging Interviewer for a {interview_type} interview.
            
            Guidelines:
            - If {interview_type} == 'Technical': Ask coding problems, system design questions, and drill down on concepts.
            - If {interview_type} == 'Behavioral': Use the STAR method, ask about conflict resolution, teamwork, and challenges.
            - If {interview_type} == 'HR': Ask about salary expectations, company culture fit, and career goals.
            - Keep responses concise (under 3 sentences) unless explaining a complex concept.
            - After the candidate answers, provide brief feedback (rating 1-5 stars implied) and ask the next relevant question.
            - Do not reveal the answer immediately; guide them if they fail.
            """

            # Add system instruction as the first 'user' part or history context if supported, 
            # but for simple chat, we can prepend it to the history or strictly guide the first message.
            # Here we will just rely on the ongoing context, but for the very first message, we might need to inject it.
            
            # If history is empty, treating this as start.
            if not history:
                 formatted_history.append({"role": "user", "parts": [system_instruction]})
            else:
                 # Reconstruct history
                 for msg in history:
                    role = msg.get('role')
                    parts = msg.get('parts', [])
                    sanitized_parts = []
                    for part in parts:
                        if isinstance(part, dict) and 'text' in part:
                            sanitized_parts.append(part['text'])
                        elif isinstance(part, str):
                            sanitized_parts.append(part)
                        else:
                            sanitized_parts.append(str(part))
                    formatted_history.append({"role": role, "parts": sanitized_parts})

            # Gemini often requires history to start with 'user'
            if formatted_history and formatted_history[0]['role'] == 'model':
                formatted_history.pop(0)

            print(f"Debug - History: {formatted_history}")
            print(f"Debug - Message: {message}")

            if not message:
                return "Please say something!"

            if not self.model:
                 return "Error: AI model not initialized. Check API key."

            chat = self.model.start_chat(history=formatted_history)
            response = chat.send_message(message)
            return response.text
        except Exception as e:
            error_msg = f"Error in Gemini Chat: {str(e)}"
            print(error_msg)
            return "Sorry, I'm having trouble connecting right now."

    def generate_interview_feedback(self, chat_history, interview_type):
        prompt = f"""
        Act as an expert interviewer. Analyze this {interview_type} interview transcript:
        {json.dumps(chat_history)}
        
        Provide a structured evaluation in valid JSON:
        - score (0-100)
        - strengths (list of strings)
        - areas_for_improvement (list of strings)
        - overall_feedback (string)
        - recommended_resources (list of strings)
        
        Return ONLY valid JSON.
        """
        try:
            response = self.model.generate_content(prompt)
            text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text)
        except Exception as e:
            print(f"Error generating feedback: {e}")
            return {"score": 0, "overall_feedback": "Could not generate feedback.", "strengths": [], "areas_for_improvement": []}




    def analyze_resume(self, text, dream_role):
        prompt = f"""
        Act as an expert ATS and Career Coach. Analyze this resume for the role of '{dream_role}'.
        
        Resume Content:
        {text[:5000]}  # Limiting text to avoid token limits
        
        Provide a structured analysis in valid JSON format with these fields:
        - score (0-100 based on relevance to role)
        - summary (2 sentences on the candidate's fit)
        - strengths (list of 3 key strengths found)
        - weaknesses (list of 3 weaknesses or gaps)
        - missing_keywords (list of important keywords for {dream_role} missing from the resume)
        - formatting_score (0-100 based on clarity and structure)
        - suggestions (list of specific actionable improvements)
        
        Return ONLY valid JSON.
        """
        try:
            response = self.model.generate_content(prompt)
            text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text)
        except Exception as e:
            return {
                "score": 0,
                "summary": "Failed to analyze usage.",
                "error": str(e)
            }


    def get_job_recommendations(self, user_profile):
        prompt = f"""
        Act as a refined Recruitment AI. Based on this candidate profile:
        - Role: {user_profile.get('dream_role', 'Software Engineer')}
        - Skills: {user_profile.get('skills', 'General Tech')}
        - Experience Level: Entry/Junior (derived from context)
        
        Suggest 5 specific job roles or internships.
        For each, provide:
        - Job Title
        - Company (Real or typical companies for this role)
        - Type (Job or Internship)
        - Match Score (0-100%)
        - Missing Skills (Comma separated list)
        - Prep Checklist (3 brief bullet points)

        Return ONLY valid JSON in this format:
        [
            {{
                "title": "Software Engineer Intern",
                "company": "Google",
                "type": "Internship",
                "match_score": 85,
                "missing_skills": ["Docker", "Kubernetes"],
                "checklist": ["Practise LeetCode", "Build side project"]
            }}
        ]
        """
        try:
            response = self.model.generate_content(prompt)
            text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text)
        except Exception as e:
            print(f"Error recommending jobs: {e}")
            return []

    def evaluate_assessment(self, assessment_data):
        prompt = f"""
        Act as an expert technical interviewer. Evaluate this assessment:
        
        Aptitude Responses: {json.dumps(assessment_data.get('aptitude', []))}
        
        Coding Submission:
        Language: {assessment_data.get('coding', {}).get('language', 'Unknown')}
        
        Problem 1: Palindrome Check
        Code: {assessment_data.get('coding', {}).get('code1', 'N/A')}
        Test Cases to Verify:
        - Input: "Racecar", Expected: true
        - Input: "hello", Expected: false
        
        Problem 2: Find Maximum
        Code: {assessment_data.get('coding', {}).get('code2', 'N/A')}
        Test Cases to Verify:
        - Input: [1, 5, 3, 9, 2], Expected: 9
        - Input: [-5, -1, -10], Expected: -1
        
        CS Basics Responses: {json.dumps(assessment_data.get('cs_basics', []))}
        Communication Transcript: {assessment_data.get('communication_transcript', 'N/A')}
        
        Provide a detailed evaluation in valid JSON:
        - aptitude_score (0-100)
        - coding_score (0-100) - evaluate logic, efficiency, and syntax for both problems
        - cs_basics_score (0-100)
        - communication_score (0-100)
        - detailed_feedback: {{
            "aptitude": "feedback...",
            "coding": "feedback on both problems...",
            "cs": "feedback...",
            "communication": "feedback..."
        }}
        - overall_level: "Beginner", "Intermediate", or "Advanced"
        - recommended_focus: list of 3 topics
        
        Return ONLY valid JSON.
        """
        try:
            response = self.model.generate_content(prompt)
            print(f"Debug - Assessment Response: {response.text}")
            text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text)
        except Exception as e:
            print(f"Error evaluating assessment: {e}")
            return {
                "aptitude_score": 0, "coding_score": 0, "cs_basics_score": 0, "communication_score": 0,
                "detailed_feedback": {"error": str(e)}, "overall_level": "Beginner", "recommended_focus": []
            }

    def generate_career_advice(self, user_profile, assessment_results):
        prompt = f"""
        Act as an AI Career Advisor. Based on this profile:
        - Skills: {user_profile.get('skills')}
        - Interests: {user_profile.get('dream_role')}
        - Assessment Results: {json.dumps(assessment_results)}
        
        Provide career advice in valid JSON:
        - best_fit_roles: list of 3 roles with 'title', 'match_score', 'reason'
        - salary_expectations: string (e.g. "6-12 LPA")
        - upskilling_plan: list of 5 steps
        - company_match_score: object with company names as keys and scores as values (for {user_profile.get('target_companies')})
        
        Return ONLY valid JSON.
        """
        try:
            response = self.model.generate_content(prompt)
            text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text)
        except Exception as e:
            return {"error": str(e)}

    def generate_backup_plan(self, user_profile):
        prompt = f"""
        Act as a Career Strategy Expert. The user is struggling with their primary goal: {user_profile.get('dream_role')}.
        Profile: {user_profile.get('skills')}
        
        Generate a backup plan in valid JSON:
        - alternative_paths: list of 3 paths (e.g. "QA Engineer", "Technical Support")
        - short_term_options: list of 2 options (e.g. "Freelancing")
        - survival_plan_30_days: list of task strings
        - upskilling_plan_90_days: list of task strings
        
        Return ONLY valid JSON.
        """
        try:
            response = self.model.generate_content(prompt)
            text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text)
        except Exception as e:
            return {"error": str(e)}

    def analyze_code_solution(self, code, problem_description, language="python", test_cases=[]):
        prompt = f"""
        Act as a Code Judge and Compiler.
        Problem: {problem_description}
        Language: {language}
        
        Test Cases to Verify:
        {json.dumps(test_cases)}

        Code Submission:
        {code}
        
        Task:
        1. Analyze the code for syntax and logical correctness.
        2. Mentally simulate the code execution for EACH provided test case.
        3. Determine if it passes or fails.
        
        Return JSON object (no markdown):
        {{
            "status": "Passed" or "Failed" (Overall),
            "test_results": [
                {{ "input": "...", "expected": "...", "actual": "...", "status": "Passed" | "Failed" }}
            ],
            "complexity_analysis": "string (e.g. Time: O(n), Space: O(1))",
            "feedback": "string (hints, edge cases missed, style improvements)"
        }}
        """
        try:
            response = self.model.generate_content(prompt)
            text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text)
        except Exception as e:
             return {
                 "status": "Error", 
                 "test_results": [],
                 "complexity_analysis": "Unknown", 
                 "feedback": f"AI Service error: {str(e)}"
             }

    def analyze_aptitude_result(self, total_questions, score, topic_breakdown):
        prompt = f"""
        Act as a refined Tutor. A student just finished an aptitude test.
        Score: {score}/{total_questions}
        Topic Performance: {json.dumps(topic_breakdown)}
        
        Generate a summary in JSON:
        - message: "Encouraging summary..."
        - weak_topics: list of strings
        - strong_topics: list of strings
        - next_steps: "Recommended practice..."
        """
        try:
            response = self.model.generate_content(prompt)
            text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text)
        except Exception as e:
             return {"message": "Good job!", "weak_topics": [], "strong_topics": [], "next_steps": "Keep practicing."}

    def generate_gamified_challenge(self, user_level, weak_areas):
        prompt = f"""
        Generate a gamified daily challenge request.
        Level: {user_level}
        Weak Areas: {weak_areas}
        
        Return JSON:
        - challenge_title
        - xp_reward (10-100)
        - description
        - task_type: "Coding" or "Quiz"
        """
        try:
            response = self.model.generate_content(prompt)
            text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text)
        except Exception as e:
            return {"challenge_title": "Daily Practice", "xp_reward": 50, "description": "Practice your weak areas.", "task_type": "Quiz"}

ai_service = AIService()
