from __future__ import annotations

from dataclasses import dataclass

from .llm import LLMClient
from .models import DebateResult, DebateTurn


@dataclass(slots=True)
class DebateConfig:
    max_words_per_turn: int = 150
    include_self_critique: bool = True


class DebateOrchestrator:
    """Deterministic baseline orchestration for debate rounds."""

    def __init__(
        self, config: DebateConfig | None = None, llm_client: LLMClient | None = None
    ) -> None:
        self.config = config or DebateConfig()
        self.llm_client = llm_client

    def run(self, topic: str) -> DebateResult:
        turns: list[DebateTurn] = []
        context: dict[str, str] = {}

        roles = ["Proponent", "Opponent", "Critic", "Refiner", "Judge"]
        for role in roles:
            content = self._render_role_content(role=role, topic=topic, context=context)
            turn = DebateTurn(
                round_name="main",
                agent=role,
                content=content,
                improvement=self._role_improvement(role),
                issues=self._role_issues(role),
            )
            turns.append(turn)
            context[role] = content

            if self.config.include_self_critique and role in {"Proponent", "Opponent"}:
                critique = DebateTurn(
                    round_name="self-critique",
                    agent=f"{role}-SelfCritique",
                    content=self._render_self_critique(role=role, topic=topic, context=context),
                    improvement="Improves argument quality before next round.",
                    issues=[],
                )
                turns.append(critique)

        return DebateResult(
            topic=topic,
            turns=turns,
            final_solution=context.get("Judge", "No final solution produced."),
        )

    def _render_role_content(self, role: str, topic: str, context: dict[str, str]) -> str:
        if self.llm_client is not None:
            prompt = self._build_role_prompt(role=role, topic=topic, context=context)
            return self.llm_client.generate(prompt)

        if role == "Proponent":
            return (
                f"The proposal for '{topic}' works by enforcing structured rounds, "
                "explicit role separation, and JSON outputs for traceability."
            )
        if role == "Opponent":
            return (
                "The design may overfit template-driven reasoning, lacks empirical checks, "
                "and could miss domain-specific edge cases under strict brevity."
            )
        if role == "Critic":
            return (
                "Strong structure exists, but assumptions and evidence need validation. "
                "Improvements: add test tasks and benchmark quality metrics."
            )
        if role == "Refiner":
            return (
                "Use role-based prompts plus evaluation harnesses. Keep concise outputs while "
                "including checks for scalability, reliability, and correctness."
            )
        return (
            "Hybrid solution wins: retain strict debate structure, add measurable evaluation, "
            "and iterate with targeted domain tests."
        )

    def _render_self_critique(self, role: str, topic: str, context: dict[str, str]) -> str:
        if self.llm_client is not None:
            prompt = (
                "You are running self-critique.\n"
                f"Role: {role}\n"
                f"Topic: {topic}\n"
                f"Latest response: {context.get(role, '')}\n\n"
                "Identify exactly 2 weaknesses and 1 concrete fix in under 90 words."
            )
            return self.llm_client.generate(prompt)

        return (
            "Weaknesses: assumptions may not generalize, evidence is synthetic. "
            "Fix: add domain validation and measurable benchmarks."
        )

    def _build_role_prompt(self, role: str, topic: str, context: dict[str, str]) -> str:
        role_instructions = {
            "Proponent": (
                "Defend the idea with concise but deep reasoning. Include at least one "
                "assumption and one potential weakness."
            ),
            "Opponent": (
                "Attack assumptions directly. Provide at least one concrete failure scenario."
            ),
            "Critic": (
                "Analyze both sides objectively. Point out logical flaws, missing assumptions, "
                "and suggest two improvements."
            ),
            "Refiner": (
                "Combine the strongest points and fix the flaws identified by the critic."
            ),
            "Judge": (
                "Deliver a final conclusion with a clear winner or hybrid solution and rationale."
            ),
        }
        prior_turns = "\n".join(f"- {k}: {v}" for k, v in context.items()) or "None yet."
        return (
            "You are part of a structured multi-agent debate.\n"
            f"Role: {role}\n"
            f"Topic: {topic}\n"
            f"Previous context:\n{prior_turns}\n\n"
            f"Instructions: {role_instructions.get(role, 'Be concise and evidence-driven.')}\n"
            f"Limit your response to {self.config.max_words_per_turn} words."
        )

    @staticmethod
    def _role_improvement(role: str) -> str:
        improvements = {
            "Proponent": "Defines baseline hypothesis.",
            "Opponent": "Stress-tests assumptions and failure modes.",
            "Critic": "Identifies missing evidence and logical gaps.",
            "Refiner": "Merges strengths and removes weaknesses.",
            "Judge": "Synthesizes final decision.",
        }
        return improvements.get(role, "")

    @staticmethod
    def _role_issues(role: str) -> list[str]:
        known = {
            "Proponent": ["Needs real-world validation."],
            "Opponent": ["May over-emphasize worst-case outcomes."],
            "Critic": ["Depends on quality of previous turns."],
            "Refiner": ["Can inherit unresolved assumptions."],
            "Judge": ["Final verdict may still need domain review."],
        }
        return known.get(role, [])
