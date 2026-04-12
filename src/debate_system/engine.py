"""Shared entry point to run a debate (CLI, HTTP API, etc.)."""

from __future__ import annotations

from dataclasses import dataclass

from .env import load_dotenv_files
from .llm import create_llm_client, resolve_model_and_base_url
from .models import DebateResult
from .orchestrator import DebateConfig, DebateOrchestrator
from .providers import normalize_provider, resolve_auto_provider


@dataclass(slots=True)
class RunDebateParams:
    topic: str
    framework: str = "simple"
    provider: str = "auto"
    model: str | None = None
    base_url: str | None = None
    temperature: float = 0.3
    max_tokens: int = 300
    include_self_critique: bool = True


class DebateEngineError(Exception):
    """User-facing error (missing key, invalid provider, missing autogen)."""


def run_debate(params: RunDebateParams) -> DebateResult:
    load_dotenv_files()

    config = DebateConfig(include_self_critique=params.include_self_critique)
    prov = normalize_provider(params.provider)
    if prov == "auto":
        prov = resolve_auto_provider()

    if params.framework == "autogen":
        if prov in {"none", "deterministic", "local"}:
            raise DebateEngineError(
                "AutoGen requires a cloud provider and a key in `.env`."
            )
        try:
            from .autogen_runner import run_debate_autogen
        except ImportError as exc:
            raise DebateEngineError(
                'AutoGen is not installed. Run: pip install -e ".[autogen]"'
            ) from exc
        try:
            model, base_url, api_key = resolve_model_and_base_url(
                params.provider,
                params.model,
                params.base_url,
            )
        except ValueError as exc:
            raise DebateEngineError(str(exc)) from exc
        return run_debate_autogen(
            params.topic,
            config=config,
            model=model,
            api_key=api_key,
            base_url=base_url,
            temperature=params.temperature,
            max_tokens=params.max_tokens,
        )

    try:
        llm_client = create_llm_client(
            provider=params.provider,
            model=params.model,
            base_url=params.base_url,
            temperature=params.temperature,
            max_tokens=params.max_tokens,
        )
    except ValueError as exc:
        raise DebateEngineError(str(exc)) from exc

    orchestrator = DebateOrchestrator(config=config, llm_client=llm_client)
    return orchestrator.run(topic=params.topic)
