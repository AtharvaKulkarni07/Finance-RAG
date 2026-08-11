"""
SQLAlchemy Declarative Base & Mixins
=====================================
Why a custom base class?

1. COMMON COLUMNS: Every table needs id, created_at, updated_at. Instead of
   repeating these in every model, we define them once in a mixin. DRY principle.

2. UUID PRIMARY KEYS: We use UUIDs instead of auto-increment integers.
   Why?
   - Security: Sequential IDs are guessable (user/1, user/2, user/3).
     UUIDs are not. An attacker can't enumerate your users.
   - Distributed systems: Auto-increment requires a single source of truth.
     UUIDs can be generated anywhere without coordination.
   - Merging data: If you ever merge databases (e.g., after an acquisition),
     UUID collisions are virtually impossible.

   Trade-off: UUIDs are larger (16 bytes vs 4 bytes) and slightly slower
   for indexing. For our scale, this is negligible.

3. DECLARATIVE BASE: SQLAlchemy 2.0 style. The DeclarativeBase class
   provides type-safe column definitions and better IDE support.

Interview Tip: "Why UUIDs over auto-increment?" is a common system design
question. Know the trade-offs cold.
"""

import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    """
    Base class for all SQLAlchemy models.
    All models inherit from this to be registered with the ORM.
    """
    pass


class TimestampMixin:
    """
    Mixin that adds created_at and updated_at columns.

    Why a mixin instead of putting this in Base?
    Mixins are composable. If we later need an AuditMixin (created_by, updated_by),
    we can add it without modifying Base. This follows the Open/Closed Principle
    (open for extension, closed for modification).
    """

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )


class UUIDMixin:
    """
    Mixin that adds a UUID primary key.

    Uses PostgreSQL's native UUID type for efficient storage.
    The default is generated in Python (uuid4), not in the database,
    so we know the ID before the INSERT — useful for related records.
    """

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        index=True,
    )
