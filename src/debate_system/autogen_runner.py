"""Microsoft AutoGen AgentChat: sequential debate roles sharing one model client."""

from __future__ import annotations

import asyncio
from typing import TYPE_CHECKING

from .models import DebateResult, DebateTurn
from .orchestrator import DebateConfig

if TYPE_CHECKING:
    pass


def _last_text_from_task(result: object, agent_name: str) -> str:
    from autogen_agentchat.messages import TextMessage

    messages = getattr(result, "messages", ()) or ()
    for msg in reversed(messages):
        if isinstance(msg, TextMessage) and msg.source == agent_name:
            return (msg.content or "").strip()
    for msg in reversed(messages):
        if isinstance(msg, TextMessage):
            return (msg.content or "").strip()
    return ""


ROLE_SYSTEM_MESSAGES: dict[str, str] = {
    "Proponent": (
        "You are the Proponent in a debate. Defend the idea with clear reasoning. "
        "State at least one explicit assumption and one weakness you accept. "
        "Reply with plain text only, one focused argument (no JSON, no markdown fences)."
    ),
    "Opponent": (
        "You are the Opponent. Attack the Proponent's assumptions and conclusions. "
        "Give at least one concrete failure scenario. Plain text only."
    ),
    "Critic": (
        "You are the Critic. Evaluate both sides objectively: logical flaws, missing "
        "assumptions, weak evidence. Suggest two improvements. Plain text only."
    ),
    "Refiner": (
        "You are the Refiner. Combine the best of both sides, address the Critic's "
        "points, and propose a more robust solution. Plain text only."
    ),
    "Judge": (
        "You are the Judge. Pick a winner or hybrid solution, justify briefly, and "
        "state the final recommendation. Plain text only."
    ),
}


def _build_user_task(topic: str, role: str, transcript: list[tuple[str, str]]) -> str:
    lines = [f"Debate topic: {topic}", "", "Prior rounds:"]
    if not transcript:
        lines.append("(none yet)")
    else:
        for name, text in transcript:
            lines.append(f"- {name}: {text}")
    lines.append("")
    lines.append(f"Now produce your contribution as {role}.")
    return "\n".join(lines)


async def run_debate_autogen_async(
    topic: str,
    *,
    config: DebateConfig,
    model: str,
    api_key: str,
    base_url: str | None,
    temperature: float,
    max_tokens: int,
) -> DebateResult:
    from autogen_agentchat.agents import AssistantAgent
    from autogen_ext.models.openai import OpenAIChatCompletionClient

    client_kwargs: dict = {
        "model": model,
        "api_key": api_key,
        "temperature": temperature,
        "max_tokens": max_tokens,
    }
    if base_url:
        client_kwargs["base_url"] = base_url

    model_client = OpenAIChatCompletionClient(**client_kwargs)
    turns: list[DebateTurn] = []
    context: dict[str, str] = {}
    transcript: list[tuple[str, str]] = []

    roles = ["Proponent", "Opponent", "Critic", "Refiner", "Judge"]
    try:
        for role in roles:
            agent = AssistantAgent(
                role,
                model_client,
                system_message=ROLE_SYSTEM_MESSAGES.get(
                    role, "You are a debate participant. Plain text only."
                ),
            )
            task = _build_user_task(topic, role, transcript)
            result = await agent.run(task=task)
            content = _last_text_from_task(result, role)
            turns.append(
                DebateTurn(
                    round_name="main",
                    agent=role,
                    content=content,
                    improvement=_static_improvement(role),
                    issues=_static_issues(role),
                )
            )
            context[role] = content
            transcript.append((role, content))

            if config.include_self_critique and role in {"Proponent", "Opponent"}:
                crit_agent = AssistantAgent(
                    f"{role}_critique",
                    model_client,
                    system_message=(
                        "You critique the previous message. Name exactly 2 weaknesses "
                        "and 1 concrete fix. Plain text only, under 120 words."
                    ),
                )
                crit_task = (
                    f"Topic: {topic}\n\nMessage to critique ({role}):\n{content}\n"
                )
                crit_result = await crit_agent.run(task=crit_task)
                crit_text = _last_text_from_task(crit_result, f"{role}_critique")
                turns.append(
                    DebateTurn(
                        round_name="self-critique",
                        agent=f"{role}-SelfCritique",
                        content=crit_text,
                        improvement="Self-critique pass.",
                        issues=[],
                    )
                )
    finally:
        await model_client.close()

    return DebateResult(
        topic=topic,
        turns=turns,
        final_solution=context.get("Judge", ""),
    )


def _static_improvement(role: str) -> str:
    return {
        "Proponent": "Opening position.",
        "Opponent": "Counter-argument.",
        "Critic": "Cross-examination.",
        "Refiner": "Synthesis.",
        "Judge": "Verdict.",
    }.get(role, "")


def _static_issues(role: str) -> list[str]:
    return {
        "Proponent": ["Verify claims empirically."],
        "Opponent": ["May miss mitigations."],
        "Critic": ["Depends on prior turn quality."],
        "Refiner": ["May inherit bad premises."],
        "Judge": ["Domain experts may disagree."],
    }.get(role, [])


def run_debate_autogen(
    topic: str,
    *,
    config: DebateConfig,
    model: str,
    api_key: str,
    base_url: str | None,
    temperature: float,
    max_tokens: int,
) -> DebateResult:
    return asyncio.run(
        run_debate_autogen_async(
            topic,
            config=config,
            model=model,
            api_key=api_key,
            base_url=base_url,
            temperature=temperature,
            max_tokens=max_tokens,
        )
    )
