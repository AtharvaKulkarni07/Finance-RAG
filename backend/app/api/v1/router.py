"""
API V1 Router Aggregator
==========================
This module aggregates all v1 endpoint routers into a single router.

Why a router aggregator?
- Single point to include/exclude feature modules
- Clean prefix management (/transactions, /auth, etc.)
- Easy to add API versioning (/api/v2 can have different routes)

All endpoint routers are included here with their prefix and tags.
Tags control grouping in the auto-generated Swagger/OpenAPI docs.
"""

from fastapi import APIRouter

api_v1_router = APIRouter()

# ─── Endpoint routers will be included here as we build them ───────────────
# Example (added in Milestone 2):
# from app.api.v1.endpoints import auth
# api_v1_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])


# Temporary placeholder endpoint to verify routing works
@api_v1_router.get("/ping", tags=["Health"])
async def ping():
    """Simple ping to verify the v1 API is reachable."""
    return {"message": "pong", "api_version": "v1"}
