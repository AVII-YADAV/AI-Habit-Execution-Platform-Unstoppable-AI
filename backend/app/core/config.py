from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    PROJECT_NAME: str = "Unstoppable AI"
    API_V1_STR: str = "/api/v1"
    SECRET_KEY: str = "SET_YOUR_SUPER_SECRET_KEY_HERE"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 8
    
    SQLALCHEMY_DATABASE_URL: str = "postgresql://postgres:postgres@db/unstoppable"
    
    GEMINI_API_KEY: Optional[str] = None
    
    class Config:
        env_file = ".env"

settings = Settings()
