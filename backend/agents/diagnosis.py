import json
import random
from typing import Dict, Optional
from pathlib import Path

# Resolve DB directory relative to package root
DB_DIR = Path(__file__).resolve().parents[1] / "db"

def load_vehicles() -> list:
    """Load vehicles from JSON file"""
    try:
        with open(DB_DIR / "vehicles.json", "r") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

def predict_failure(vehicle_id: str) -> Optional[Dict]:
    """
    Diagnosis Agent - Predicts component failure based on vehicle data
    """
    vehicles = load_vehicles()
    vehicle = next((v for v in vehicles if v["id"] == vehicle_id), None)
    
    if not vehicle:
        return None
    
    # Simulate ML model prediction based on vehicle metrics
    predictions = []
    
    # Engine temperature analysis
    if vehicle.get("engine_temp", 0) > 120:
        predictions.append({
            "component": "Cooling System",
            "failure_risk": min(0.95, 0.6 + (vehicle["engine_temp"] - 120) * 0.01),
            "predicted_days_to_failure": max(1, 7 - (vehicle["engine_temp"] - 120) // 5),
            "confidence": 0.9,
            "explanation": "High engine temperature indicates cooling system stress"
        })
    
    # Battery analysis
    if vehicle.get("battery_level", 100) < 20:
        predictions.append({
            "component": "Battery",
            "failure_risk": min(0.9, 0.5 + (20 - vehicle["battery_level"]) * 0.02),
            "predicted_days_to_failure": max(1, vehicle["battery_level"] // 2),
            "confidence": 0.85,
            "explanation": "Low battery level indicates charging system or battery failure"
        })
    
    # Brake pad analysis
    if vehicle.get("brake_pad_wear", 0) > 80:
        predictions.append({
            "component": "Brake Pads",
            "failure_risk": min(0.95, 0.7 + (vehicle["brake_pad_wear"] - 80) * 0.01),
            "predicted_days_to_failure": max(1, 100 - vehicle["brake_pad_wear"]),
            "confidence": 0.8,
            "explanation": "Excessive brake pad wear requires immediate replacement"
        })
    
    # Oil pressure analysis
    if vehicle.get("oil_pressure", 60) < 30:
        predictions.append({
            "component": "Engine Oil System",
            "failure_risk": 0.95,
            "predicted_days_to_failure": 1,
            "confidence": 0.95,
            "explanation": "Critical oil pressure indicates potential engine damage"
        })
    
    # If no specific anomalies, check for general wear patterns
    if not predictions:
        mileage = vehicle.get("mileage", 0)
        if mileage > 40000:
            predictions.append({
                "component": "General Maintenance",
                "failure_risk": 0.3,
                "predicted_days_to_failure": 30,
                "confidence": 0.6,
                "explanation": "High mileage vehicle due for routine maintenance"
            })
    
    # Return the highest risk prediction
    if predictions:
        highest_risk = max(predictions, key=lambda x: x["failure_risk"])
        return {
            "vehicle_id": vehicle_id,
            "diagnosis_id": f"DIAG-{random.randint(1000, 9999)}",
            "predictions": predictions,
            "primary_concern": highest_risk,
            "overall_risk_score": highest_risk["failure_risk"],
            "recommended_action": "Schedule immediate service" if highest_risk["failure_risk"] > 0.7 else "Schedule routine maintenance"
        }
    
    return {
        "vehicle_id": vehicle_id,
        "diagnosis_id": f"DIAG-{random.randint(1000, 9999)}",
        "predictions": [],
        "primary_concern": None,
        "overall_risk_score": 0.1,
        "recommended_action": "Vehicle is healthy"
    }

def get_diagnosis_history() -> list:
    """Get historical diagnosis records"""
    try:
        with open("db/diagnosis.json", "r") as f:
            return json.load(f)
    except FileNotFoundError:
        return []
