"""
FastAPI Dependency Injection
=============================
Why Dependency Injection (DI)?

DI is one of the most powerful patterns in software engineering.
Instead of a function creating its own dependencies, they are "injected"
from outside. This means:

1. TESTABILITY: In tests, you inject a mock database instead of the real one.
   No need to set up PostgreSQL just to test business logic.

2. DECOUPLING: Your endpoint code doesn't know (or care) how the database
   session is created. It just knows it receives one that works.

3. LIFECYCLE MANAGEMENT: FastAPI's Depends() system handles creation and
   cleanup. The DB session is created before the endpoint runs and cleaned
   up after — even if the endpoint crashes.

4. COMPOSITION: Dependencies can depend on other dependencies. For example,
   get_current_user depends on get_db AND the JWT token. FastAPI resolves
   the entire dependency tree automatically.

This file will grow as we add authentication (get_current_user),
pagination, rate limiting, etc.

Interview Tip: DI is a key SOLID principle (Dependency Inversion Principle).
"High-level modules should not depend on low-level modules. Both should
depend on abstractions."
"""

from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db


# Re-export for convenience
# Endpoints import from here: `from app.api.deps import get_db`
# This creates a single import location, so if we ever change how
# sessions work, we only update this file.

# Additional dependencies will be added in later milestones:
# - get_current_user (Milestone 2)
# - get_current_active_user (Milestone 2)
# - pagination_params (Milestone 3)
# - rate_limiter (Milestone 3)
