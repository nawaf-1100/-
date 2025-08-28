from pydantic import BaseSettings
from typing import Optional
import os

class Settings(BaseSettings):
    # Database
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./ai_content_generator.db")
    
    # Security
    secret_key: str = os.getenv("SECRET_KEY", "your-secret-key-here-change-in-production")
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    
    # OpenAI
    openai_api_key: str = os.getenv("OPENAI_API_KEY", "")
    
    # Google Calendar
    google_calendar_credentials_file: str = os.getenv("GOOGLE_CREDENTIALS_FILE", "credentials.json")
    google_calendar_token_file: str = os.getenv("GOOGLE_TOKEN_FILE", "token.json")
    
    # Redis (for caching)
    redis_url: str = os.getenv("REDIS_URL", "redis://localhost:6379")
    
    # Application settings
    app_name: str = "AI Content Generator"
    debug: bool = os.getenv("DEBUG", "False").lower() == "true"
    
    class Config:
        env_file = ".env"

settings = Settings()