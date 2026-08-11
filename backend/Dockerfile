# ═══════════════════════════════════════════════════════════════════════════════
# Backend Dockerfile
# ═══════════════════════════════════════════════════════════════════════════════
# Multi-stage build:
#   Stage 1 (builder): Install dependencies
#   Stage 2 (runtime): Copy only what's needed
#
# Why multi-stage?
# The builder stage has pip, compilers, and build tools (~800MB).
# The runtime stage only has Python + installed packages (~200MB).
# This reduces the final image size by ~75%, which means:
#   - Faster deployments (less to upload)
#   - Smaller attack surface (fewer tools for hackers)
#   - Lower storage costs in container registries
# ═══════════════════════════════════════════════════════════════════════════════

# ─── Stage 1: Builder ─────────────────────────────────────────────────────────
FROM python:3.12-slim AS builder

WORKDIR /app

# Install system dependencies needed for building Python packages
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements first (Docker layer caching optimization)
# If requirements.txt hasn't changed, Docker reuses the cached layer
# instead of reinstalling all packages. This saves MINUTES on rebuilds.
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

# ─── Stage 2: Runtime ─────────────────────────────────────────────────────────
FROM python:3.12-slim

WORKDIR /app

# Copy installed packages from builder
COPY --from=builder /install /usr/local

# Copy application code
COPY . .

# Create non-root user (security best practice)
# Running as root in a container is dangerous — if an attacker breaks out
# of the app, they have root access to the container (and potentially the host).
RUN adduser --disabled-password --gecos "" appuser && \
    mkdir -p data/uploads data/faiss_indices && \
    chown -R appuser:appuser /app
USER appuser

# Expose port
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD python -c "import httpx; httpx.get('http://localhost:8000/health')" || exit 1

# Run with uvicorn
# --host 0.0.0.0: Listen on all interfaces (required inside Docker)
# --workers 4: Multiple worker processes for production
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
