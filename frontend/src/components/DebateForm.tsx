import { useState } from "react";

export type FormState = {
  topic: string;
  framework: "simple" | "autogen";
  provider: string;
  ragContext: string;
};

const PROVIDERS = ["auto", "none", "groq", "mistral", "openrouter", "gemini"];

export function DebateForm({
  onSubmit,
  disabled,
}: {
  onSubmit: (values: FormState) => void;
  disabled: boolean;
}) {
  const [topic, setTopic] = useState(
    "Should teams adopt structured multi-agent debate for design reviews?"
  );
  const [framework, setFramework] = useState<"simple" | "autogen">("simple");
  const [provider, setProvider] = useState("auto");
  const [ragContext, setRagContext] = useState("");

  return (
    <form
      className="debate-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          topic: topic.trim(),
          framework,
          provider,
          ragContext: ragContext.trim(),
        });
      }}
    >
      <label className="debate-form__field">
        <span>Topic</span>
        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          rows={3}
          required
          disabled={disabled}
        />
      </label>

      <div className="debate-form__row">
        <label className="debate-form__field debate-form__field--inline">
          <span>Framework</span>
          <select
            value={framework}
            onChange={(e) =>
              setFramework(e.target.value as "simple" | "autogen")
            }
            disabled={disabled}
          >
            <option value="simple">Simple</option>
            <option value="autogen">AutoGen</option>
          </select>
        </label>
        <label className="debate-form__field debate-form__field--inline">
          <span>Provider</span>
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
            disabled={disabled}
          >
            {PROVIDERS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="debate-form__field">
        <span>RAG context (optional prior knowledge)</span>
        <textarea
          value={ragContext}
          onChange={(e) => setRagContext(e.target.value)}
          rows={4}
          disabled={disabled}
          placeholder="Add historical findings, domain constraints, and prior verdicts..."
        />
      </label>

      <button type="submit" className="debate-form__submit" disabled={disabled}>
        {disabled ? "Running debate…" : "Run debate"}
      </button>
    </form>
  );
}
