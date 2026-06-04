import type { CSSProperties } from "react";
import type { DebateTurn, RoleId } from "@/lib/types";
import type { RoleSlot } from "@/lib/groupTurns";

const ROLE_COLORS: Record<RoleId, string> = {
  Ideator: "#F59E0B",
  Opposer: "#EF4444",
  "Market Analyst": "#3B82F6",
  "Ideator Defense": "#10B981",
  Judge: "#A855F7",
};

const ROLE_EMOJI: Record<RoleId, string> = {
  Ideator: "💡",
  Opposer: "⚔️",
  "Market Analyst": "📊",
  "Ideator Defense": "🛡️",
  Judge: "⚖️",
};

function TurnBlock({
  turn,
  color,
}: {
  turn: DebateTurn;
  color: string;
}) {
  return (
    <div
      className="turn-block"
      style={{
        borderLeftColor: color,
      }}
    >
      <p className="turn-block__content">{turn.content}</p>
      {turn.improvement ? (
        <div className="turn-block__meta">
          <span className="turn-block__meta-key">Focus:</span>
          <span>{turn.improvement}</span>
        </div>
      ) : null}
      {turn.issues.length > 0 ? (
        <ul className="turn-block__issues">
          {turn.issues.map((issue) => (
            <li key={issue}>{issue}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function RoleColumn({ slot }: { slot: RoleSlot }) {
  const color = ROLE_COLORS[slot.role];
  const emoji = ROLE_EMOJI[slot.role];

  return (
    <article
      className="role-column"
      style={{ "--role-accent": color } as CSSProperties}
    >
      <header className="role-column__header">
        <div className="role-column__header-content">
          <span className="role-column__emoji">{emoji}</span>
          <div className="role-column__title">
            <h2>{slot.role}</h2>
          </div>
        </div>
      </header>
      <div className="role-column__body">
        {slot.main ? (
          <TurnBlock turn={slot.main} color={color} />
        ) : (
          <div className="role-column__empty">No data</div>
        )}
      </div>
    </article>
  );
}
