# Multi-Agent Debate

Structured multi-role debate over a single topic: five fixed agents run in order, each seeing the topic, optional RAG (retrieval-augmented generation) context, and **all prior agents’ outputs**. The same pipeline is available from the CLI, a FastAPI backend, and a React UI.

Prompt design is aligned with [`skills.md`](skills.md) (Ideator → critique → market → defense → judge, JSON-shaped outputs, KB injection).

---

## Security

**Never commit API keys.** Put them only in `.env` (gitignored). If keys were ever committed or pasted into `.env.example`, revoke them in each provider console and create new ones.

---

## Repository structure

```
deb/
├── README.md                 # This file
├── skills.md                 # Prompt pack / role semantics reference
├── pyproject.toml            # Package metadata, CLI entrypoints, extras [autogen], [web]
├── .env.example              # Example env vars (no real secrets)
├── .gitignore
│
├── src/debate_system/        # Installable Python package (multi-agent-debate)
│   ├── __init__.py
│   ├── cli.py                # `debate-system` CLI → engine.run_debate
│   ├── serve.py              # `debate-web` → uvicorn FastAPI app
│   ├── api.py                # REST: /api/debate, /api/debate/query, /api/rag/*, history
│   ├── engine.py             # run_debate(): RAG resolve, provider pick, simple vs autogen
│   ├── orchestrator.py       # DebateOrchestrator: sequential roles + prompts + optional LLM
│   ├── autogen_runner.py     # AutoGen AgentChat: one AssistantAgent per role, sequential
│   ├── models.py             # DebateTurn, DebateResult
│   ├── llm.py                # OpenAI-compatible client (Groq, Mistral, OpenRouter, Gemini)
│   ├── providers.py          # Provider presets, auto key order, API bases
│   ├── env.py                # Dotenv / project paths
│   ├── rag_store.py          # ChromaDB: ingest, retrieve, index completed debates
│   └── history_store.py      # SQLite: persisted debates for “Recent” UI
│
└── frontend/                 # Vite + React (proxies /api → backend :8000)
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    └── src/
        ├── main.tsx
        ├── App.tsx           # Form → POST /api/debate; board + agent Q&A panel
        ├── App.css, index.css
        ├── components/
        │   ├── DebateForm.tsx
        │   ├── DebateBoard.tsx
        │   ├── RoleColumn.tsx
        │   ├── RecentChatsSidebar.tsx
        │   └── AgentQueryPanel.tsx   # POST /api/debate/query
        └── lib/
            ├── types.ts
            └── groupTurns.ts
```

**Runtime data (gitignored):**

| Path | Purpose |
|------|---------|
| `.data/chroma/` | Chroma persistent DB for RAG |
| `.data/debates.sqlite3` | Saved debate JSON payloads for the UI sidebar |

---

## How the agents connect

There are **five named roles**, always in this **fixed pipeline order**:

1. **Ideator** — produces three ideas (JSON `ideas`).
2. **Opposer** — critiques each idea (JSON `critiques`).
3. **Market Analyst** — market view per idea (JSON `assessments`).
4. **Ideator Defense** — refines ideas using prior critique + market (JSON `refined_ideas`).
5. **Judge** — scores and picks a winner / hybrid (JSON `scores`, `winner_id`, etc.).

**Connection model:** this is **not** a peer-to-peer multi-agent graph. It is a **linear orchestrator**:

- Each step is one “agent” turn.
- **Information flow** is **accumulative**: after each turn, that role’s output is appended to a shared **context** dict/list so **every later role** sees **earlier roles’ raw text** (plus the topic and RAG snippet).

Execution order (each step also receives **topic** + **RAG context**):

```mermaid
flowchart LR
  I[Ideator] --> O[Opposer] --> M[Market Analyst] --> D[Ideator Defense] --> J[Judge]
```

For every role after Ideator, the prompt includes **serialized outputs of all earlier roles in that run** (`Previous context` in the simple orchestrator; `Prior rounds` in AutoGen tasks). There is **no** separate channel between agents—only this growing transcript.

### Simple framework (`framework=simple`)

- Entry: `engine.run_debate` → `DebateOrchestrator.run`.
- **One shared LLM client** (or `None` for offline deterministic stubs) invokes **five separate prompts** in sequence.
- Prompt construction is in `orchestrator.DebateOrchestrator._build_role_prompt`: it injects `rag_context` and a bullet list of **all prior role outputs** for that run.

### AutoGen framework (`framework=autogen`)

- Entry: `engine.run_debate` → `autogen_runner.run_debate_autogen`.
- For **each** role, code constructs a fresh **`AssistantAgent`** with that role’s **system message** and the **same OpenAI-compatible model client**.
- Each step runs `agent.run(task=...)`, where `task` is built from the topic, **prior rounds as text**, and RAG — mirroring the simple pipeline’s cumulative context.

AutoGen here is **sequential single-speaker turns**, not a multi-agent chat room.

### Mid-debate user questions (API)

- Endpoint: `POST /api/debate/query`.
- Handler rebuilds `DebateTurn` list from the client, then calls `DebateOrchestrator.answer_user_query` so the chosen **named role** answers **in character**, with topic, KB text, that role’s prior lines, and full transcript in the prompt.
- **Note:** as implemented, the API constructs `DebateOrchestrator()` **without** an `llm_client`, so responses use the **offline fallback** unless you extend the API to pass a configured client.

---

## Setup (Python venv)

```bash
python3 -m venv .venv
. .venv/bin/activate
python -m pip install --upgrade pip build
python -m pip install -e .
cp .env.example .env
# Set at least one of: GROQ_API_KEY, MISTRAL_API_KEY, OPENROUTER_API_KEY, GEMINI_API_KEY
```

The CLI loads `.env` from the project root (`python-dotenv`).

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

Open `http://127.0.0.1:5173`. The dev server proxies `/api/*` to `http://127.0.0.1:8000`. The UI shows **five columns** (Ideator, Opposer, Market Analyst, Ideator Defense, Judge) and supports optional **RAG context** on the form.

---

## RAG with ChromaDB

- During `run_debate`, if `rag_context` is empty, the engine retrieves context from Chroma using the debate topic (`rag_store.retrieve_context` / `render_context`).
- Each completed debate can be indexed back into Chroma (`add_debate_result`) when saving via the API.
- Ingest external knowledge:

```bash
curl -X POST http://127.0.0.1:8000/api/rag/ingest \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "multi-agent debate",
    "source": "manual-notes",
    "text": "Opposer critiques should attack assumptions and include concrete failure scenarios."
  }'
```

---

## HTTP API summary

| Method | Path | Role |
|--------|------|------|
| GET | `/api/health` | Liveness |
| POST | `/api/debate` | Run full pipeline; optionally persist + index RAG |
| GET | `/api/debates`, `/api/debates/{id}` | Recent / load saved debate |
| POST | `/api/debate/query` | Ask one agent a question given transcript |
| POST | `/api/rag/ingest` | Add document to Chroma |

---

## CLI usage

Offline (no keys in `.env`):

```bash
debate-system "Your topic" --provider none
```

With keys, `--provider auto` picks the first available key in order: **groq → mistral → openrouter → gemini**.

### Supported backends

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
debate-system "Your topic" --rag-context "Optional manual KB context override"
```

---

## End-to-end call graph (reference)

```text
CLI debate-system          ──┐
                             ├──► engine.run_debate(RunDebateParams)
FastAPI POST /api/debate    ──┘           │
                                          ├── RAG: rag_store (if rag_context empty)
                                          ├── Provider: providers / llm.create_llm_client
                                          │
                    ┌─────────────────────┴─────────────────────┐
                    │ framework=simple                              │ framework=autogen
                    ▼                                               ▼
         DebateOrchestrator.run                          autogen_runner (per-role AssistantAgent)
         (5 × llm.generate(prompt))                      (5 × await agent.run(task))
                    │                                               │
                    └─────────────────────┬─────────────────────────┘
                                          ▼
                                  DebateResult(topic, turns, final_solution, rag_context)
                                          │
                    ┌─────────────────────┴─────────────────────┐
                    │                                             │
                    ▼                                             ▼
            history_store (SQLite)                      rag_store.add_debate_result (optional)
```

---

## Build distributables

```bash
python -m build
```

Artifacts go under `dist/`.
