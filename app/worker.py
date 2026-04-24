from celery import Celery
from .utils.config import settings

celery_app = Celery(
    "worker",
    broker=settings.CELERY_BROKER_URL,
    backend=settings.CELERY_RESULT_BACKEND
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
)

@celery_app.task(name="generate_ai_plan_task")
def generate_ai_plan_task(goal_title: str, duration: int, user_id: int, goal_id: int):
    """
    Background job to call OpenAI and save the parsed tasks.
    Since SQLAlchemy sessions aren't thread-safe across Celery boundaries seamlessly,
    we create a fresh session here.
    """
    from .database import SessionLocal
    from .services import ai_service, task_service
    from . import schemas
    
    db = SessionLocal()
    try:
        # 1. Generate Plan using AI
        plan_data = ai_service.generate_goal_plan(goal=goal_title, duration_days=duration)
        
        # 2. Save Tasks
        ai_plan_save = schemas.AIPlanSave(goal_id=goal_id, plan_data=plan_data)
        task_service.save_plan_tasks(db, plan=ai_plan_save, user_id=user_id)
        
        return {"status": "completed", "goal_id": goal_id}
    except Exception as e:
        return {"status": "failed", "error": str(e)}
    finally:
        db.close()
