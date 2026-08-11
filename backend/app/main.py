"""
FastAPI Application Entry Point
================================
This is the root of our application. Key design decisions:

1. LIFESPAN CONTEXT MANAGER: Instead of deprecated @app.on_event("startup"),
   we use the modern lifespan pattern. This gives us proper async setup/teardown
   and is the recommended approach since FastAPI 0.109+.

2. CORS MIDDLEWARE: Configured to allow our frontend origin. In production,
   this MUST be restricted to only your frontend domain.

3. ROUTER MOUNTING: All v1 endpoints are mounted under /api/v1 prefix.
   This versioning strategy lets us introduce /api/v2 later without breaking
   existing clients — critical for any SaaS product.

4. HEALTH CHECK: Every production service needs a health endpoint.
   Load balancers, Docker, and Kubernetes use this to determine if the
   service is alive and ready to accept traffic.
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.logging import setup_logging
from app.core.exceptions import register_exception_handlers
from app.api.v1.router import api_v1_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan manager.

    Why lifespan over on_event?
    - on_event is deprecated in FastAPI 0.109+
    - lifespan gives us a single context manager for both startup and shutdown
    - We can share state (like DB pools) via app.state
    - Proper cleanup is guaranteed even on crashes
    """
    # --- Startup ---
    setup_logging()
    import logging
    logger = logging.getLogger(__name__)
    logger.info("🚀 Finance-RAG API starting up...")
    logger.info(f"📋 Environment: {settings.ENVIRONMENT}")
    logger.info(f"🔗 Database: {settings.DATABASE_URL_MASKED}")

    yield  # Application runs here

    # --- Shutdown ---
    logger.info("👋 Finance-RAG API shutting down...")


app = FastAPI(
    title=settings.PROJECT_NAME,
    description="AI-Powered Personal Finance Tracker with RAG",
    version=settings.VERSION,
    docs_url="/api/docs" if settings.ENVIRONMENT != "production" else None,
    redoc_url="/api/redoc" if settings.ENVIRONMENT != "production" else None,
    lifespan=lifespan,
)

# ─── CORS Middleware ───────────────────────────────────────────────────────────
# Why CORS?
# Browsers enforce Same-Origin Policy. Since our React frontend (localhost:5173)
# and FastAPI backend (localhost:8000) run on different ports, the browser blocks
# cross-origin requests unless the server explicitly allows them.
#
# In production, ORIGINS should be restricted to your actual frontend domain.
# Never use ["*"] in production — it opens your API to any website.
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Exception Handlers ───────────────────────────────────────────────────────
register_exception_handlers(app)

# ─── API Routers ──────────────────────────────────────────────────────────────
app.include_router(api_v1_router, prefix="/api/v1")


# ─── Health Check ─────────────────────────────────────────────────────────────
@app.get("/health", tags=["Health"])
async def health_check():
    """
    Health check endpoint.

    Why is this important?
    - Docker HEALTHCHECK uses this to restart unhealthy containers
    - Load balancers use this to route traffic only to healthy instances
    - Monitoring systems (Datadog, Prometheus) poll this to track uptime

    A more advanced version would also check DB connectivity, Redis, etc.
    """
    return {
        "status": "healthy",
        "version": settings.VERSION,
        "environment": settings.ENVIRONMENT,
    }
