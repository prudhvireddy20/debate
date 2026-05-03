import { useMemo, useState } from "react";
import { ROLE_ORDER } from "@/lib/types";
import type { DebateResponse, RoleId } from "@/lib/types";

export function AgentQueryPanel({ data }: { data: DebateResponse }) {
  const [agent, setAgent] = useState<RoleId>("Ideator");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = useMemo(
    () => question.trim().length > 0 && !loading,
    [question, loading]
  );

  async function ask() {
    if (!question.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/debate/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: data.topic,
          agent_name: agent,
          user_question: question.trim(),
          transcript: data.turns,
          rag_context: data.rag_context ?? "",
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        const detail = typeof body.detail === "string" ? body.detail : res.statusText;
        throw new Error(detail || "Query failed");
      }
      setAnswer(typeof body.answer === "string" ? body.answer : "");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
      setAnswer("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="agent-query">
      <h2>Ask an agent mid-debate</h2>
      <div className="agent-query__row">
        <label className="debate-form__field debate-form__field--inline">
          <span>Agent</span>
          <select value={agent} onChange={(e) => setAgent(e.target.value as RoleId)}>
            {ROLE_ORDER.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="debate-form__field">
        <span>Question</span>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows={3}
          placeholder="Ask a direct question to this agent..."
        />
      </label>
      <button className="debate-form__submit" type="button" onClick={ask} disabled={!canSubmit}>
        {loading ? "Asking…" : "Ask agent"}
      </button>
      {error ? <p className="agent-query__error">{error}</p> : null}
      {answer ? (
        <div className="agent-query__answer">
          <span className="agent-query__answer-label">Answer</span>
          <p>{answer}</p>
        </div>
      ) : null}
    </section>
  );
}
