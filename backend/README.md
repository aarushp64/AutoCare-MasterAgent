# AutoCare MasterAgent - Backend API

## Quick Start

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the FastAPI server:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

3. Access the API docs at: http://localhost:8000/docs

## API Endpoints

- `GET /api/vehicles` - Get all vehicles and their health status
- `GET /api/anomalies` - Get detected anomalies
- `GET /api/run-diagnosis/{vehicle_id}` - Trigger diagnosis for specific vehicle
- `GET /api/appointments` - Get all appointments
- `POST /api/appointments` - Book new appointment
- `GET /api/feedback` - Get customer feedback
- `POST /api/feedback` - Submit feedback
- `GET /api/ueba` - Get UEBA security alerts
- `POST /api/trigger-anomaly` - Simulate agent misbehavior for demo

## Demo Flow

1. Start the server
2. Visit http://localhost:8000/docs
3. Call `/api/run-diagnosis/V001` to trigger full workflow
4. Check `/api/ueba` for security alerts
5. View appointments and feedback via respective endpoints
