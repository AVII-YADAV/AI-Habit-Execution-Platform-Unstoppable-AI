from sqlalchemy.orm import Session
from datetime import date, timedelta
from .. import models

def calculate_streak(db: Session, user_id: int, target_date: date = None):
    """
    Evaluates the user's streak based on tasks completed on the target_date.
    Should be called whenever a task's status is updated.
    """
    if target_date is None:
        target_date = date.today()
        
    streak = db.query(models.Streak).filter(models.Streak.user_id == user_id).first()
    if not streak:
        return None
        
    # Check if they missed a day prior to target_date
    if streak.last_streak_date and streak.last_streak_date < target_date - timedelta(days=1):
        streak.current_streak = 0
        db.commit()
        db.refresh(streak)

    # Get all tasks for the user on the target date
    tasks_for_date = db.query(models.Task).join(models.Goal).filter(
        models.Goal.user_id == user_id,
        models.Task.date == target_date
    ).all()
    
    if not tasks_for_date:
        return streak
        
    all_completed = all(t.status == models.TaskStatus.COMPLETED for t in tasks_for_date)
    
    if all_completed:
        # If all tasks are completed, increment the streak
        if streak.last_streak_date == target_date:
            pass # Already incremented for this date
        elif streak.last_streak_date == target_date - timedelta(days=1) or streak.current_streak == 0:
            streak.current_streak += 1
            streak.last_streak_date = target_date
        else:
            # First time or recovering from a gap
            streak.current_streak = 1
            streak.last_streak_date = target_date
            
        if streak.current_streak > streak.longest_streak:
            streak.longest_streak = streak.current_streak
            
    else:
        # If not all tasks are completed, they might have unchecked a task
        if streak.last_streak_date == target_date:
            streak.current_streak = max(0, streak.current_streak - 1)
            # Rollback the last streak date to yesterday
            if streak.current_streak == 0:
                streak.last_streak_date = None
            else:
                streak.last_streak_date = target_date - timedelta(days=1)
                
    db.commit()
    db.refresh(streak)
    return streak

def check_and_reset_missed_streak(db: Session, user_id: int):
    """
    Checks if the user missed yesterday and resets the streak if so.
    Useful to call when fetching the user's profile/dashboard.
    """
    today = date.today()
    streak = db.query(models.Streak).filter(models.Streak.user_id == user_id).first()
    
    if streak and streak.last_streak_date and streak.last_streak_date < today - timedelta(days=1):
        # They missed yesterday or earlier
        streak.current_streak = 0
        db.commit()
        db.refresh(streak)
        
    return streak
