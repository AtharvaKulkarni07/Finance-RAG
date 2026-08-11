"""
Alembic Environment Configuration (Async)
===========================================
This file configures how Alembic connects to the database and
generates migrations.

Key points:
1. ASYNC: We use run_async_migrations() because our app uses asyncpg.
   Standard Alembic uses synchronous connections, so we need this wrapper.

2. AUTOGENERATE: When you run `alembic revision --autogenerate`, Alembic
   compares your SQLAlchemy models against the actual database schema and
   generates the migration script automatically. Magic!

3. target_metadata: This tells Alembic about ALL your models. Every model
   file must be imported in models/__init__.py for autogenerate to detect it.
"""

import asyncio
from logging.config import fileConfig

from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import async_engine_from_config

from alembic import context

from app.core.config import settings
from app.db.base import Base

# Import all models here so Alembic can detect them
# (Will be populated as we create models in later milestones)
# from app.models.user import User
# from app.models.transaction import Transaction

# Alembic Config object
config = context.config

# Override sqlalchemy.url with our settings (so .env takes precedence)
config.set_main_option("sqlalchemy.url", settings.DATABASE_URL)

# Set up Python logging from alembic.ini
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# This is the metadata that Alembic uses to autogenerate migrations
target_metadata = Base.metadata


def run_migrations_offline() -> None:
    """
    Run migrations in 'offline' mode.

    Generates SQL scripts without connecting to the database.
    Useful for generating migration SQL to review before applying,
    or when you don't have direct database access.
    """
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def do_run_migrations(connection: Connection) -> None:
    """Run migrations with an existing connection."""
    context.configure(
        connection=connection,
        target_metadata=target_metadata,
    )

    with context.begin_transaction():
        context.run_migrations()


async def run_async_migrations() -> None:
    """
    Run migrations in 'online' mode with async engine.

    Creates an async engine, gets a sync connection from it
    (Alembic doesn't support async natively), and runs migrations.
    """
    connectable = async_engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)

    await connectable.dispose()


def run_migrations_online() -> None:
    """Entry point for online migrations."""
    asyncio.run(run_async_migrations())


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
