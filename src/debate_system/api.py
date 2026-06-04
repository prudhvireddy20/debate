"""FastAPI server for the React frontend."""

from __future__ import annotations

import asyncio
import json
from typing import AsyncGenerator, Literal

from pydantic import BaseModel, Field
from fastapi.responses import StreamingResponse

from .engine import DebateEngineError, RunDebateParams, run_debate
from .history_store import get_debate, list_recent_debates, save_debate
from .rag_store import add_debate_result, add_document


class DebateRequest(BaseModel):
    topic: str = Field(..., min_length=1, max_length=8000)
    framework: Literal["simple", "autogen"] = "simple"
    provider: str = "auto"
    model: str | None = None
    base_url: str | None = None
    temperature: float = Field(0.3, ge=0, le=2)
    max_tokens: int = Field(300, ge=32, le=8192)
    rag_context: str = Field(default="", max_length=24000)


class DebateQueryRequest(BaseModel):
    topic: str = Field(..., min_length=1, max_length=8000)
    agent_name: str = Field(..., min_length=1, max_length=120)
    user_question: str = Field(..., min_length=1, max_length=4000)
    transcript: list[dict[str, str]] = Field(default_factory=list)
    rag_context: str = Field(default="", max_length=24000)


class RagIngestRequest(BaseModel):
    topic: str = Field(default="", max_length=8000)
    source: str = Field(default="manual", min_length=1, max_length=200)
    text: str = Field(..., min_length=1, max_length=60000)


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
                    rag_context=body.rag_context,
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
            try:
                add_debate_result(
                    topic=body.topic.strip(),
                    final_solution=payload.get("final_solution", ""),
                    turns=payload.get("turns", []),
                )
            except RuntimeError:
                # Keep debate API successful even if RAG indexing fails.
                pass
        except OSError:
            # Still return debate; history is optional
            pass

        return payload

    @app.post("/api/debate/stream")
    async def stream_debate(body: DebateRequest):
        """
        Streams each agent's output as a Server-Sent Event.
        Returns a stream of JSON events as the debate progresses.
        
        Event types:
        - thinking: Agent is thinking (has "role" field)
        - result: Agent completed (has "role" and "data" fields)
        - done: Debate complete
        - error: Error occurred (has "message" field)
        """
        async def event_generator() -> AsyncGenerator[str, None]:
            try:
                # First event: starting
                yield f"data: {json.dumps({'type': 'starting', 'topic': body.topic})}\n\n"
                await asyncio.sleep(0)

                # Run the debate synchronously but emit events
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
                            rag_context=body.rag_context,
                        )
                    )
                except DebateEngineError as exc:
                    yield f"data: {json.dumps({'type': 'error', 'message': str(exc)})}\n\n"
                    return
                except Exception as exc:
                    yield f"data: {json.dumps({'type': 'error', 'message': 'Debate run failed. Check server logs.'})}\n\n"
                    return

                # Emit each turn as it "completes"
                payload = result.to_dict()
                for turn in payload.get("turns", []):
                    yield f"data: {json.dumps({'type': 'result', 'turn': turn})}\n\n"
                    await asyncio.sleep(0)

                # Try to save the debate
                try:
                    rid, saved_at = save_debate(
                        topic=body.topic.strip(),
                        framework=body.framework,
                        provider=body.provider,
                        payload=payload,
                    )
                    payload["record_id"] = rid
                    payload["saved_at"] = saved_at
                    try:
                        add_debate_result(
                            topic=body.topic.strip(),
                            final_solution=payload.get("final_solution", ""),
                            turns=payload.get("turns", []),
                        )
                    except RuntimeError:
                        pass
                except OSError:
                    pass

                # Final event: complete with full result
                yield f"data: {json.dumps({'type': 'done', 'result': payload})}\n\n"

            except Exception as exc:
                yield f"data: {json.dumps({'type': 'error', 'message': f'Stream error: {str(exc)}'})}\n\n"

        return StreamingResponse(
            event_generator(),
            media_type="text/event-stream",
            headers={
                "Cache-Control": "no-cache",
                "X-Accel-Buffering": "no",
                "Connection": "keep-alive",
            },
        )

    @app.post("/api/debate/query")
    def post_debate_query(body: DebateQueryRequest):
        from .models import DebateTurn
        from .orchestrator import DebateOrchestrator

        transcript_turns: list[DebateTurn] = []
        for item in body.transcript:
            raw_issues = item.get("issues", [])
            if isinstance(raw_issues, list):
                issues = [str(x) for x in raw_issues]
            elif isinstance(raw_issues, str) and raw_issues.strip():
                issues = [part.strip() for part in raw_issues.split(" | ") if part.strip()]
            else:
                issues = []
            transcript_turns.append(
                DebateTurn(
                    round_name=item.get("round", "main"),
                    agent=item.get("agent", ""),
                    content=item.get("content", ""),
                    improvement=item.get("improvement", ""),
                    issues=issues,
                )
            )
        orchestrator = DebateOrchestrator()
        answer = orchestrator.answer_user_query(
            topic=body.topic,
            agent_name=body.agent_name,
            user_question=body.user_question,
            transcript_so_far=transcript_turns,
            rag_context=body.rag_context,
        )
        return {"answer": answer}

    @app.post("/api/rag/ingest")
    def post_rag_ingest(body: RagIngestRequest):
        try:
            doc_id = add_document(
                source=body.source.strip(),
                text=body.text,
                topic=body.topic.strip(),
            )
        except RuntimeError as exc:
            raise HTTPException(status_code=500, detail=str(exc)) from exc
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        return {"status": "ok", "doc_id": doc_id}

    return app


app = create_app()
