import { RoleColumn } from "./RoleColumn";
import type { DebateResponse } from "@/lib/types";
import { groupTurnsByRole } from "@/lib/groupTurns";

const ROLE_EMOJI: Record<string, string> = {
  "Ideator": "💡",
  "Opposer": "⚔️",
  "Market Analyst": "📊",
  "Ideator Defense": "🛡️",
  "Judge": "⚖️",
};

export function DebateBoard({ data }: { data: DebateResponse }) {
  const slots = groupTurnsByRole(data.turns);

  return (
    <div className="debate-board">
      <div className="debate-board__header">
        <div className="debate-board__topic">
          <h1>{data.topic}</h1>
        </div>
        <div className="debate-board__agents">
          {slots.map((slot) => (
            <div key={slot.role} className="debate-board__agent-badge">
              <span className="debate-board__agent-emoji">{ROLE_EMOJI[slot.role] || "🤖"}</span>
              <span className="debate-board__agent-name">{slot.role}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="debate-board__grid">
        {slots.map((slot) => (
          <RoleColumn key={slot.role} slot={slot} />
        ))}
      </div>

      <section className="debate-board__verdict">
        <h2>Final Verdict</h2>
        <p>{data.final_solution || "—"}</p>
      </section>
    </div>
  );
}
