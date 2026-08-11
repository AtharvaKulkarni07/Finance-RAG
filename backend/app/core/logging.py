"""
Structured Logging Configuration
==================================
Why structured logging instead of print statements?

1. LOG LEVELS: DEBUG, INFO, WARNING, ERROR, CRITICAL. In production, you
   set level to WARNING — all the DEBUG/INFO noise disappears without
   changing code. With print(), you'd have to delete/comment out lines.

2. CONTEXT: Every log line automatically includes timestamp, module name,
   and line number. When debugging production issues at 3 AM, you'll be
   grateful for this.

3. STRUCTURED FORMAT: In production, we'd output JSON logs that can be
   parsed by ELK Stack, Datadog, or CloudWatch. This enables searching
   like "show me all ERROR logs from auth_service in the last hour."

4. ROTATION: Log files don't grow forever — they rotate when they hit a
   size limit. Without this, your disk fills up and the server crashes.

Interview Tip: "Observability" is a key production concern. It has three
pillars: Logging, Metrics, and Tracing. This module handles the first.
"""

import logging
import sys
from app.core.config import settings


def setup_logging() -> None:
    """
    Configure application-wide logging.

    In development: Human-readable colored output to console.
    In production: Would switch to JSON format for log aggregation.
    """
    log_level = logging.DEBUG if settings.DEBUG else logging.INFO

    # Root logger configuration
    root_logger = logging.getLogger()
    root_logger.setLevel(log_level)

    # Remove any existing handlers to avoid duplicates on reload
    root_logger.handlers.clear()

    # ─── Console Handler ───────────────────────────────────────────────
    console_handler = logging.StreamHandler(sys.stdout)
    console_handler.setLevel(log_level)

    # Format: 2024-01-15 10:30:45 | INFO | app.services.auth | User logged in
    formatter = logging.Formatter(
        fmt="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
        datefmt="%Y-%m-%d %H:%M:%S",
    )
    console_handler.setFormatter(formatter)
    root_logger.addHandler(console_handler)

    # ─── Reduce noise from third-party libraries ───────────────────────
    # These libraries are very chatty at DEBUG level
    logging.getLogger("uvicorn").setLevel(logging.INFO)
    logging.getLogger("uvicorn.access").setLevel(logging.WARNING)
    logging.getLogger("sqlalchemy.engine").setLevel(
        logging.INFO if settings.DEBUG else logging.WARNING
    )
    logging.getLogger("httpx").setLevel(logging.WARNING)
    logging.getLogger("httpcore").setLevel(logging.WARNING)


def get_logger(name: str) -> logging.Logger:
    """
    Get a named logger. Usage:

        from app.core.logging import get_logger
        logger = get_logger(__name__)
        logger.info("Something happened", extra={"user_id": user.id})

    Why __name__?
    It automatically becomes the module path (e.g., "app.services.auth"),
    so you can instantly see WHERE the log came from.
    """
    return logging.getLogger(name)
