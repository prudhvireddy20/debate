from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any


@dataclass(slots=True)
class DebateTurn:
    round_name: str
    agent: str
    content: str
    improvement: str = ""
    issues: list[str] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        return {
            "round": self.round_name,
            "agent": self.agent,
            "content": self.content,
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
