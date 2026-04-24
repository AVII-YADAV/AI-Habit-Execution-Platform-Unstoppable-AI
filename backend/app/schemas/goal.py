from pydantic import BaseModel
from uuid import UUID
from typing import List, Optional
from datetime import datetime

class GoalBase(BaseModel):
    title: str
    duration: int = 30

class GoalCreate(GoalBase):
    pass

class Goal(GoalBase):
    id: UUID
    user_id: UUID
    created_at: datetime

    class Config:
        from_attributes = True
