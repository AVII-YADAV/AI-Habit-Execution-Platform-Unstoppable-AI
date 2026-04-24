from datetime import date, timedelta
from sqlalchemy.orm import Session
from .. import models

def get_analytics(db: Session, user_id: int):
    # Total tasks across all goals
    total_tasks = db.query(models.Task).join(models.Goal).filter(
        models.Goal.user_id == user_id
    ).count()

    # Completed tasks
    completed_tasks = db.query(models.Task).join(models.Goal).filter(
        models.Goal.user_id == user_id,
        models.Task.status.in_([models.TaskStatus.COMPLETED])
    ).count()

    completion_rate = round((completed_tasks / total_tasks * 100), 1) if total_tasks > 0 else 0.0

    # Last 7 days progress
    weekly_progress = []
    today = date.today()
    
    for i in range(6, -1, -1):
        target_date = today - timedelta(days=i)
        
        day_total = db.query(models.Task).join(models.Goal).filter(
            models.Goal.user_id == user_id,
            models.Task.date == target_date
        ).count()
        
        day_completed = db.query(models.Task).join(models.Goal).filter(
            models.Goal.user_id == user_id,
            models.Task.date == target_date,
            models.Task.status.in_([models.TaskStatus.COMPLETED])
        ).count()
        
        day_name = target_date.strftime("%a")
        
        weekly_progress.append({
            "day": day_name,
            "completed": day_completed,
            "total": day_total,
            "date": target_date.isoformat()
        })
        
    return {
        "completion_rate": completion_rate,
        "total_tasks": total_tasks,
        "completed_tasks": completed_tasks,
        "weekly_progress": weekly_progress
    }

def get_streak(db: Session, user_id: int):
    streak = db.query(models.Streak).filter(models.Streak.user_id == user_id).first()
    if not streak:
        return {"current_streak": 0, "longest_streak": 0}
    return {
        "current_streak": streak.current_streak,
        "longest_streak": streak.longest_streak
    }
