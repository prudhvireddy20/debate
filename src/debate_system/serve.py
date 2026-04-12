"""Run the API server: `debate-web` or `python -m debate_system.serve`."""

from __future__ import annotations


def main() -> None:
    import uvicorn

    uvicorn.run(
        "debate_system.api:app",
        host="127.0.0.1",
        port=8000,
        reload=False,
    )


if __name__ == "__main__":
    main()
