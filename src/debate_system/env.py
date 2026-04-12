"""Load variables from a project-root `.env` file (never commit real keys)."""

from __future__ import annotations

from pathlib import Path


def project_root() -> Path:
    # src/debate_system/env.py -> parents[2] == repo root
    return Path(__file__).resolve().parents[2]


def load_dotenv_files() -> None:
    try:
        from dotenv import load_dotenv
    except ImportError:
        return
    root = project_root()
    load_dotenv(root / ".env")
    load_dotenv(root / ".env.local")
