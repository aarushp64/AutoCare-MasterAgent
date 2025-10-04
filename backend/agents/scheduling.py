import json
import random
from datetime import datetime, timedelta
from typing import Dict, List
from pathlib import Path

DB_DIR = Path(__file__).resolve().parents[1] / "db"

def load_appointments() -> List[Dict]:
    """Load appointments from JSON file"""
    try:
        with open(DB_DIR / "appointments.json", "r") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

def save_appointments(appointments: List[Dict]):
    """Save appointments to JSON file"""
    with open(DB_DIR / "appointments.json", "w") as f:
        json.dump(appointments, f, indent=2)

# Mock service center slots
SERVICE_CENTERS = [
    {
        "center_id": "SC001",
        "name": "AutoCare Center Downtown",
        "address": "123 Main St, Downtown",
        "phone": "+91-11-12345678",
        "slots": []
    },
    {
        "center_id": "SC002", 
        "name": "AutoCare Center Mall",
        "address": "456 Mall Road, Shopping District",
        "phone": "+91-11-87654321",
        "slots": []
    }
]

def generate_available_slots() -> List[Dict]:
    """Generate available time slots for the next 7 days"""
    slots = []
    base_time = datetime.now()
    
    for center in SERVICE_CENTERS:
        for day in range(7):
            current_date = base_time + timedelta(days=day)
            # Generate 4 slots per day (9 AM, 12 PM, 3 PM, 6 PM)
            for hour in [9, 12, 15, 18]:
                slot_time = current_date.replace(hour=hour, minute=0, second=0, microsecond=0)
                slots.append({
                    "slot_id": f"SLOT-{len(slots)+1:03d}",
                    "center_id": center["center_id"],
                    "center_name": center["name"],
                    "slot_time": slot_time.isoformat(),
                    "available": True,
                    "duration_minutes": 60
                })
    
    return slots

def book_appointment(appt_request: Dict) -> Dict:
    """
    Scheduling Agent - Books service appointment
    """
    vehicle_id = appt_request.get("vehicle_id")
    preferred_time = appt_request.get("preferred_time")
    service_type = appt_request.get("service_type", "General Maintenance")
    
    appointments = load_appointments()
    available_slots = generate_available_slots()
    
    # Filter out already booked slots
    booked_slot_times = [apt["slot_time"] for apt in appointments if apt.get("status") == "confirmed"]
    available_slots = [slot for slot in available_slots if slot["slot_time"] not in booked_slot_times]
    
    if not available_slots:
        return {
            "status": "failed",
            "reason": "No available slots",
            "appointment_id": None
        }
    
    # Select first available slot (or preferred if available)
    selected_slot = None
    if preferred_time:
        preferred_slots = [slot for slot in available_slots if preferred_time in slot["slot_time"]]
        if preferred_slots:
            selected_slot = preferred_slots[0]
    
    if not selected_slot:
        selected_slot = available_slots[0]
    
    # Create appointment
    appointment = {
        "appointment_id": f"APT-{random.randint(1000, 9999)}",
        "vehicle_id": vehicle_id,
        "service_type": service_type,
        "slot_id": selected_slot["slot_id"],
        "center_id": selected_slot["center_id"],
        "center_name": selected_slot["center_name"],
        "slot_time": selected_slot["slot_time"],
        "duration_minutes": selected_slot["duration_minutes"],
        "status": "confirmed",
        "created_at": datetime.now().isoformat(),
        "estimated_cost": random.randint(2000, 8000)
    }
    
    appointments.append(appointment)
    save_appointments(appointments)
    
    return {
        "status": "success",
        "appointment": appointment
    }

def list_appointments() -> List[Dict]:
    """Get all appointments"""
    return load_appointments()

def get_appointment_by_id(appointment_id: str) -> Dict:
    """Get specific appointment by ID"""
    appointments = load_appointments()
    return next((apt for apt in appointments if apt["appointment_id"] == appointment_id), {})

def update_appointment_status(appointment_id: str, status: str) -> Dict:
    """Update appointment status"""
    appointments = load_appointments()
    for apt in appointments:
        if apt["appointment_id"] == appointment_id:
            apt["status"] = status
            apt["updated_at"] = datetime.now().isoformat()
            save_appointments(appointments)
            return {"status": "success", "appointment": apt}
    
    return {"status": "failed", "reason": "Appointment not found"}

def get_available_slots() -> List[Dict]:
    """Get all available time slots"""
    appointments = load_appointments()
    all_slots = generate_available_slots()
    booked_slot_times = [apt["slot_time"] for apt in appointments if apt.get("status") == "confirmed"]
    
    return [slot for slot in all_slots if slot["slot_time"] not in booked_slot_times]
