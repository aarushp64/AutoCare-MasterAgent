import json
import datetime
from typing import List, Dict
from pathlib import Path

# Resolve DB dir path
DB_DIR = Path(__file__).resolve().parents[1] / "db"

def load_vehicles() -> List[Dict]:
    """Load vehicles from JSON file"""
    try:
        with open(DB_DIR / "vehicles.json", "r") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

def save_anomalies(anomalies: List[Dict]):
    """Save anomalies to JSON file"""
    with open(DB_DIR / "anomalies.json", "w") as f:
        json.dump(anomalies, f, indent=2)

def detect_anomalies(vehicles: List[Dict] = None) -> List[Dict]:
    """
    Data Analysis Agent - Detects anomalies in vehicle telematics
    """
    if vehicles is None:
        vehicles = load_vehicles()
    
    anomalies = []
    current_time = datetime.datetime.now().isoformat()
    
    for vehicle in vehicles:
        # Engine temperature anomaly
        if vehicle.get("engine_temp", 0) > 120:
            anomalies.append({
                "vehicle_id": vehicle["id"],
                "anomaly_type": "engine_overheating",
                "metric": "engine_temp",
                "value": vehicle["engine_temp"],
                "threshold": 120,
                "severity": "high",
                "timestamp": current_time,
                "description": f"Engine temperature {vehicle['engine_temp']}°C exceeds safe threshold"
            })
        
        # Battery level anomaly
        if vehicle.get("battery_level", 100) < 20:
            anomalies.append({
                "vehicle_id": vehicle["id"],
                "anomaly_type": "low_battery",
                "metric": "battery_level",
                "value": vehicle["battery_level"],
                "threshold": 20,
                "severity": "medium",
                "timestamp": current_time,
                "description": f"Battery level {vehicle['battery_level']}% is critically low"
            })
        
        # Brake pad wear anomaly
        if vehicle.get("brake_pad_wear", 0) > 80:
            anomalies.append({
                "vehicle_id": vehicle["id"],
                "anomaly_type": "brake_wear",
                "metric": "brake_pad_wear",
                "value": vehicle["brake_pad_wear"],
                "threshold": 80,
                "severity": "high",
                "timestamp": current_time,
                "description": f"Brake pad wear {vehicle['brake_pad_wear']}% requires immediate attention"
            })
        
        # Oil pressure anomaly
        if vehicle.get("oil_pressure", 60) < 30:
            anomalies.append({
                "vehicle_id": vehicle["id"],
                "anomaly_type": "low_oil_pressure",
                "metric": "oil_pressure",
                "value": vehicle["oil_pressure"],
                "threshold": 30,
                "severity": "critical",
                "timestamp": current_time,
                "description": f"Oil pressure {vehicle['oil_pressure']} psi is dangerously low"
            })
    
    # Save anomalies to file
    save_anomalies(anomalies)
    return anomalies

def get_anomaly_history() -> List[Dict]:
    """Get historical anomalies"""
    try:
        with open("db/anomalies.json", "r") as f:
            return json.load(f)
    except FileNotFoundError:
        return []
