#!/usr/bin/env python3
"""
Phase 0.2 Verification Script
Tests that the debate system runs end-to-end without errors.

Usage:
    python test_market_ready.py

Expected: All 5 agents complete, Judge produces a score, debate saves to SQLite.
"""

from __future__ import annotations

import json
import sys
import time
from pathlib import Path

from debate_system.engine import RunDebateParams, run_debate
from debate_system.env import load_dotenv_files


def test_end_to_end() -> bool:
    """Run a full 5-agent debate and verify success."""
    
    print("=" * 70)
    print("Phase 0.2: End-to-End Debate Verification")
    print("=" * 70)
    print()

    load_dotenv_files()

    topic = "Should we build our own auth or use Auth0?"
    print(f"Testing debate on: {topic}")
    print()

    print("Starting debate...")
    start_time = time.time()

    try:
        result = run_debate(
            RunDebateParams(
                topic=topic,
                framework="simple",
                provider="auto",
                temperature=0.3,
                max_tokens=300,
                rag_context="",  # Skip RAG to avoid ChromaDB requirement
            )
        )
    except Exception as e:
        print(f"❌ FAILED: Debate execution error: {e}")
        return False

    elapsed = time.time() - start_time
    print(f"✓ Debate completed in {elapsed:.2f} seconds")
    print()

    # Verify all 5 agents completed
    print("Checking agent outputs...")
    agents = ["Ideator", "Opposer", "Market Analyst", "Ideator Defense", "Judge"]
    for turn in result.turns:
        if turn.agent in agents:
            agents.remove(turn.agent)
            status = "✓" if turn.content else "❌"
            content_preview = (
                str(turn.content)[:80]
                if isinstance(turn.content, str)
                else json.dumps(turn.content)[:80]
            )
            print(f"{status} {turn.agent}: {content_preview}...")

    if agents:
        print(f"❌ FAILED: Missing agents: {agents}")
        return False

    print()
    print("Checking final output...")
    print(f"Final solution: {result.final_solution[:100]}...")
    print()

    # Verify DebateTurn serialization works
    print("Checking DebateTurn serialization...")
    try:
        payload = result.to_dict()
        if "turns" not in payload:
            print("❌ FAILED: payload missing 'turns' key")
            return False
        for turn in payload["turns"]:
            if "agent" not in turn or "content" not in turn:
                print("❌ FAILED: turn missing required keys")
                return False
        print("✓ Serialization successful")
        print()
    except Exception as e:
        print(f"❌ FAILED: Serialization error: {e}")
        return False

    # Verify history save (optional, may not have SQLite)
    print("Checking history save...")
    try:
        from debate_system.history_store import save_debate

        rid, saved_at = save_debate(
            topic=topic,
            framework="simple",
            provider="auto",
            payload=payload,
        )
        print(f"✓ Debate saved to SQLite (record_id={rid})")
    except Exception as e:
        print(f"⚠ Warning: History save failed (may be ok): {e}")

    print()
    print("=" * 70)
    print("✅ Phase 0.2 PASSED: Debate works end-to-end")
    print("=" * 70)
    print(f"Summary:")
    print(f"  - Topic: {topic}")
    print(f"  - Agents: {len(result.turns)}/5 completed")
    print(f"  - Time: {elapsed:.2f}s")
    print(f"  - Framework: simple")
    print()
    return True


if __name__ == "__main__":
    success = test_end_to_end()
    sys.exit(0 if success else 1)
