from sqlalchemy.orm import Session
from .. import models, schemas

def get_goal(db: Session, goal_id: int, user_id: int):
    return db.query(models.Goal).filter(
        models.Goal.id == goal_id, 
        models.Goal.user_id == user_id
    ).first()

def get_user_goals(db: Session, user_id: int, skip: int = 0, limit: int = 100):
    return db.query(models.Goal).filter(
        models.Goal.user_id == user_id
    ).offset(skip).limit(limit).all()

def create_goal(db: Session, goal: schemas.GoalCreate, user_id: int):
    db_goal = models.Goal(**goal.model_dump(), user_id=user_id)
    db.add(db_goal)
    db.commit()
    db.refresh(db_goal)
    return db_goal

def update_goal(db: Session, goal_id: int, goal_update: schemas.GoalUpdate, user_id: int):
    db_goal = get_goal(db, goal_id, user_id)
    if not db_goal:
        return None
    
    update_data = goal_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_goal, key, value)
    
    db.commit()
    db.refresh(db_goal)
    return db_goal

def delete_goal(db: Session, goal_id: int, user_id: int):
    db_goal = get_goal(db, goal_id, user_id)
    if not db_goal:
        return None
    db.delete(db_goal)
    db.commit()
    return db_goal
