import { RoleColumn } from "./RoleColumn";
import type { DebateResponse } from "@/lib/types";
import { groupTurnsByRole } from "@/lib/groupTurns";

export function DebateBoard({ data }: { data: DebateResponse }) {
  const slots = groupTurnsByRole(data.turns);

  return (
    <div className="debate-board">
      <section className="debate-board__topic">
        <span className="debate-board__topic-label">Topic</span>
        <h1>{data.topic}</h1>
      </section>

      <div className="debate-board__grid">
        {slots.map((slot) => (
          <RoleColumn key={slot.role} slot={slot} />
        ))}
      </div>

      <section className="debate-board__verdict">
        <h2>Final solution</h2>
        <p>{data.final_solution || "—"}</p>
      </section>
    </div>
  );
}
