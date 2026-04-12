# Multi-Agent Debate (Python Scaffold)

This project provides a lightweight Python scaffold for a multi-agent debate flow
inspired by the prompts in `skills.md`.

## Security

**Never commit API keys.** Put them only in `.env` (gitignored). If keys were ever committed or pasted into `.env.example`, revoke them in each provider console and create new ones.

## Setup (isolated with venv)

```bash
python3 -m venv .venv
. .venv/bin/activate
python -m pip install --upgrade pip build
python -m pip install -e .
cp .env.example .env
# Edit .env and set at least one of: GROQ_API_KEY, MISTRAL_API_KEY, OPENROUTER_API_KEY, GEMINI_API_KEY
```

The CLI loads `.env` from the project root automatically (`python-dotenv`).

### Optional: Microsoft AutoGen (AgentChat)

```bash
python -m pip install -e ".[autogen]"
```

### Web API + React UI

```bash
python -m pip install -e ".[web]"
debate-web
```

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://127.0.0.1:5173`. The dev server proxies `/api/*` to `http://127.0.0.1:8000`. The UI shows **five columns** (Proponent, Opponent, Critic, Refiner, Judge) with **self-critique** nested under Proponent and Opponent when enabled.

Completed debates are stored under **`.data/debates.sqlite3`** (gitignored). Use the **Recent** control on the left to open past runs.

## Run

Offline (no keys in `.env`):

```bash
debate-system "Your topic" --provider none
```

With keys in `.env`, default `--provider auto` picks the first available key in this order: **groq → mistral → openrouter → gemini**.

### Supported backends (only these)

| Provider     | Environment variable   | Default model (if `--model` omitted) |
|-------------|-------------------------|--------------------------------------|
| `groq`      | `GROQ_API_KEY`          | `llama-3.3-70b-versatile`            |
| `mistral`   | `MISTRAL_API_KEY`       | `mistral-small-latest`               |
| `openrouter`| `OPENROUTER_API_KEY`    | `google/gemma-2-9b-it:free`          |
| `gemini`    | `GEMINI_API_KEY`        | `gemini-2.0-flash`                   |

Examples:

```bash
debate-system "Your topic"
debate-system "Your topic" --provider gemini
debate-system "Your topic" --framework autogen --provider groq
```

## Build distributables

```bash
python -m build
```

Build artifacts are written to `dist/`.
