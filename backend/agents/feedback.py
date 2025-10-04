import json
import random
from datetime import datetime
from typing import Dict, List
from pathlib import Path

DB_DIR = Path(__file__).resolve().parents[1] / "db"

def load_feedback() -> List[Dict]:
    """Load feedback from JSON file"""
    try:
        with open(DB_DIR / "feedback.json", "r") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

def save_feedback(feedback_list: List[Dict]):
    """Save feedback to JSON file"""
    with open(DB_DIR / "feedback.json", "w") as f:
        json.dump(feedback_list, f, indent=2)

def save_feedback_entry(feedback_entry: Dict) -> Dict:
    """
    Feedback Agent - Saves customer feedback after service
    """
    feedback_list = load_feedback()
    
    # Add metadata
    feedback_entry["feedback_id"] = f"FB-{random.randint(1000, 9999)}"
    feedback_entry["created_at"] = datetime.now().isoformat()
    
    feedback_list.append(feedback_entry)
    save_feedback(feedback_list)
    
    return {
        "status": "success",
        "feedback_id": feedback_entry["feedback_id"],
        "message": "Feedback saved successfully"
    }

def get_feedback_by_appointment(appointment_id: str) -> Dict:
    """Get feedback for specific appointment"""
    feedback_list = load_feedback()
    return next((fb for fb in feedback_list if fb.get("appointment_id") == appointment_id), {})

def get_all_feedback() -> List[Dict]:
    """Get all feedback entries"""
    return load_feedback()

def get_feedback_stats() -> Dict:
    """Get feedback statistics"""
    feedback_list = load_feedback()
    
    if not feedback_list:
        return {
            "total_feedback": 0,
            "average_rating": 0,
            "rating_distribution": {},
            "recent_feedback": []
        }
    
    ratings = [fb.get("rating", 0) for fb in feedback_list if fb.get("rating")]
    average_rating = sum(ratings) / len(ratings) if ratings else 0
    
    # Rating distribution
    rating_dist = {}
    for rating in ratings:
        rating_dist[rating] = rating_dist.get(rating, 0) + 1
    
    # Recent feedback (last 5)
    recent_feedback = sorted(feedback_list, key=lambda x: x.get("created_at", ""), reverse=True)[:5]
    
    return {
        "total_feedback": len(feedback_list),
        "average_rating": round(average_rating, 2),
        "rating_distribution": rating_dist,
        "recent_feedback": recent_feedback
    }

def generate_sample_feedback(appointment_id: str, vehicle_id: str) -> Dict:
    """Generate sample feedback for demo purposes"""
    sample_comments = [
        "Excellent service, very professional staff",
        "Quick and efficient, car runs smoothly now",
        "Good service but took longer than expected",
        "Outstanding work, highly recommend",
        "Service was okay, could be better",
        "Amazing experience, will definitely come back",
        "Average service, nothing special",
        "Poor communication, but work was good"
    ]
    
    sample_feedback = {
        "appointment_id": appointment_id,
        "vehicle_id": vehicle_id,
        "rating": random.randint(3, 5),
        "comments": random.choice(sample_comments),
        "service_quality": random.choice(["Excellent", "Good", "Average", "Poor"]),
        "timeliness": random.choice(["On Time", "Slightly Delayed", "Very Delayed"]),
        "staff_friendliness": random.choice(["Very Friendly", "Friendly", "Neutral", "Unfriendly"]),
        "would_recommend": random.choice([True, True, True, False])  # 75% recommend
    }
    
    return save_feedback_entry(sample_feedback)
