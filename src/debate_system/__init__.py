"""Multi-agent debate package."""

from .llm import create_llm_client
from .orchestrator import DebateConfig, DebateOrchestrator

__all__ = ["DebateConfig", "DebateOrchestrator", "create_llm_client"]
