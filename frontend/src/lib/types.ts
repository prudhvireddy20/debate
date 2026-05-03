export type DebateTurn = {
  round: string;
  agent: string;
  content: string;
  improvement: string;
  issues: string[];
};

/** Core API shape; optional fields when loaded from history or after save. */
export type DebateResponse = {
  topic: string;
  turns: DebateTurn[];
  final_solution: string;
  rag_context?: string;
  user_qna?: Array<Record<string, string>>;
  record_id?: number;
  saved_at?: string;
  saved_framework?: string;
  saved_provider?: string;
  saved_topic?: string;
};

export type DebateListItem = {
  id: number;
  created_at: string;
  topic: string;
  framework: string;
  provider: string;
};

export const ROLE_ORDER = [
  "Ideator",
  "Opposer",
  "Market Analyst",
  "Ideator Defense",
  "Judge",
] as const;

export type RoleId = (typeof ROLE_ORDER)[number];
