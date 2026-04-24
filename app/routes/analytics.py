from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies import get_current_user
from ..services import analytics_service
from .. import models

router = APIRouter()

@router.get("/")
def get_analytics(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """
    Get full analytics including completion rate and weekly progress.
    """
    return analytics_service.get_analytics(db, user_id=current_user.id)

@router.get("/streak")
def get_streak(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """
    Get the current and longest streak for the user.
    """
    return analytics_service.get_streak(db, user_id=current_user.id)
