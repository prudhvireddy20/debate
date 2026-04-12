import { useCallback, useState } from "react";
import type { DebateListItem, DebateResponse } from "@/lib/types";

type Props = {
  onSelectDebate: (data: DebateResponse) => void;
};

export function RecentChatsSidebar({ onSelectDebate }: Props) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<DebateListItem[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<number | null>(null);

  const fetchList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/debates?limit=40");
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          typeof body.detail === "string" ? body.detail : res.statusText
        );
      }
      setItems(body.debates as DebateListItem[]);
    } catch (e) {
      setItems(null);
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleOpen = () => {
    setOpen((v) => {
      const next = !v;
      if (next && items === null && !loading) {
        void fetchList();
      }
      return next;
    });
  };

  const openDebate = async (id: number) => {
    setLoadingId(id);
    setError(null);
    try {
      const res = await fetch(`/api/debates/${id}`);
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          typeof body.detail === "string" ? body.detail : res.statusText
        );
      }
      onSelectDebate(body as DebateResponse);
      setOpen(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to open");
    } finally {
      setLoadingId(null);
    }
  };

  const formatWhen = (iso: string) => {
    try {
      const d = new Date(iso);
      return d.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  };

  const truncate = (s: string, n: number) =>
    s.length <= n ? s : `${s.slice(0, n - 1)}…`;

  return (
    <aside className={`recent-sidebar ${open ? "recent-sidebar--open" : ""}`}>
      <button
        type="button"
        className="recent-sidebar__toggle"
        onClick={toggleOpen}
        aria-expanded={open}
        title={open ? "Hide recent chats" : "Recent debate chats"}
      >
        <span className="recent-sidebar__toggle-icon" aria-hidden>
          ≡
        </span>
        <span className="recent-sidebar__toggle-text">Recent</span>
      </button>

      {open ? (
        <div className="recent-sidebar__panel">
          <div className="recent-sidebar__head">
            <h2>Recent chats</h2>
            <button
              type="button"
              className="recent-sidebar__refresh"
              onClick={() => void fetchList()}
              disabled={loading}
            >
              {loading ? "…" : "Refresh"}
            </button>
          </div>

          {error ? (
            <p className="recent-sidebar__err" role="alert">
              {error}
            </p>
          ) : null}

          <ul className="recent-sidebar__list">
            {items && items.length === 0 ? (
              <li className="recent-sidebar__empty">No saved debates yet.</li>
            ) : null}
            {items?.map((it) => (
              <li key={it.id}>
                <button
                  type="button"
                  className="recent-sidebar__item"
                  onClick={() => void openDebate(it.id)}
                  disabled={loadingId === it.id}
                >
                  <span className="recent-sidebar__item-meta">
                    #{it.id} · {formatWhen(it.created_at)}
                  </span>
                  <span className="recent-sidebar__item-topic">
                    {truncate(it.topic, 100)}
                  </span>
                  <span className="recent-sidebar__item-sub">
                    {it.framework} · {it.provider}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </aside>
  );
}
