import type { DebateTurn, RoleId } from "./types";
import { ROLE_ORDER } from "./types";

export type RoleSlot = {
  role: RoleId;
  main: DebateTurn | null;
  selfCritique: DebateTurn | null;
};

const CRITIQUE_FOR: Record<string, RoleId> = {
  "Proponent-SelfCritique": "Proponent",
  "Opponent-SelfCritique": "Opponent",
};

export function groupTurnsByRole(turns: DebateTurn[]): RoleSlot[] {
  const slots = new Map<RoleId, RoleSlot>();
  for (const r of ROLE_ORDER) {
    slots.set(r, { role: r, main: null, selfCritique: null });
  }

  for (const t of turns) {
    const target = CRITIQUE_FOR[t.agent];
    if (target) {
      slots.get(target)!.selfCritique = t;
      continue;
    }
    if (ROLE_ORDER.includes(t.agent as RoleId)) {
      slots.get(t.agent as RoleId)!.main = t;
    }
  }

  return ROLE_ORDER.map((r) => slots.get(r)!);
}
