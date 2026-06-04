"""ChromaDB-backed local knowledge store for RAG context retrieval."""

from __future__ import annotations

import json
from dataclasses import dataclass
from datetime import datetime, timezone
from hashlib import sha1

from .env import project_root

COLLECTION_NAME = "debate_kb"


@dataclass(slots=True)
class RetrievedChunk:
    text: str
    source: str
    distance: float | None = None


def _require_chroma():
    try:
        import chromadb
    except ImportError as exc:
        raise RuntimeError(
            "ChromaDB is not installed. Run `python3 -m pip install -e .`."
        ) from exc
    return chromadb


def _client():
    chromadb = _require_chroma()
    db_path = project_root() / ".data" / "chroma"
    db_path.mkdir(parents=True, exist_ok=True)
    return chromadb.PersistentClient(path=str(db_path))


def _collection():
    client = _client()
    return client.get_or_create_collection(name=COLLECTION_NAME)


def _make_id(source: str, text: str) -> str:
    digest = sha1(f"{source}:{text}".encode("utf-8"), usedforsecurity=False).hexdigest()
    return digest[:24]


def add_document(*, source: str, text: str, topic: str = "") -> str:
    text = text.strip()
    if not text:
        raise ValueError("Document text cannot be empty.")
    coll = _collection()
    doc_id = _make_id(source, text)
    coll.upsert(
        ids=[doc_id],
        documents=[text],
        metadatas=[
            {
                "source": source,
                "topic": topic.strip(),
                "created_at": datetime.now(timezone.utc).isoformat(),
            }
        ],
    )
    return doc_id


def add_debate_result(*, topic: str, final_solution: str, turns: list[dict[str, str]]) -> str:
    summary_lines = [f"Topic: {topic.strip()}"]
    if turns:
        for turn in turns:
            agent = turn.get("agent", "").strip()
            content_raw = turn.get("content", "")
            
            # Handle content that can be dict, list, or string
            if isinstance(content_raw, (dict, list)):
                content = json.dumps(content_raw)
            else:
                content = str(content_raw)
            
            content = content.strip()
            if agent and content:
                summary_lines.append(f"{agent}: {content}")
    
    if final_solution.strip():
        summary_lines.append(f"Final solution: {final_solution.strip()}")
    text = "\n".join(summary_lines)
    return add_document(source="debate_history", text=text, topic=topic)


def retrieve_context(*, topic: str, k: int = 4) -> list[RetrievedChunk]:
    query = topic.strip()
    if not query:
        return []
    coll = _collection()
    result = coll.query(query_texts=[query], n_results=max(1, min(k, 12)))

    documents = result.get("documents", [[]])[0] if result else []
    metadatas = result.get("metadatas", [[]])[0] if result else []
    distances = result.get("distances", [[]])[0] if result else []

    chunks: list[RetrievedChunk] = []
    for idx, text in enumerate(documents):
        md = metadatas[idx] if idx < len(metadatas) and metadatas[idx] else {}
        dist = distances[idx] if idx < len(distances) else None
        chunks.append(
            RetrievedChunk(
                text=(text or "").strip(),
                source=str(md.get("source", "unknown")),
                distance=float(dist) if dist is not None else None,
            )
        )
    return chunks


def render_context(chunks: list[RetrievedChunk], *, max_chars: int = 3500) -> str:
    if not chunks:
        return ""
    parts: list[str] = []
    used = 0
    for i, chunk in enumerate(chunks, start=1):
        block = f"[Chunk {i} | source={chunk.source}]\n{chunk.text}\n"
        if used + len(block) > max_chars:
            break
        parts.append(block)
        used += len(block)
    return "\n".join(parts).strip()
