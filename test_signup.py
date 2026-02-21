
import requests
import json

url = 'http://localhost:5000/api/signup'
data = {
    'email': 'testuser@example.com',
    'password': 'password123',
    'name': 'Test User'
}

try:
    response = requests.post(url, json=data)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Request failed: {e}")
