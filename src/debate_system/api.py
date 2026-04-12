"""FastAPI server for the React frontend."""

from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, Field

from .engine import DebateEngineError, RunDebateParams, run_debate
from .history_store import get_debate, list_recent_debates, save_debate


class DebateRequest(BaseModel):
    topic: str = Field(..., min_length=1, max_length=8000)
    framework: Literal["simple", "autogen"] = "simple"
    provider: str = "auto"
    model: str | None = None
    base_url: str | None = None
    temperature: float = Field(0.3, ge=0, le=2)
    max_tokens: int = Field(300, ge=32, le=8192)
    include_self_critique: bool = True


def create_app():
    from fastapi import FastAPI, HTTPException
    from fastapi.middleware.cors import CORSMiddleware

    app = FastAPI(title="Multi-Agent Debate API", version="0.1.0")

    app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            "http://localhost:5173",
            "http://127.0.0.1:5173",
            "http://localhost:3000",
            "http://127.0.0.1:3000",
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/api/health")
    def health():
        return {"status": "ok"}

    @app.get("/api/debates")
    def get_debates_list(limit: int = 30):
        try:
            return {"debates": list_recent_debates(limit=limit)}
        except OSError as exc:
            raise HTTPException(
                status_code=500, detail=f"Could not read history: {exc}"
            ) from exc

    @app.get("/api/debates/{debate_id}")
    def get_debate_by_id(debate_id: int):
        row = get_debate(debate_id)
        if row is None:
            raise HTTPException(status_code=404, detail="Debate not found")
        return row

    @app.post("/api/debate")
    def post_debate(body: DebateRequest):
        try:
            result = run_debate(
                RunDebateParams(
                    topic=body.topic.strip(),
                    framework=body.framework,
                    provider=body.provider,
                    model=body.model,
                    base_url=body.base_url,
                    temperature=body.temperature,
                    max_tokens=body.max_tokens,
                    include_self_critique=body.include_self_critique,
                )
            )
        except DebateEngineError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        except Exception as exc:
            raise HTTPException(
                status_code=500, detail="Debate run failed. Check server logs."
            ) from exc

        payload = result.to_dict()
        try:
            rid, saved_at = save_debate(
                topic=body.topic.strip(),
                framework=body.framework,
                provider=body.provider,
                payload=payload,
            )
            payload["record_id"] = rid
            payload["saved_at"] = saved_at
        except OSError:
            # Still return debate; history is optional
            pass

        return payload

    return app


app = create_app()
