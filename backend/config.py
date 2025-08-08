from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    database_url: str = "mysql+pymysql://auth_user:12345678@localhost:3306/auth_demo?charset=utf8mb4"
    jwt_secret: str = "change_this_secret_in_prod"
    jwt_algorithm: str = "HS256"
    jwt_expires_minutes: int = 60
    bcrypt_rounds: int = 12
    cors_origins_raw: str = "*"

    model_config = SettingsConfigDict(
        env_file=".env",  # 这里告诉它去读 .env
        env_file_encoding="utf-8",
        extra="ignore"
    )

    @property
    def cors_origins(self) -> List[str]:
        raw = self.cors_origins_raw.strip()
        return ["*"] if raw in ("", "*") else [o.strip() for o in raw.split(",") if o.strip()]

settings = Settings()
