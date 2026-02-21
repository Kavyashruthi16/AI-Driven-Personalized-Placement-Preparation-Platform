import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

api_key = os.getenv("GOOGLE_API_KEY")
if not api_key:
    with open('models.txt', 'w', encoding='utf-8') as f:
        f.write("No API key found")
else:
    genai.configure(api_key=api_key)
    try:
        with open('models.txt', 'w', encoding='utf-8') as f:
            f.write("Available models:\n")
            for m in list(genai.list_models()):
                if 'generateContent' in m.supported_generation_methods:
                    f.write(f"{m.name}\n")
    except Exception as e:
        with open('models.txt', 'w', encoding='utf-8') as f:
            f.write(f"Error: {e}")
