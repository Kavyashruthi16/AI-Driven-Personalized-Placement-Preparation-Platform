
from ai_service import ai_service
import json

test_profile = {
    'name': 'Test User',
    'dream_role': 'Software Engineer',
    'target_companies': 'Google, Amazon',
    'skills': 'Python, Java',
    'study_hours': 2
}

print("Testing generate_study_plan...")
try:
    plan = ai_service.generate_study_plan(test_profile)
    print("Plan generated successfully.")
    print(json.dumps(plan, indent=2))
except Exception as e:
    print(f"Error: {e}")
