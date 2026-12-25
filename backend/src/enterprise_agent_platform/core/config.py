from functools import lru_cache

from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    app_name: str = "Enterprise Agent Platform API"
    environment: str = "local"
    api_v1_prefix: str = "/api/v1"
    database_url: SecretStr = Field(
        default=SecretStr("postgresql+psycopg://eap:eap-local-only@localhost:5432/eap")
    )
    database_pool_size: int = 5
    database_max_overflow: int = 5
    database_pool_timeout_seconds: int = 10
    database_pool_recycle_seconds: int = 1800
    sql_echo: bool = False
    session_cookie_name: str = "eap_session"
    csrf_cookie_name: str = "eap_csrf"
    session_ttl_hours: int = 8
    cookie_secure: bool = False
    cookie_samesite: str = "strict"


@lru_cache
def get_settings() -> Settings:
    return Settings()
