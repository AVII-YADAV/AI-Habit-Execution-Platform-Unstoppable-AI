from sqlalchemy.orm import Session
from .. import models, schemas
from . import streak_service
from datetime import date, timedelta
import re

def get_task(db: Session, task_id: int, user_id: int):
    return db.query(models.Task).join(models.Goal).filter(
        models.Task.id == task_id,
        models.Goal.user_id == user_id
    ).first()

def get_goal_tasks(db: Session, goal_id: int, user_id: int):
    return db.query(models.Task).join(models.Goal).filter(
        models.Goal.id == goal_id,
        models.Goal.user_id == user_id
    ).all()

def get_todays_tasks(db: Session, user_id: int):
    today = date.today()
    return db.query(models.Task).join(models.Goal).filter(
        models.Goal.user_id == user_id,
        models.Task.date == today
    ).all()

def create_task(db: Session, task_in: schemas.TaskCreate, user_id: int):
    # Verify goal ownership
    goal = db.query(models.Goal).filter(
        models.Goal.id == task_in.goal_id,
        models.Goal.user_id == user_id
    ).first()
    if not goal:
        return None
    
    db_task = models.Task(**task_in.model_dump())
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

def save_ai_plan(db: Session, plan_save: schemas.AIPlanSave, user_id: int):
    goal = db.query(models.Goal).filter(
        models.Goal.id == plan_save.goal_id,
        models.Goal.user_id == user_id
    ).first()
    if not goal:
        return None
    
    start_date = plan_save.start_date or date.today()
    
    created_tasks = []
    # Parse days like "day1", "day2"
    for day_key, tasks in plan_save.plan_data.items():
        # Extract the day number using regex
        match = re.search(r'\d+', day_key)
        if match:
            day_num = int(match.group())
            # "day1" -> start_date, "day2" -> start_date + 1 day
            task_date = start_date + timedelta(days=day_num - 1)
        else:
            task_date = start_date
            
        for task_title in tasks:
            db_task = models.Task(
                goal_id=goal.id,
                title=task_title,
                status=models.TaskStatus.PENDING,
                date=task_date
            )
            db.add(db_task)
            created_tasks.append(db_task)
            
    db.commit()
    # No need to refresh each one, just return the count or a success dict
    return {"message": f"Successfully created {len(created_tasks)} tasks", "count": len(created_tasks)}

def update_task_status(db: Session, task_id: int, status_update: schemas.TaskStatusUpdate, user_id: int):
    db_task = get_task(db, task_id, user_id)
    if not db_task:
        return None
    
    db_task.status = status_update.status
    db.commit()
    db.refresh(db_task)
    
    # Evaluate streak
    streak_service.calculate_streak(db, user_id, db_task.date)
    
    return db_task

def update_task(db: Session, task_id: int, task_update: schemas.TaskUpdate, user_id: int):
    db_task = get_task(db, task_id, user_id)
    if not db_task:
        return None
    
    update_data = task_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_task, key, value)
    
    db.commit()
    db.refresh(db_task)
    
    if "status" in update_data:
        streak_service.calculate_streak(db, user_id, db_task.date)
        
    return db_task

def delete_task(db: Session, task_id: int, user_id: int):
    db_task = get_task(db, task_id, user_id)
    if not db_task:
        return None
    db.delete(db_task)
    db.commit()
    return db_task
