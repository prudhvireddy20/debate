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
    "Ideator": (
        "You are the Ideator. Generate 3 unconventional ideas as strict JSON in key "
        "`ideas` with id/title/description/hidden_advantage. No markdown."
    ),
    "Opposer": (
        "You are the Opposer. Critique each idea by attacking assumptions and giving a "
        "real-world failure scenario. Output strict JSON under `critiques`."
    ),
    "Market Analyst": (
        "You are the Market Analyst. For each idea evaluate competition, timing, and TAM, "
        "then verdict Strong|Niche|Weak. Output strict JSON under `assessments`."
    ),
    "Ideator Defense": (
        "You are the Ideator defending your ideas. Address opposer critiques and market "
        "feedback, pivot if needed. Output strict JSON under `refined_ideas`."
    ),
    "Judge": (
        "You are the Judge. Score refined ideas by innovation, feasibility, market_fit "
        "and declare winner/hybrid. Output strict JSON with `scores` and `winner_id`."
    ),
}


def _build_user_task(
    topic: str, role: str, transcript: list[tuple[str, str]], rag_context: str
) -> str:
    lines = [f"Debate topic: {topic}", "", "Prior rounds:"]
    if not transcript:
        lines.append("(none yet)")
    else:
        for name, text in transcript:
            lines.append(f"- {name}: {text}")
    lines.extend(["", "Prior knowledge from KB:", rag_context or "(none)"])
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
    rag_context: str = "",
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

    roles = ["Ideator", "Opposer", "Market Analyst", "Ideator Defense", "Judge"]
    try:
        for role in roles:
            agent = AssistantAgent(
                role,
                model_client,
                system_message=ROLE_SYSTEM_MESSAGES.get(
                    role, "You are a debate participant. Plain text only."
                ),
            )
            task = _build_user_task(topic, role, transcript, rag_context)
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
    finally:
        await model_client.close()

    return DebateResult(
        topic=topic,
        turns=turns,
        final_solution=context.get("Judge", ""),
        rag_context=rag_context,
    )


def _static_improvement(role: str) -> str:
    return {
        "Ideator": "Idea generation.",
        "Opposer": "Assumption attacks.",
        "Market Analyst": "Market validation.",
        "Ideator Defense": "Refinement under pressure.",
        "Judge": "Verdict.",
    }.get(role, "")


def _static_issues(role: str) -> list[str]:
    return {
        "Ideator": ["May overlook implementation constraints."],
        "Opposer": ["Can over-index on failure cases."],
        "Market Analyst": ["Market data can stale quickly."],
        "Ideator Defense": ["Not all flaws are fully mitigable."],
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
    rag_context: str = "",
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
            rag_context=rag_context,
        )
    )
