"""
Central Exception Handling
===========================
Why centralized exception handlers?

1. CONSISTENCY: Every error returns the same JSON shape. Frontend developers
   can write ONE error handler instead of parsing different formats.

2. SECURITY: Unhandled exceptions could leak stack traces, file paths, or
   SQL queries to the client. Our handlers catch everything and return
   safe, generic messages.

3. LOGGING: Every exception is logged with full context. The client gets
   a clean error message, but the server logs have the full traceback.

4. HTTP STATUS CODES: Proper status codes matter. A 422 (validation error)
   tells the client "fix your input." A 500 tells them "it's our fault."
   A 401 tells them "re-authenticate."

Interview Tip: This implements the "Error Handling" aspect of API design.
Good APIs are as informative in failure as they are in success.
"""

import logging
from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from pydantic import ValidationError

logger = logging.getLogger(__name__)


# ─── Custom Exception Classes ──────────────────────────────────────────────────
# Why custom exceptions?
# Built-in exceptions (ValueError, KeyError) don't carry HTTP status codes.
# Custom exceptions let services raise domain-specific errors that the handler
# knows how to convert to proper HTTP responses.

class AppException(Exception):
    """Base exception for all application errors."""

    def __init__(
        self,
        message: str = "An unexpected error occurred",
        status_code: int = status.HTTP_500_INTERNAL_SERVER_ERROR,
        detail: str | None = None,
    ):
        self.message = message
        self.status_code = status_code
        self.detail = detail
        super().__init__(self.message)


class NotFoundException(AppException):
    """Resource not found (404)."""

    def __init__(self, resource: str = "Resource", identifier: str = ""):
        detail = f"{resource} not found"
        if identifier:
            detail = f"{resource} with id '{identifier}' not found"
        super().__init__(
            message=detail,
            status_code=status.HTTP_404_NOT_FOUND,
            detail=detail,
        )


class UnauthorizedException(AppException):
    """Authentication required or failed (401)."""

    def __init__(self, message: str = "Authentication required"):
        super().__init__(
            message=message,
            status_code=status.HTTP_401_UNAUTHORIZED,
        )


class ForbiddenException(AppException):
    """Access denied (403)."""

    def __init__(self, message: str = "Access denied"):
        super().__init__(
            message=message,
            status_code=status.HTTP_403_FORBIDDEN,
        )


class ConflictException(AppException):
    """Resource already exists (409)."""

    def __init__(self, message: str = "Resource already exists"):
        super().__init__(
            message=message,
            status_code=status.HTTP_409_CONFLICT,
        )


class BadRequestException(AppException):
    """Invalid request (400)."""

    def __init__(self, message: str = "Bad request"):
        super().__init__(
            message=message,
            status_code=status.HTTP_400_BAD_REQUEST,
        )


class RateLimitException(AppException):
    """Too many requests (429)."""

    def __init__(self, message: str = "Rate limit exceeded. Please try again later."):
        super().__init__(
            message=message,
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
        )


# ─── Exception Handlers ────────────────────────────────────────────────────────

def register_exception_handlers(app: FastAPI) -> None:
    """Register all exception handlers with the FastAPI app."""

    @app.exception_handler(AppException)
    async def app_exception_handler(request: Request, exc: AppException):
        """Handle all custom application exceptions."""
        logger.warning(
            f"AppException: {exc.message} | Path: {request.url.path} | "
            f"Status: {exc.status_code}"
        )
        return JSONResponse(
            status_code=exc.status_code,
            content={
                "success": False,
                "message": exc.message,
                "detail": exc.detail,
            },
        )

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(
        request: Request, exc: RequestValidationError
    ):
        """
        Handle Pydantic validation errors.

        FastAPI auto-validates request bodies against Pydantic schemas.
        When validation fails, we format the errors nicely instead of
        dumping raw Pydantic output.
        """
        errors = []
        for error in exc.errors():
            field = " → ".join(str(loc) for loc in error["loc"])
            errors.append({
                "field": field,
                "message": error["msg"],
                "type": error["type"],
            })

        logger.warning(
            f"Validation error: {request.url.path} | Errors: {errors}"
        )
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            content={
                "success": False,
                "message": "Validation error",
                "errors": errors,
            },
        )

    @app.exception_handler(Exception)
    async def generic_exception_handler(request: Request, exc: Exception):
        """
        Catch-all for unhandled exceptions.

        CRITICAL: Never expose internal error details to the client.
        Log everything server-side, return a generic message to the client.
        """
        logger.exception(
            f"Unhandled exception: {request.url.path} | {type(exc).__name__}: {exc}"
        )
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={
                "success": False,
                "message": "An internal server error occurred",
                "detail": None,
            },
        )
