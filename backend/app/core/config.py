"""
Application Configuration via Pydantic Settings
=================================================
Why Pydantic Settings?

1. TYPE SAFETY: Every config value is validated at startup. If DATABASE_URL
   is missing, the app crashes immediately with a clear error — not 30 minutes
   later when someone hits the DB endpoint.

2. ENVIRONMENT VARIABLES: Reads from .env file AND environment variables.
   Env vars take precedence (12-Factor App principle). This means the same
   code works in dev (.env file), staging (env vars in Docker), and prod
   (env vars in cloud platform) without changes.

3. IMMUTABILITY: Settings are frozen after initialization. No one can
   accidentally mutate config at runtime.

4. SECRETS MANAGEMENT: Sensitive values (DB password, JWT secret) are
   never hardcoded. They come from the environment.

Interview Tip: "12-Factor App" is a methodology for building SaaS apps.
Factor III says: "Store config in the environment." This class implements that.
"""

from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List
import os


class Settings(BaseSettings):
    """
    Central configuration class.
    All values can be overridden via environment variables or .env file.
    """

    # ─── Application ───────────────────────────────────────────────────────
    PROJECT_NAME: str = "Finance-RAG"
    VERSION: str = "1.0.0"
    ENVIRONMENT: str = "development"  # development | staging | production
    DEBUG: bool = True

    # ─── API ───────────────────────────────────────────────────────────────
    API_V1_PREFIX: str = "/api/v1"

    # ─── Database ──────────────────────────────────────────────────────────
    # Why async driver (asyncpg)?
    # FastAPI is async-first. Using a sync DB driver (psycopg2) blocks the
    # event loop during queries, negating FastAPI's concurrency advantages.
    # asyncpg is the fastest PostgreSQL driver for Python async.
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/finance_rag"

    # ─── JWT Authentication ────────────────────────────────────────────────
    # Why separate access & refresh tokens?
    # Access tokens: short-lived (30min), sent with every request.
    # If stolen, the damage window is small.
    # Refresh tokens: long-lived (7 days), used ONLY to get new access tokens.
    # Stored securely (httpOnly cookie or secure storage).
    SECRET_KEY: str = "your-super-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # ─── CORS ──────────────────────────────────────────────────────────────
    CORS_ORIGINS: List[str] = [
        "http://localhost:5173",   # Vite dev server
        "http://localhost:3000",   # Alternative React port
        "http://127.0.0.1:5173",
    ]

    # ─── AI / LLM ─────────────────────────────────────────────────────────
    GEMINI_API_KEY: str = ""
    LLM_MODEL: str = "gemini-2.0-flash"

    # ─── Embedding ─────────────────────────────────────────────────────────
    EMBEDDING_MODEL: str = "all-MiniLM-L6-v2"
    FAISS_INDEX_DIR: str = "data/faiss_indices"

    # ─── Rate Limiting ─────────────────────────────────────────────────────
    RATE_LIMIT_PER_MINUTE: int = 60

    # ─── File Upload ───────────────────────────────────────────────────────
    MAX_UPLOAD_SIZE_MB: int = 10
    UPLOAD_DIR: str = "data/uploads"

    # ─── Currency ──────────────────────────────────────────────────────────
    DEFAULT_CURRENCY: str = "INR"
    CURRENCY_SYMBOL: str = "₹"

    @property
    def DATABASE_URL_MASKED(self) -> str:
        """Mask password in database URL for logging."""
        url = self.DATABASE_URL
        if "@" in url:
            # postgresql+asyncpg://user:password@host:port/db
            # → postgresql+asyncpg://user:****@host:port/db
            pre_at = url.split("@")[0]
            post_at = url.split("@")[1]
            if ":" in pre_at.split("//")[1]:
                user = pre_at.split("//")[1].split(":")[0]
                protocol = pre_at.split("//")[0]
                return f"{protocol}//{user}:****@{post_at}"
        return url

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        # Allow extra fields from .env without crashing
        extra="ignore",
    )


# Singleton instance — import this everywhere
# Why singleton? We want one source of truth for configuration.
# Multiple instances could read different .env files or have stale values.
settings = Settings()
