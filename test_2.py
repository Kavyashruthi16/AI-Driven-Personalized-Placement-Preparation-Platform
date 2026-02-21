import http.client
import json

try:
    conn = http.client.HTTPConnection("localhost", 5000)
    payload = json.dumps({"message": "HelloAI", "history": []})
    headers = {'Content-Type': 'application/json'}
    conn.request("POST", "/api/chat", payload, headers)
    res = conn.getresponse()
    print(f"Status: {res.status}")
    print(res.read().decode())
    conn.close()
except Exception as e:
    print(f"Error: {e}")
