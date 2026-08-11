"""
Async Database Session Factory
================================
Why async sessions?

FastAPI runs on an async event loop (uvicorn + asyncio). If we use synchronous
database calls (psycopg2), every DB query BLOCKS the entire event loop. That means
while one request waits for a DB response, ALL other requests are stuck.

With async sessions (asyncpg), DB queries are non-blocking. While one request
waits for the DB, the event loop processes other requests. This is how Node.js
achieves high concurrency — and we get the same benefit here.

Key concepts:
- ENGINE: The connection pool. Maintains a pool of connections to PostgreSQL.
  We don't create a new connection per request (expensive). Instead, we borrow
  from the pool and return it when done.

- SESSION: A unit of work. Groups multiple DB operations into a single
  transaction. If anything fails, the entire transaction rolls back.

- DEPENDENCY INJECTION: The get_db() generator is used as a FastAPI dependency.
  FastAPI calls it for each request, ensuring each request gets its own session
  that is properly closed after the request completes — even if an exception occurs.

Interview Tip: "Connection pooling" is a common topic. Know why it matters
(TCP handshake + auth per connection is expensive) and how pool sizing works
(too few = requests queue, too many = database overwhelmed).
"""

from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)
from app.core.config import settings

# ─── Async Engine ──────────────────────────────────────────────────────────────
# pool_size: Max persistent connections in the pool
# max_overflow: Extra connections allowed when pool is exhausted
# pool_pre_ping: Test connections before using them (handles stale connections)
# echo: Log SQL queries (only in debug mode)
engine = create_async_engine(
    settings.DATABASE_URL,
    pool_size=20,
    max_overflow=10,
    pool_pre_ping=True,
    echo=settings.DEBUG,
)

# ─── Session Factory ──────────────────────────────────────────────────────────
# expire_on_commit=False: After committing, objects remain usable without
# re-querying. Important for async — we often need to return the committed
# object in the API response.
AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
)


async def get_db() -> AsyncSession:
    """
    Dependency that provides a database session per request.

    Usage in endpoints:
        @router.get("/users")
        async def get_users(db: AsyncSession = Depends(get_db)):
            ...

    Why a generator (yield) instead of return?
    The yield pattern ensures cleanup happens AFTER the response is sent.
    Even if the endpoint raises an exception, the finally block closes
    the session and returns the connection to the pool.

    Without this, connection leaks would eventually exhaust the pool
    and the entire application would hang.
    """
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()
