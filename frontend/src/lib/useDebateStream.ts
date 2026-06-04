/**
 * React hook for consuming SSE debate stream
 * Usage in a component:
 * 
 * const { turns, thinking, startDebate } = useDebateStream();
 * 
 * <button onClick={() => startDebate("Your debate topic")}>Start</button>
 * {thinking && <p>Agent {thinking} is thinking...</p>}
 * {turns.map((turn) => (
 *   <div key={turn.agent}>
 *     <h3>{turn.agent}</h3>
 *     <pre>{JSON.stringify(turn.content, null, 2)}</pre>
 *   </div>
 * ))}
 */

import { useState, useCallback } from 'react';

export interface Turn {
  round: string;
  agent: string;
  content: any;
  improvement: string;
  issues: string[];
}

export interface DebateResult {
  topic: string;
  turns: Turn[];
  final_solution: string;
  rag_context: string;
  user_qna: any[];
  record_id?: number;
  saved_at?: string;
}

interface UseDebateStreamResult {
  turns: Turn[];
  thinking: string | null;
  error: string | null;
  loading: boolean;
  result: DebateResult | null;
  startDebate: (topic: string, framework?: 'simple' | 'autogen', apiKey?: string) => Promise<void>;
  reset: () => void;
}

export function useDebateStream(): UseDebateStreamResult {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [thinking, setThinking] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DebateResult | null>(null);

  const startDebate = useCallback(
    async (topic: string, framework: 'simple' | 'autogen' = 'simple', apiKey?: string) => {
      setLoading(true);
      setError(null);
      setTurns([]);
      setThinking(null);
      setResult(null);

      try {
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        };

        if (apiKey) {
          headers['Authorization'] = `Bearer ${apiKey}`;
        }

        const res = await fetch('/api/debate/stream', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            topic,
            framework,
            provider: 'auto',
            temperature: 0.3,
            max_tokens: 300,
          }),
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${await res.text()}`);
        }

        const reader = res.body!.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value);
          const lines = buffer.split('\n');

          // Keep the last incomplete line in the buffer
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;

            try {
              const event = JSON.parse(line.slice(6));

              if (event.type === 'thinking') {
                setThinking(event.role);
              } else if (event.type === 'result') {
                setThinking(null);
                setTurns((prev) => [...prev, event.turn]);
              } else if (event.type === 'done') {
                setThinking(null);
                setResult(event.result);
              } else if (event.type === 'error') {
                setError(event.message);
                setThinking(null);
              }
            } catch (parseErr) {
              console.warn('Failed to parse SSE event:', line, parseErr);
            }
          }
        }

        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        setLoading(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    setTurns([]);
    setThinking(null);
    setError(null);
    setLoading(false);
    setResult(null);
  }, []);

  return {
    turns,
    thinking,
    error,
    loading,
    result,
    startDebate,
    reset,
  };
}
