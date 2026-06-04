"""Safe LLM wrapper with JSON retry logic and validation."""

from __future__ import annotations

import json
import logging
from typing import Any, TypeVar

from pydantic import BaseModel, ValidationError

from .llm import LLMClient

T = TypeVar("T", bound=BaseModel)
log = logging.getLogger(__name__)


async def safe_llm_call(
    llm_client: LLMClient,
    prompt: str,
    schema: type[T],
    max_retries: int = 3,
) -> T:
    """
    Calls the LLM and retries up to max_retries times on JSON/validation errors.
    Logs every failure to failures.jsonl for debugging.
    
    Args:
        llm_client: The LLM client to use
        prompt: The prompt to send
        schema: Pydantic schema to validate response against
        max_retries: Maximum number of retries
    
    Returns:
        Validated instance of schema type T
    
    Raises:
        ValueError: If all retries fail
    """
    last_error = None
    original_prompt = prompt

    for attempt in range(max_retries):
        if attempt > 0:
            # Inject the error and schema into a correction prompt
            prompt = f"""Your previous response had an error: {last_error}

Please return ONLY valid JSON that matches this schema:
{schema.model_json_schema()}

Original task:
{original_prompt}"""

        try:
            raw = llm_client.generate(prompt)
            data = json.loads(raw)
            return schema.model_validate(data)
        except (json.JSONDecodeError, ValidationError) as e:
            last_error = str(e)
            log.warning(f"Attempt {attempt + 1} failed for {schema.__name__}: {e}")

            # Append failure to local log for debugging
            try:
                with open("failures.jsonl", "a") as f:
                    f.write(
                        json.dumps(
                            {
                                "attempt": attempt + 1,
                                "schema": schema.__name__,
                                "prompt": prompt[:500],
                                "raw_response": raw[:500] if "raw" in locals() else None,
                                "error": last_error,
                            }
                        )
                        + "\n"
                    )
            except OSError as log_err:
                log.error(f"Could not write to failures.jsonl: {log_err}")

    # Return a safe error on total failure
    raise ValueError(
        f"LLM failed to return valid {schema.__name__} after {max_retries} retries. "
        f"Last error: {last_error}"
    )


def safe_llm_call_sync(
    llm_client: LLMClient,
    prompt: str,
    schema: type[T],
    max_retries: int = 3,
) -> T:
    """
    Synchronous version of safe_llm_call.
    """
    last_error = None
    original_prompt = prompt

    for attempt in range(max_retries):
        if attempt > 0:
            # Inject the error and schema into a correction prompt
            prompt = f"""Your previous response had an error: {last_error}

Please return ONLY valid JSON that matches this schema:
{schema.model_json_schema()}

Original task:
{original_prompt}"""

        try:
            raw = llm_client.generate(prompt)
            data = json.loads(raw)
            return schema.model_validate(data)
        except (json.JSONDecodeError, ValidationError) as e:
            last_error = str(e)
            log.warning(f"Attempt {attempt + 1} failed for {schema.__name__}: {e}")

            # Append failure to local log for debugging
            try:
                with open("failures.jsonl", "a") as f:
                    f.write(
                        json.dumps(
                            {
                                "attempt": attempt + 1,
                                "schema": schema.__name__,
                                "prompt": prompt[:500],
                                "raw_response": raw[:500] if "raw" in locals() else None,
                                "error": last_error,
                            }
                        )
                        + "\n"
                    )
            except OSError as log_err:
                log.error(f"Could not write to failures.jsonl: {log_err}")

    # Return a safe error on total failure
    raise ValueError(
        f"LLM failed to return valid {schema.__name__} after {max_retries} retries. "
        f"Last error: {last_error}"
    )
