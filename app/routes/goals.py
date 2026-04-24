from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..dependencies import get_current_user
from .. import schemas, models
from ..services import goal_service

router = APIRouter()

@router.get("/", response_model=List[schemas.Goal])
def read_goals(
    skip: int = 0, 
    limit: int = 100, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    return goal_service.get_user_goals(db, user_id=current_user.id, skip=skip, limit=limit)

@router.post("/", response_model=schemas.Goal)
def create_goal(
    goal: schemas.GoalCreate, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    return goal_service.create_goal(db, goal=goal, user_id=current_user.id)

@router.get("/{goal_id}", response_model=schemas.Goal)
def read_goal(
    goal_id: int, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    db_goal = goal_service.get_goal(db, goal_id=goal_id, user_id=current_user.id)
    if db_goal is None:
        raise HTTPException(status_code=404, detail="Goal not found")
    return db_goal

@router.put("/{goal_id}", response_model=schemas.Goal)
def update_goal(
    goal_id: int, 
    goal: schemas.GoalUpdate, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    db_goal = goal_service.update_goal(db, goal_id=goal_id, goal_update=goal, user_id=current_user.id)
    if db_goal is None:
        raise HTTPException(status_code=404, detail="Goal not found")
    return db_goal

@router.delete("/{goal_id}")
def delete_goal(
    goal_id: int, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    db_goal = goal_service.delete_goal(db, goal_id=goal_id, user_id=current_user.id)
    if db_goal is None:
        raise HTTPException(status_code=404, detail="Goal not found")
    return {"detail": "Goal deleted"}
