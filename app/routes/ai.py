from fastapi import APIRouter, Depends, Body, HTTPException, Request
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies import get_current_user
from ..services import goal_service
from .. import models, schemas
from pydantic import BaseModel

from ..main import limiter
from ..worker import generate_ai_plan_task

router = APIRouter()

class GenerateAndSaveRequest(BaseModel):
    goal: str
    duration: int

@router.post("/generate-and-save-plan")
@limiter.limit("10/minute")
def generate_and_save_plan(
    request: Request,
    payload: GenerateAndSaveRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """
    Atomic endpoint: Creates goal, dispatches background AI task.
    """
    try:
        # 1. Create Goal synchronously
        goal_data = schemas.GoalCreate(title=payload.goal, duration=payload.duration)
        new_goal = goal_service.create_goal(db, goal=goal_data, user_id=current_user.id)
        
        # 2. Dispatch Celery Background Task
        task = generate_ai_plan_task.delay(
            goal_title=payload.goal, 
            duration=payload.duration, 
            user_id=current_user.id, 
            goal_id=new_goal.id
        )
        
        return {
            "status": "processing", 
            "goal_id": new_goal.id,
            "job_id": task.id
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/task-status/{job_id}")
def get_task_status(job_id: str):
    """
    Poll endpoint for the frontend to check if AI plan is ready.
    """
    from celery.result import AsyncResult
    task_result = AsyncResult(job_id)
    return {
        "job_id": job_id,
        "status": task_result.status,
        "result": task_result.result if task_result.ready() else None
    }
