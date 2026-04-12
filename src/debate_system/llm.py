from __future__ import annotations

from dataclasses import dataclass
from typing import Protocol

from .providers import get_preset, normalize_provider, resolve_api_key


class LLMClient(Protocol):
    def generate(self, prompt: str) -> str:
        """Generate a response from the given prompt."""


@dataclass(slots=True)
class ChatCompletionsConfig:
    model: str
    api_key: str
    base_url: str | None = None
    temperature: float = 0.3
    max_tokens: int = 300


class OpenAICompatibleClient:
    """Chat completions against Groq, Mistral, OpenRouter, or Gemini (OpenAI-compatible APIs)."""

    def __init__(self, config: ChatCompletionsConfig) -> None:
        from openai import OpenAI

        kwargs: dict = {"api_key": config.api_key}
        if config.base_url:
            kwargs["base_url"] = config.base_url
        self._client = OpenAI(**kwargs)
        self._config = config

    def generate(self, prompt: str) -> str:
        response = self._client.chat.completions.create(
            model=self._config.model,
            messages=[{"role": "user", "content": prompt}],
            temperature=self._config.temperature,
            max_tokens=self._config.max_tokens,
        )
        choice = response.choices[0].message
        return (choice.content or "").strip()


def create_llm_client(
    provider: str,
    model: str | None,
    base_url: str | None = None,
    temperature: float = 0.3,
    max_tokens: int = 300,
) -> LLMClient | None:
    p = normalize_provider(provider)
    if p == "auto":
        from .providers import resolve_auto_provider

        p = resolve_auto_provider()
    if p in {"none", "deterministic", "local"}:
        return None

    preset = get_preset(p)
    resolved_key = resolve_api_key(preset.env_var_names)
    if not resolved_key:
        env_hint = " or ".join(preset.env_var_names)
        raise ValueError(
            f"Missing API key for provider {p!r}. Set {env_hint} in `.env` (see `.env.example`)."
        )

    use_model = model or preset.default_model
    use_base = base_url if base_url is not None else preset.base_url

    return OpenAICompatibleClient(
        ChatCompletionsConfig(
            model=use_model,
            api_key=resolved_key,
            base_url=use_base,
            temperature=temperature,
            max_tokens=max_tokens,
        )
    )


def resolve_model_and_base_url(
    provider: str,
    model: str | None,
    base_url: str | None,
) -> tuple[str, str | None, str]:
    """Return (model, base_url, api_key) for AutoGen."""
    p = normalize_provider(provider)
    if p == "auto":
        from .providers import resolve_auto_provider

        p = resolve_auto_provider()
    if p in {"none", "deterministic", "local"}:
        raise ValueError("AutoGen requires a cloud provider (groq, mistral, openrouter, gemini).")

    preset = get_preset(p)
    resolved_key = resolve_api_key(preset.env_var_names)
    if not resolved_key:
        env_hint = " or ".join(preset.env_var_names)
        raise ValueError(
            f"Missing API key for provider {p!r}. Set {env_hint} in `.env`."
        )
    use_model = model or preset.default_model
    if base_url is not None:
        use_base: str | None = base_url
    elif p == "gemini" and use_model.startswith("gemini-"):
        use_base = None
    else:
        use_base = preset.base_url
    return use_model, use_base, resolved_key
