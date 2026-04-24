from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.api import deps
from app.schemas.goal import GoalCreate, Goal
from app.models.models import Goal as GoalModel, Task as TaskModel
from app.core.db import get_db
from app.services.ai_service import ai_service
from datetime import datetime, timedelta
import uuid

router = APIRouter()

@router.post("/", response_model=Goal)
async def create_goal(
    *,
    db: Session = Depends(get_db),
    goal_in: GoalCreate,
    # current_user = Depends(deps.get_current_user) # Placeholder for auth
):
    # For now, use a dummy user_id since auth isn't fully implemented
    dummy_user_id = uuid.uuid4() 
    
    # 1. Create Goal
    db_goal = GoalModel(
        title=goal_in.title,
        duration=str(goal_in.duration),
        user_id=dummy_user_id
    )
    db.add(db_goal)
    db.commit()
    db.refresh(db_goal)
    
    # 2. Generate AI Roadmap
    roadmap = await ai_service.generate_roadmap(goal_in.title, goal_in.duration)
    
    # 3. Create Tasks from Roadmap
    for day_key, tasks in roadmap.items():
        # day_key expected as "day1", "day2"
        try:
            day_num = int(day_key.replace("day", ""))
            task_date = datetime.utcnow() + timedelta(days=day_num - 1)
            
            for task_title in tasks:
                db_task = TaskModel(
                    goal_id=db_goal.id,
                    title=task_title,
                    status="pending",
                    date=task_date
                )
                db.add(db_task)
        except Exception:
            continue
            
    db.commit()
    return db_goal

@router.get("/", response_model=list[Goal])
def read_goals(
    db: Session = Depends(get_db),
    # current_user = Depends(deps.get_current_user)
):
    return db.query(GoalModel).all()
