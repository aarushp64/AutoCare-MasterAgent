from fastapi.testclient import TestClient
import json

from backend.main import app

client = TestClient(app)

endpoints = ['/api/vehicles', '/api/anomalies', '/api/dashboard', '/api/appointments', '/api/ueba']

results = {}
for ep in endpoints:
    resp = client.get(ep)
    try:
        data = resp.json()
    except Exception:
        data = resp.text
    results[ep] = {'status_code': resp.status_code, 'data': data}

print(json.dumps(results, indent=2))
