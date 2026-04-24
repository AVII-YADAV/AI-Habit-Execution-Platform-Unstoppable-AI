from sqlalchemy.orm import Session
from .. import models, schemas
from ..utils import security

def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()

def create_user(db: Session, user_in: schemas.UserCreate):
    hashed_password = security.get_password_hash(user_in.password)
    db_user = models.User(
        email=user_in.email,
        password_hash=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    # Initialize streak for new user
    db_streak = models.Streak(user_id=db_user.id)
    db.add(db_streak)
    db.commit()
    
    return db_user

def authenticate(db: Session, email: str, password: str):
    user = get_user_by_email(db, email)
    if not user:
        return None
    if not security.verify_password(password, user.password_hash):
        return None
    return user
