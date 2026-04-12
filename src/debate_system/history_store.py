"""Persist completed debates for the Recent chats UI (SQLite under `.data/`)."""

from __future__ import annotations

import json
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from .env import project_root


def _data_dir() -> Path:
    d = project_root() / ".data"
    d.mkdir(parents=True, exist_ok=True)
    return d


def _db_path() -> Path:
    return _data_dir() / "debates.sqlite3"


def init_db() -> None:
    with sqlite3.connect(_db_path()) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS debates (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                created_at TEXT NOT NULL,
                topic TEXT NOT NULL,
                framework TEXT NOT NULL,
                provider TEXT NOT NULL,
                payload TEXT NOT NULL
            )
            """
        )
        conn.commit()


def save_debate(
    *,
    topic: str,
    framework: str,
    provider: str,
    payload: dict[str, Any],
) -> tuple[int, str]:
    init_db()
    created = datetime.now(timezone.utc).isoformat()
    with sqlite3.connect(_db_path()) as conn:
        cur = conn.execute(
            """
            INSERT INTO debates (created_at, topic, framework, provider, payload)
            VALUES (?, ?, ?, ?, ?)
            """,
            (created, topic, framework, provider, json.dumps(payload)),
        )
        conn.commit()
        rid = int(cur.lastrowid)
    return rid, created


def list_recent_debates(limit: int = 40) -> list[dict[str, Any]]:
    init_db()
    limit = max(1, min(limit, 200))
    with sqlite3.connect(_db_path()) as conn:
        conn.row_factory = sqlite3.Row
        rows = conn.execute(
            """
            SELECT id, created_at, topic, framework, provider
            FROM debates
            ORDER BY id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()
    return [dict(r) for r in rows]


def get_debate(debate_id: int) -> dict[str, Any] | None:
    init_db()
    with sqlite3.connect(_db_path()) as conn:
        row = conn.execute(
            """
            SELECT id, created_at, topic, framework, provider, payload
            FROM debates
            WHERE id = ?
            """,
            (debate_id,),
        ).fetchone()
    if row is None:
        return None
    rid, created_at, topic, framework, provider, payload_raw = row
    payload = json.loads(payload_raw)
    return {
        "record_id": rid,
        "saved_at": created_at,
        "saved_topic": topic,
        "saved_framework": framework,
        "saved_provider": provider,
        **payload,
    }
