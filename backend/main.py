from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import json

# Import agent modules (package-qualified to work when running from project root)
from backend.agents.data_analysis import detect_anomalies, get_anomaly_history
from backend.agents.diagnosis import predict_failure, get_diagnosis_history
from backend.agents.scheduling import book_appointment, list_appointments, get_available_slots, update_appointment_status
from backend.agents.feedback import save_feedback_entry, get_all_feedback, get_feedback_stats, generate_sample_feedback
from backend.agents.ueba import check_agent_behavior, get_ueba_alerts, get_ueba_logs, simulate_anomaly, get_security_stats

app = FastAPI(
    title="AutoCare MasterAgent API",
    description="Agentic AI platform for predictive vehicle maintenance and service orchestration",
    version="1.0.0"
)

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class AppointmentRequest(BaseModel):
    vehicle_id: str
    preferred_time: Optional[str] = None
    service_type: Optional[str] = "General Maintenance"

class FeedbackRequest(BaseModel):
    appointment_id: str
    vehicle_id: str
    rating: int
    comments: str
    service_quality: str
    timeliness: str
    staff_friendliness: str
    would_recommend: bool

class UebaAction(BaseModel):
    agent: str
    action: str
    details: Optional[Dict] = None

# Load initial data
def load_vehicles():
    try:
        with open("db/vehicles.json", "r") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

# API Endpoints

@app.get("/")
async def root():
    return {
        "message": "AutoCare MasterAgent API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/api/vehicles")
async def get_vehicles():
    """Get all vehicles and their health status"""
    vehicles = load_vehicles()
    return {"vehicles": vehicles, "count": len(vehicles)}

@app.get("/api/anomalies")
async def get_anomalies():
    """Get detected anomalies"""
    anomalies = detect_anomalies()
    return {"anomalies": anomalies, "count": len(anomalies)}

@app.get("/api/run-diagnosis/{vehicle_id}")
async def run_diagnosis(vehicle_id: str):
    """Trigger full diagnosis workflow for a vehicle"""
    vehicles = load_vehicles()
    vehicle = next((v for v in vehicles if v["id"] == vehicle_id), None)
    
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    
    # Step 1: Data Analysis
    anomalies = detect_anomalies([vehicle])
    
    # Step 2: Diagnosis
    diagnosis = predict_failure(vehicle_id)
    
    # Step 3: UEBA check for diagnosis action
    ueba_result = check_agent_behavior("DiagnosisAgent", "PredictFailure", {
        "vehicle_id": vehicle_id,
        "diagnosis_id": diagnosis.get("diagnosis_id") if diagnosis else None
    })
    
    return {
        "vehicle_id": vehicle_id,
        "anomalies": anomalies,
        "diagnosis": diagnosis,
        "ueba_check": ueba_result,
        "workflow_status": "completed"
    }

@app.get("/api/appointments")
async def get_appointments():
    """Get all appointments"""
    appointments = list_appointments()
    return {"appointments": appointments, "count": len(appointments)}

@app.post("/api/appointments")
async def create_appointment(appointment: AppointmentRequest):
    """Book a new appointment"""
    # UEBA check for scheduling action
    ueba_result = check_agent_behavior("SchedulingAgent", "BookSlot", {
        "vehicle_id": appointment.vehicle_id,
        "service_type": appointment.service_type
    })
    
    if ueba_result["alert"]:
        raise HTTPException(status_code=403, detail="Unauthorized action detected by UEBA")
    
    result = book_appointment(appointment.dict())
    return result

@app.get("/api/appointments/available-slots")
async def get_available_slots_endpoint():
    """Get available service slots"""
    # call the scheduling agent's get_available_slots implementation (imported as get_available_slots)
    slots = get_available_slots()
    return {"slots": slots, "count": len(slots)}

@app.put("/api/appointments/{appointment_id}/status")
async def update_appointment(appointment_id: str, status: str):
    """Update appointment status"""
    result = update_appointment_status(appointment_id, status)
    return result

@app.get("/api/feedback")
async def get_feedback():
    """Get all customer feedback"""
    feedback = get_all_feedback()
    stats = get_feedback_stats()
    return {"feedback": feedback, "stats": stats}

@app.post("/api/feedback")
async def submit_feedback(feedback: FeedbackRequest):
    """Submit customer feedback"""
    result = save_feedback_entry(feedback.dict())
    return result

@app.post("/api/feedback/generate-sample/{appointment_id}")
async def generate_sample_feedback_endpoint(appointment_id: str, vehicle_id: str):
    """Generate sample feedback for demo purposes"""
    result = generate_sample_feedback(appointment_id, vehicle_id)
    return result

@app.get("/api/ueba")
async def get_ueba_alerts_endpoint():
    """Get UEBA security alerts and logs"""
    alerts = get_ueba_alerts()
    logs = get_ueba_logs()
    stats = get_security_stats()
    return {
        "alerts": alerts,
        "logs": logs[-20:],  # Last 20 logs
        "stats": stats
    }

@app.post("/api/ueba/check")
async def check_ueba_action(action: UebaAction):
    """Check agent action against UEBA rules"""
    result = check_agent_behavior(action.agent, action.action, action.details)
    return result

@app.post("/api/ueba/simulate-anomaly")
async def simulate_ueba_anomaly():
    """Simulate agent misbehavior for demo purposes"""
    result = simulate_anomaly()
    return result

@app.get("/api/dashboard")
async def get_dashboard_data():
    """Get comprehensive dashboard data"""
    vehicles = load_vehicles()
    anomalies = detect_anomalies()
    appointments = list_appointments()
    feedback_stats = get_feedback_stats()
    ueba_stats = get_security_stats()
    
    return {
        "vehicles": {
            "total": len(vehicles),
            "healthy": len([v for v in vehicles if v.get("status") == "Healthy"]),
            "needs_attention": len([v for v in vehicles if v.get("status") == "Needs Attention"])
        },
        "anomalies": {
            "total": len(anomalies),
            "high_severity": len([a for a in anomalies if a.get("severity") == "high"]),
            "critical": len([a for a in anomalies if a.get("severity") == "critical"])
        },
        "appointments": {
            "total": len(appointments),
            "confirmed": len([a for a in appointments if a.get("status") == "confirmed"]),
            "completed": len([a for a in appointments if a.get("status") == "completed"])
        },
        "feedback": feedback_stats,
        "security": ueba_stats
    }

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "timestamp": "2024-01-01T00:00:00Z"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
