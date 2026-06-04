"""Context window management and token counting."""

from __future__ import annotations

import json
from typing import Any


def estimate_tokens(text: str) -> int:
    """
    Rough estimate of token count (1 token ≈ 4 characters).
    For accurate counts, use provider-specific tokenizers.
    """
    return len(text) // 4


def summarize_if_long(content: str | dict[str, Any], max_tokens: int = 800) -> str:
    """
    Summarizes content if it exceeds max_tokens.
    
    Args:
        content: Text or dict to potentially summarize
        max_tokens: Maximum token count before summarizing
    
    Returns:
        Original content if under limit, else a summarized version
    """
    if isinstance(content, dict):
        content_str = json.dumps(content)
    else:
        content_str = content

    token_count = estimate_tokens(content_str)

    if token_count <= max_tokens:
        return content_str

    # If too long, truncate intelligently
    # This is a simple approach; for production, use the LLM to summarize
    truncated = content_str[: max_tokens * 4]
    if isinstance(content, dict):
        truncated += "\n[... truncated due to length ...]"
    else:
        truncated += "\n[... truncated due to length ...]"

    return truncated


def check_context_window_budget(
    topic: str, prior_turns: list[dict[str, Any]], max_input_tokens: int = 4000
) -> tuple[bool, int]:
    """
    Check if the accumulated context is approaching max input tokens.
    
    Args:
        topic: The debate topic
        prior_turns: List of all previous agent outputs
        max_input_tokens: Model's max input context window
    
    Returns:
        (is_safe, tokens_used)
    """
    context_text = topic + "\n"
    for turn in prior_turns:
        if isinstance(turn, dict):
            context_text += json.dumps(turn) + "\n"
        else:
            context_text += str(turn) + "\n"

    tokens_used = estimate_tokens(context_text)
    is_safe = tokens_used < (max_input_tokens * 0.8)  # Keep 20% buffer

    return is_safe, tokens_used
