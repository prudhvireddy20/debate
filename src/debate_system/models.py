from __future__ import annotations

import json
from dataclasses import dataclass, field
from typing import Any


@dataclass(slots=True)
class DebateTurn:
    round_name: str
    agent: str
    content: str | dict[str, Any]
    improvement: str = ""
    issues: list[str] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        # Ensure content is properly serialized
        content_value = self.content
        if isinstance(content_value, str):
            # Try to parse if it's a JSON string
            try:
                content_value = json.loads(content_value)
            except (json.JSONDecodeError, ValueError):
                # Keep as string if not valid JSON
                pass
        
        return {
            "round": self.round_name,
            "agent": self.agent,
            "content": content_value,
            "improvement": self.improvement,
            "issues": self.issues,
        }


@dataclass(slots=True)
class DebateResult:
    topic: str
    turns: list[DebateTurn]
    final_solution: str
    rag_context: str = ""
    user_qna: list[dict[str, str]] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        return {
            "topic": self.topic,
            "turns": [turn.to_dict() for turn in self.turns],
            "final_solution": self.final_solution,
            "rag_context": self.rag_context,
            "user_qna": self.user_qna,
        }
