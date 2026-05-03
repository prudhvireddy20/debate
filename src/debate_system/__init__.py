"""Multi-agent debate package."""

from .llm import create_llm_client
from .orchestrator import DebateConfig, DebateOrchestrator
from .rag_store import add_document, render_context, retrieve_context

__all__ = [
    "DebateConfig",
    "DebateOrchestrator",
    "add_document",
    "create_llm_client",
    "render_context",
    "retrieve_context",
]
