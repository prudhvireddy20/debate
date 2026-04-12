from __future__ import annotations

import argparse
import json
import sys

from .engine import DebateEngineError, RunDebateParams, run_debate
from .providers import list_cloud_providers


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Run the multi-agent debate workflow.")
    parser.add_argument(
        "topic",
        nargs="?",
        default="Design a robust multi-agent debate system",
        help="Debate topic",
    )
    parser.add_argument(
        "--no-self-critique",
        action="store_true",
        help="Disable self-critique after Proponent/Opponent turns.",
    )
    parser.add_argument(
        "--framework",
        choices=("simple", "autogen"),
        default="simple",
        help="simple: lightweight loop; autogen: Microsoft AutoGen AgentChat (pip install '.[autogen]').",
    )
    parser.add_argument(
        "--provider",
        default="auto",
        help=(
            "auto: first key found in .env (order: groq, mistral, openrouter, gemini); "
            "or one of: none, " + list_cloud_providers()
        ),
    )
    parser.add_argument(
        "--model",
        default=None,
        help="Optional model id (defaults per provider if omitted).",
    )
    parser.add_argument(
        "--base-url",
        default=None,
        help="Optional OpenAI-compatible API base URL override.",
    )
    parser.add_argument(
        "--temperature",
        type=float,
        default=0.3,
        help="Sampling temperature for LLM outputs.",
    )
    parser.add_argument(
        "--max-tokens",
        type=int,
        default=300,
        help="Maximum output tokens per role turn.",
    )
    return parser


def main() -> None:
    parser = build_parser()
    args = parser.parse_args()

    try:
        result = run_debate(
            RunDebateParams(
                topic=args.topic,
                framework=args.framework,
                provider=args.provider,
                model=args.model,
                base_url=args.base_url,
                temperature=args.temperature,
                max_tokens=args.max_tokens,
                include_self_critique=not args.no_self_critique,
            )
        )
    except DebateEngineError as exc:
        print(str(exc), file=sys.stderr)
        sys.exit(2)

    print(json.dumps(result.to_dict(), indent=2))


if __name__ == "__main__":
    main()
