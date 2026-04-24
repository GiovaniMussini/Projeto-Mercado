import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Supermercado API"
    SECRET_KEY: str = "sua_chave_secreta_super_segura_aqui_para_desenvolvimento" # Em produção usar env var
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7 # 7 dias

    # DB Config
    SQLALCHEMY_DATABASE_URI: str = "sqlite:///./mercado.db"

settings = Settings()
