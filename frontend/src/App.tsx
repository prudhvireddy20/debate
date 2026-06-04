import { useCallback, useState } from "react";
import { DebateBoard } from "./components/DebateBoard";
import { DebateForm, type FormState } from "./components/DebateForm";
import { RecentChatsSidebar } from "./components/RecentChatsSidebar";
import { AgentQueryPanel } from "./components/AgentQueryPanel";
import { DebateArena } from "./components/DebateArena";
import type { DebateResponse } from "./lib/types";
import "./App.css";

export default function App() {
  const [data, setData] = useState<DebateResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"board" | "arena">("board");

  const runDebate = useCallback(async (form: FormState) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/debate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: form.topic,
          framework: form.framework,
          provider: form.provider,
          rag_context: form.ragContext,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        const detail =
          typeof body.detail === "string"
            ? body.detail
            : Array.isArray(body.detail)
              ? body.detail.map((d: { msg?: string }) => d.msg).join("; ")
              : res.statusText;
        throw new Error(detail || "Request failed");
      }
      setData(body as DebateResponse);
    } catch (e) {
      setData(null);
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <>
      {viewMode === "arena" ? (
        <DebateArena />
      ) : (
        <div className="app-shell">
          <RecentChatsSidebar onSelectDebate={setData} />
          <div className="app app-shell__main">
            <header className="app__header">
              <div>
                <p className="app__eyebrow">Multi-agent debate</p>
                <h1 className="app__title">Role-aligned board</h1>
                <p className="app__subtitle">
                  Five columns match Ideator, Opposer, Market Analyst, Ideator Defense,
                  and Judge.
                </p>
              </div>
              <button
                onClick={() => setViewMode("arena")}
                style={{
                  padding: "8px 16px",
                  background: "#7C3AED",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: "600",
                }}
              >
                ⚔️ Arena View
              </button>
            </header>

            <DebateForm onSubmit={runDebate} disabled={loading} />

            {error ? (
              <div className="app__error" role="alert">
                {error}
              </div>
            ) : null}

            {data?.record_id != null ? (
              <div className="app__history-banner">
                Saved debate #{data.record_id}
                {data.saved_at ? (
                  <span className="app__history-banner-sub">
                    {" "}
                    · {new Date(data.saved_at).toLocaleString()}
                  </span>
                ) : null}
              </div>
            ) : null}

            {data ? <DebateBoard data={data} /> : null}
            {data ? <AgentQueryPanel data={data} /> : null}

            <footer className="app__footer">
              <p>
                Start the API with{" "}
                <code className="app__code">pip install -e &quot;.[web]&quot;</code> then{" "}
                <code className="app__code">debate-web</code>. Frontend:{" "}
                <code className="app__code">cd frontend && npm run dev</code>.
              </p>
            </footer>
          </div>
        </div>
      )}
      {viewMode === "arena" && (
        <button
          onClick={() => setViewMode("board")}
          style={{
            position: "fixed",
            top: "16px",
            left: "16px",
            padding: "8px 16px",
            background: "#1a1a1a",
            color: "#aaa",
            border: "1px solid #333",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "12px",
            zIndex: 1000,
          }}
        >
          ← Back to Board
        </button>
      )}
    </>
  );
}
