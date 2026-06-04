from __future__ import annotations

import json
from dataclasses import dataclass

from .context_window import summarize_if_long
from .llm import LLMClient
from .models import DebateResult, DebateTurn


@dataclass(slots=True)
class DebateConfig:
    max_words_per_turn: int = 150


class DebateOrchestrator:
    """Deterministic baseline orchestration for debate rounds."""

    def __init__(
        self, config: DebateConfig | None = None, llm_client: LLMClient | None = None
    ) -> None:
        self.config = config or DebateConfig()
        self.llm_client = llm_client

    def run(self, topic: str, rag_context: str = "") -> DebateResult:
        turns: list[DebateTurn] = []
        context: dict[str, str] = {"rag_context": rag_context}

        roles = ["Ideator", "Opposer", "Market Analyst", "Ideator Defense", "Judge"]
        for role in roles:
            content = self._render_role_content(role=role, topic=topic, context=context)
            turn = DebateTurn(
                round_name=self._role_round(role),
                agent=role,
                content=content,
                improvement=self._role_improvement(role),
                issues=self._role_issues(role),
            )
            turns.append(turn)
            context[role] = content

        return DebateResult(
            topic=topic,
            turns=turns,
            final_solution=context.get("Judge", "No final solution produced."),
            rag_context=rag_context,
        )

    def _render_role_content(self, role: str, topic: str, context: dict[str, str]) -> str:
        if self.llm_client is not None:
            prompt = self._build_role_prompt(role=role, topic=topic, context=context)
            return self.llm_client.generate(prompt)

        if role == "Ideator":
            return (
                '{"ideas":[{"id":1,"title":"Workflow-native Debate Kits","description":"Embed '
                f'debate templates directly into {topic} execution flows to auto-trigger '
                'structured ideation and challenge rounds.","hidden_advantage":"Teams capture '
                'decision intelligence as reusable assets."},{"id":2,"title":"Assumption Stress '
                'Maps","description":"Generate explicit assumption graphs per idea, then route '
                'targeted attacks at weak nodes before implementation.","hidden_advantage":"Risk '
                'is reduced before engineering cost is committed."},{"id":3,"title":"Market-synced '
                'Innovation Loops","description":"Tie idea generation to timing signals and '
                'competitive movement to prioritize commercially ready bets.","hidden_advantage":"'
                'Improves launch timing without slowing ideation."}]}'
            )
        if role == "Opposer":
            return (
                '{"critiques":[{"idea_id":1,"assumption_attacked":"Teams can adopt new process '
                'without change friction","failure_scenario":"Org ignores templates and reverts to '
                'ad-hoc reviews under deadlines","flaw":"Adoption risk dominates value.","severity":"'
                'high"},{"idea_id":2,"assumption_attacked":"Assumptions are identifiable early","'
                'failure_scenario":"Unknown unknowns surface only in production","flaw":"Map quality '
                'may create false confidence.","severity":"medium"},{"idea_id":3,"assumption_attacked":"'
                'Market signals are stable enough for planning","failure_scenario":"Signal reversals '
                'cause frequent pivots and roadmap churn","flaw":"Timing dependency can destabilize '
                'execution.","severity":"high"}]}'
            )
        if role == "Market Analyst":
            return (
                '{"assessments":[{"idea_id":1,"competition":"Strategy tooling and PM workflow '
                'platforms","timing":"Ready in teams adopting AI ops","tam":"Large horizontal B2B","'
                'verdict":"Strong","reason":"Fits existing workflow-spend budgets."},{"idea_id":2,'
                '"competition":"Risk management and architecture decision tools","timing":"Moderate '
                'readiness in engineering-led orgs","tam":"Mid-sized technical segment","verdict":"'
                'Niche","reason":"Valuable but narrower buyer persona."},{"idea_id":3,"competition":"'
                'Market intelligence suites and product analytics","timing":"Strong due to volatile '
                'markets","tam":"Large but crowded","verdict":"Niche","reason":"Differentiation must '
                'be very clear."}]}'
            )
        if role == "Ideator Defense":
            return (
                '{"refined_ideas":[{"idea_id":1,"addressed_critique":"Add lightweight rollout plus '
                'adoption KPIs to reduce process resistance.","market_adaptation":"Start with teams '
                'already using structured design review rituals.","refined_description":"A progressive '
                'debate kit that integrates with existing workflows and proves value in one sprint.",'
                '"defensibility":"strong"},{"idea_id":2,"addressed_critique":"Treat maps as '
                'probabilistic and refresh after each milestone.","market_adaptation":"Position for '
                'regulated or reliability-focused teams first.","refined_description":"Assumption maps '
                'with confidence bands and checkpoint revalidation.","defensibility":"partial"},{"idea_id":3,'
                '"addressed_critique":"Use buffered multi-signal windows to avoid whiplash.","market_adaptation":"'
                'Pilot in fast-moving categories where timing drives outcomes.","refined_description":"Market-synced '
                'loop with anti-churn safeguards and launch thresholds.","defensibility":"partial"}]}'
            )
        return (
            '{"scores":[{"idea_id":1,"innovation":8,"feasibility":8,"market_fit":8,"total":24},'
            '{"idea_id":2,"innovation":7,"feasibility":7,"market_fit":6,"total":20},{"idea_id":3,'
            '"innovation":8,"feasibility":6,"market_fit":7,"total":21}],"winner_id":1,"is_hybrid":'
            'false,"hybrid_of":[],"reasoning":"Idea 1 balances novelty and deployability with the '
            'best go-to-market profile.","key_insight":"Innovation quality improves when adversarial '
            'critique and market reality are both first-class inputs."}'
        )

    def _build_role_prompt(self, role: str, topic: str, context: dict[str, str]) -> str:
        rag_context = context.get("rag_context", "(none)")
        role_instructions = {
            "Ideator": (
                "Generate exactly 3 unconventional ideas as strict JSON with ids 1..3 and "
                "fields title/description/hidden_advantage. Max 150 words total. Do not "
                "repeat ideas found in prior knowledge."
            ),
            "Opposer": (
                "Find the single biggest flaw in each idea and output strict JSON under "
                "critiques. Attack assumptions, include one failure scenario per idea, and "
                "set severity to high/medium/low."
            ),
            "Market Analyst": (
                "Validate each idea with strict JSON under assessments. Include competition, "
                "timing, tam, verdict (Strong|Niche|Weak), and reason."
            ),
            "Ideator Defense": (
                "Defend and refine each idea using opposer and market analyst outputs. Return "
                "strict JSON under refined_ideas with defensibility (strong|partial|weak)."
            ),
            "Judge": (
                "Score each refined idea across innovation, feasibility, and market_fit (1-10), "
                "then choose one winner or hybrid. Return strict JSON with scores and key_insight."
            ),
        }
        
        # Build prior turns, applying context window guard
        prior_turns_list = []
        for k, v in context.items():
            if k != "rag_context":
                # Apply context window guard: summarize if too long (800 tokens max)
                summarized = summarize_if_long(v, max_tokens=800)
                prior_turns_list.append(f"- {k}: {summarized}")
        
        prior_turns = "\n".join(prior_turns_list) or "None yet."
        
        return (
            "You are part of a structured 4-agent debate pipeline.\n"
            f"Role: {role}\n"
            f"Topic: {topic}\n"
            f"[PRIOR KNOWLEDGE FROM KB]\n{rag_context}\n\n"
            f"Previous context:\n{prior_turns}\n\n"
            f"Instructions: {role_instructions.get(role, 'Be concise and evidence-driven.')}\n"
            "Output only the required JSON, no markdown."
        )

    @staticmethod
    def _role_improvement(role: str) -> str:
        improvements = {
            "Ideator": "Generates distinct ideas and hidden advantages.",
            "Opposer": "Stress-tests assumptions with failure scenarios.",
            "Market Analyst": "Validates market reality and timing.",
            "Ideator Defense": "Addresses critiques and improves viability.",
            "Judge": "Scores outcomes and issues final verdict.",
        }
        return improvements.get(role, "")

    @staticmethod
    def _role_issues(role: str) -> list[str]:
        known = {
            "Ideator": ["May optimize novelty over execution constraints."],
            "Opposer": ["Can over-penalize uncertain but promising ideas."],
            "Market Analyst": ["Market priors can lag fast category changes."],
            "Ideator Defense": ["May partially mitigate but not eliminate core flaws."],
            "Judge": ["Final verdict may still need domain review."],
        }
        return known.get(role, [])

    @staticmethod
    def _role_round(role: str) -> str:
        rounds = {
            "Ideator": "ideation",
            "Opposer": "opposition",
            "Market Analyst": "market-analysis",
            "Ideator Defense": "defense",
            "Judge": "judgement",
        }
        return rounds.get(role, "main")

    def answer_user_query(
        self,
        *,
        topic: str,
        agent_name: str,
        user_question: str,
        transcript_so_far: list[DebateTurn],
        rag_context: str = "",
    ) -> str:
        prior = "\n".join(
            f"- {turn.agent}: {turn.content}"
            for turn in transcript_so_far
            if turn.agent == agent_name
        ) or "(no prior statements)"
        full = "\n".join(f"- {turn.agent}: {turn.content}" for turn in transcript_so_far)
        prompt = (
            f"You are the {agent_name}.\n\n"
            "A user has paused the debate to ask you a direct question.\n"
            "Answer IN CHARACTER and remain consistent with your prior statements.\n\n"
            f"Topic: {topic}\n\n"
            f"[PRIOR KNOWLEDGE FROM KB]\n{rag_context or '(none)'}\n\n"
            f"[YOUR PRIOR STATEMENTS THIS SESSION]\n{prior}\n\n"
            f"[FULL DEBATE CONTEXT SO FAR]\n{full or '(none)'}\n\n"
            f"[USER QUESTION]\n{user_question}\n\n"
            "Rules:\n"
            "- Max 120 words\n"
            "- Stay in character\n"
            "- Reference specific points from the debate\n"
            "- Do not reveal final verdict early\n"
            "- Do not contradict prior positions without flagging change"
        )
        if self.llm_client is not None:
            return self.llm_client.generate(prompt)
        return (
            f"As {agent_name}, based on the current debate on '{topic}', the strongest "
            "position still follows the evidence already stated in this session."
        )
