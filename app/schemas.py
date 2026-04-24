from pydantic import BaseModel, ConfigDict, EmailStr
from typing import Optional, List, Dict
from datetime import datetime, date
from .models import TaskStatus

# --- Task Schemas ---
class TaskBase(BaseModel):
    title: str
    status: Optional[TaskStatus] = TaskStatus.PENDING
    date: date

class TaskCreate(TaskBase):
    goal_id: int

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    status: Optional[TaskStatus] = None
    date: Optional[date] = None

class TaskStatusUpdate(BaseModel):
    status: TaskStatus

class Task(TaskBase):
    id: int
    goal_id: int

    model_config = ConfigDict(from_attributes=True)

class AIPlanSave(BaseModel):
    goal_id: int
    plan_data: Dict[str, List[str]]
    start_date: Optional[date] = None

# --- Goal Schemas ---
class GoalBase(BaseModel):
    title: str
    duration: Optional[int] = None

class GoalCreate(GoalBase):
    pass

class GoalUpdate(BaseModel):
    title: Optional[str] = None
    duration: Optional[int] = None

class Goal(GoalBase):
    id: int
    user_id: int
    created_at: datetime
    tasks: List[Task] = []

    model_config = ConfigDict(from_attributes=True)

# --- Streak Schemas ---
class Streak(BaseModel):
    user_id: int
    current_streak: int
    longest_streak: int
    last_streak_date: Optional[date] = None

    model_config = ConfigDict(from_attributes=True)

# --- User Schemas ---
class UserBase(BaseModel):
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    password: Optional[str] = None

class User(UserBase):
    id: int
    created_at: datetime
    streak: Optional[Streak] = None

    model_config = ConfigDict(from_attributes=True)
