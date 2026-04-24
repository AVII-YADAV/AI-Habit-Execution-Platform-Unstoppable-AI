from fastapi import Depends, HTTPException, status
from app.core.db import get_db
from sqlalchemy.orm import Session

# This will be replaced with actual JWT logic
def get_current_user(db: Session = Depends(get_db)):
    # Mock user for development
    return {"id": "dummy-id", "email": "user@example.com"}
