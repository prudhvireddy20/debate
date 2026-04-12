import type { CSSProperties } from "react";
import type { DebateTurn, RoleId } from "@/lib/types";
import type { RoleSlot } from "@/lib/groupTurns";

const ROLE_VARS: Record<RoleId, string> = {
  Proponent: "var(--proponent)",
  Opponent: "var(--opponent)",
  Critic: "var(--critic)",
  Refiner: "var(--refiner)",
  Judge: "var(--judge)",
};

function TurnBlock({
  label,
  turn,
  accent,
  compact,
}: {
  label: string;
  turn: DebateTurn;
  accent: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`turn-block ${compact ? "turn-block--compact" : ""}`}
      style={{ borderColor: accent }}
    >
      <div className="turn-block__label" style={{ color: accent }}>
        {label}
      </div>
      <p className="turn-block__content">{turn.content}</p>
      {turn.improvement ? (
        <div className="turn-block__meta">
          <span className="turn-block__meta-key">Focus</span>
          {turn.improvement}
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
  const accent = ROLE_VARS[slot.role];

  return (
    <article
      className="role-column"
      style={{ "--role-accent": accent } as CSSProperties}
    >
      <header className="role-column__header">
        <h2>{slot.role}</h2>
      </header>
      <div className="role-column__body">
        {slot.main ? (
          <TurnBlock label="Main round" turn={slot.main} accent={accent} />
        ) : (
          <div className="role-column__empty">No data for this role.</div>
        )}
        {slot.selfCritique ? (
          <TurnBlock
            label="Self-critique"
            turn={slot.selfCritique}
            accent="var(--critique)"
            compact
          />
        ) : null}
      </div>
    </article>
  );
}
