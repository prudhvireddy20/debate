"""Provider presets for Groq, Mistral, OpenRouter, and Gemini (keys from `.env` only)."""

from __future__ import annotations

import os
from dataclasses import dataclass

# Gemini OpenAI-compatible endpoint (Google AI Studio / Gemini API)
GEMINI_OPENAI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai/"

# Order used when --provider auto picks the first configured key.
CLOUD_PROVIDER_ORDER: tuple[str, ...] = ("groq", "mistral", "openrouter", "gemini")


@dataclass(frozen=True, slots=True)
class ProviderPreset:
    default_model: str
    base_url: str | None
    env_var_names: tuple[str, ...]


PRESETS: dict[str, ProviderPreset] = {
    "none": ProviderPreset("n/a", None, ()),
    "groq": ProviderPreset(
        "llama-3.3-70b-versatile",
        "https://api.groq.com/openai/v1",
        ("GROQ_API_KEY",),
    ),
    "mistral": ProviderPreset(
        "mistral-small-latest",
        "https://api.mistral.ai/v1",
        ("MISTRAL_API_KEY",),
    ),
    "openrouter": ProviderPreset(
        "google/gemma-2-9b-it:free",
        "https://openrouter.ai/api/v1",
        ("OPENROUTER_API_KEY",),
    ),
    "gemini": ProviderPreset(
        "gemini-2.0-flash",
        GEMINI_OPENAI_BASE_URL,
        ("GEMINI_API_KEY",),
    ),
}


def normalize_provider(name: str) -> str:
    key = name.strip().lower()
    aliases = {"google": "gemini", "google-ai-studio": "gemini", "ai-studio": "gemini"}
    if key == "auto":
        return "auto"
    return aliases.get(key, key)


def resolve_api_key(env_var_names: tuple[str, ...]) -> str | None:
    for var in env_var_names:
        val = os.getenv(var)
        if val:
            return val
    return None


def resolve_auto_provider() -> str:
    for p in CLOUD_PROVIDER_ORDER:
        preset = PRESETS[p]
        if resolve_api_key(preset.env_var_names):
            return p
    return "none"


def get_preset(provider: str) -> ProviderPreset:
    p = normalize_provider(provider)
    if p in {"auto"}:
        raise ValueError("resolve 'auto' before calling get_preset")
    if p not in PRESETS:
        raise ValueError(
            f"Unknown provider {provider!r}. Choose from: auto, none, "
            + ", ".join(CLOUD_PROVIDER_ORDER)
        )
    return PRESETS[p]


def list_cloud_providers() -> str:
    return ", ".join(CLOUD_PROVIDER_ORDER)
