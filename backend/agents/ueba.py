import json
import random
from datetime import datetime
from typing import Dict, List
from pathlib import Path

DB_DIR = Path(__file__).resolve().parents[1] / "db"

def load_ueba_logs() -> List[Dict]:
    """Load UEBA logs from JSON file"""
    try:
        with open(DB_DIR / "ueba.json", "r") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

def save_ueba_logs(logs: List[Dict]):
    """Save UEBA logs to JSON file"""
    with open(DB_DIR / "ueba.json", "w") as f:
        json.dump(logs, f, indent=2)

# Define agent permissions (simplified)
ALLOWED_ACTIONS = {
    "DataAnalysisAgent": ["ReadTelematics", "DetectAnomalies"],
    "DiagnosisAgent": ["ReadTelematics", "PredictFailure"],
    "SchedulingAgent": ["BookSlot", "ReadAppointments", "UpdateAppointments"],
    "FeedbackAgent": ["ReadAppointments", "WriteFeedback", "ReadFeedback"],
    "CustomerEngagementAgent": ["ReadDiagnosis", "MakeCall", "SendSMS"],
    "ManufacturingInsightsAgent": ["ReadRCA", "ReadCAPA", "GenerateInsights"]
}

def check_agent_behavior(agent: str, action: str, details: Dict = None) -> Dict:
    """
    UEBA Security Module - Monitors agent behavior for anomalies
    """
    logs = load_ueba_logs()
    current_time = datetime.now().isoformat()
    
    # Check if action is allowed for this agent
    permitted_actions = ALLOWED_ACTIONS.get(agent, [])
    
    if action not in permitted_actions:
        # Unauthorized action detected
        alert = {
            "alert_id": f"UEBA-{random.randint(1000, 9999)}",
            "timestamp": current_time,
            "agent": agent,
            "action": action,
            "alert_type": "Unauthorized Action",
            "severity": "HIGH",
            "description": f"{agent} attempted unauthorized action: {action}",
            "details": details or {},
            "status": "ACTIVE",
            "recommended_action": "Block action and notify security team"
        }
        
        logs.append(alert)
        save_ueba_logs(logs)
        
        return {
            "alert": True,
            "alert_details": alert
        }
    
    # Log normal behavior
    normal_log = {
        "log_id": f"LOG-{random.randint(1000, 9999)}",
        "timestamp": current_time,
        "agent": agent,
        "action": action,
        "status": "NORMAL",
        "details": details or {}
    }
    
    logs.append(normal_log)
    save_ueba_logs(logs)
    
    return {
        "alert": False,
        "log": normal_log
    }

def get_ueba_alerts() -> List[Dict]:
    """Get all UEBA security alerts"""
    logs = load_ueba_logs()
    return [log for log in logs if log.get("alert_type")]

def get_ueba_logs() -> List[Dict]:
    """Get all UEBA logs"""
    return load_ueba_logs()

def get_agent_activity(agent: str = None) -> List[Dict]:
    """Get activity logs for specific agent or all agents"""
    logs = load_ueba_logs()
    if agent:
        return [log for log in logs if log.get("agent") == agent]
    return logs

def simulate_anomaly() -> Dict:
    """Simulate agent misbehavior for demo purposes"""
    agents = list(ALLOWED_ACTIONS.keys())
    random_agent = random.choice(agents)
    unauthorized_actions = ["AccessTelematics", "ModifyDiagnosis", "DeleteAppointments", "AccessCustomerData"]
    random_action = random.choice(unauthorized_actions)
    
    return check_agent_behavior(random_agent, random_action, {
        "simulation": True,
        "description": "Simulated security breach for demo"
    })

def get_security_stats() -> Dict:
    """Get UEBA security statistics"""
    logs = load_ueba_logs()
    alerts = [log for log in logs if log.get("alert_type")]
    
    agent_activity = {}
    for log in logs:
        agent = log.get("agent", "Unknown")
        agent_activity[agent] = agent_activity.get(agent, 0) + 1
    
    return {
        "total_logs": len(logs),
        "total_alerts": len(alerts),
        "active_alerts": len([alert for alert in alerts if alert.get("status") == "ACTIVE"]),
        "agent_activity": agent_activity,
        "recent_alerts": sorted(alerts, key=lambda x: x.get("timestamp", ""), reverse=True)[:5]
    }
