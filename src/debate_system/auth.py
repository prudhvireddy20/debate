"""API Key authentication middleware and rate limiting."""

from __future__ import annotations

import os
from collections import defaultdict
from datetime import datetime, timedelta

from fastapi import HTTPException, Request
from starlette.middleware.base import BaseHTTPMiddleware


class ApiKeyMiddleware(BaseHTTPMiddleware):
    """
    Validates API keys on all routes except health checks.
    Implements basic rate limiting (debates per hour).
    """

    RATE_LIMIT = 10  # debates per hour
    _usage: dict[str, list[datetime]] = defaultdict(list)

    async def dispatch(self, request: Request, call_next):
        # Allow health checks without auth
        if request.url.path in ("/health", "/api/health", "/"):
            return await call_next(request)

        # Check for valid API key if auth is enabled
        api_keys_str = os.getenv("API_KEYS", "").strip()
        if api_keys_str:
            valid_keys = set(api_keys_str.split(","))
            auth_header = request.headers.get("Authorization", "").strip()

            if not auth_header.startswith("Bearer "):
                raise HTTPException(401, "Missing or invalid Authorization header")

            key = auth_header[7:].strip()

            if key not in valid_keys:
                raise HTTPException(401, "Invalid API key")

            # Rate limit check for debate endpoints
            if "/api/debate" in request.url.path:
                now = datetime.utcnow()
                hour_ago = now - timedelta(hours=1)
                
                # Prune old entries
                self._usage[key] = [t for t in self._usage[key] if t > hour_ago]

                if len(self._usage[key]) >= self.RATE_LIMIT:
                    raise HTTPException(
                        429,
                        f"Rate limit: {self.RATE_LIMIT} debates per hour",
                    )

                self._usage[key].append(now)

        return await call_next(request)


def get_api_key_from_env() -> str | None:
    """Get single API key from .env for local development."""
    return os.getenv("API_KEY")


def is_auth_enabled() -> bool:
    """Check if auth is enabled via .env."""
    return bool(os.getenv("API_KEYS")) or bool(os.getenv("API_KEY"))
