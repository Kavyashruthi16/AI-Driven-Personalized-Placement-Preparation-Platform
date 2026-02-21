import http.client
import json

conn = http.client.HTTPConnection("localhost", 5000)
payload = json.dumps({"message": "Hello", "history": []})
headers = {'Content-Type': 'application/json'}

try:
    conn.request("POST", "/api/chat", payload, headers)
    res = conn.getresponse()
    print(f"Status: {res.status}")
    print(res.read().decode())
except Exception as e:
    print(f"Error: {e}")
