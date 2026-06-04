import { useState, useEffect, useRef } from "react";

const AGENTS = [
  {
    id: "ideator",
    name: "Ideator",
    role: "Idea Generator",
    emoji: "💡",
    color: "#F59E0B",
    bg: "#1C1608",
    accent: "#F59E0B22",
    side: "left",
    tagline: "Proposes bold ideas",
  },
  {
    id: "opposer",
    name: "Opposer",
    role: "Devil's Advocate",
    emoji: "⚔️",
    color: "#EF4444",
    bg: "#1C0808",
    accent: "#EF444422",
    side: "right",
    tagline: "Finds every flaw",
  },
  {
    id: "market",
    name: "Market Analyst",
    role: "Market Strategist",
    emoji: "📊",
    color: "#3B82F6",
    bg: "#080C1C",
    accent: "#3B82F622",
    side: "left",
    tagline: "Validates market fit",
  },
  {
    id: "defense",
    name: "Defender",
    role: "Idea Defender",
    emoji: "🛡️",
    color: "#10B981",
    bg: "#081C10",
    accent: "#10B98122",
    side: "right",
    tagline: "Refines & defends",
  },
  {
    id: "judge",
    name: "Judge",
    role: "Final Arbitrator",
    emoji: "⚖️",
    color: "#A855F7",
    bg: "#100818",
    accent: "#A855F722",
    side: "center",
    tagline: "Delivers the verdict",
  },
];

const SAMPLE_DEBATES = {
  "Should I build a mobile app or web app first?": [
    {
      agent: "ideator",
      text: "Build a Progressive Web App (PWA) first — you get the reach of web AND near-native mobile experience in one shot. Ship faster, iterate based on real data, then decide if a native app is worth the cost.",
      delay: 800,
    },
    {
      agent: "opposer",
      text: "PWAs still lag behind native apps in performance, push notifications, and app store discoverability. You're optimizing for development speed at the expense of user experience from day one.",
      delay: 2400,
    },
    {
      agent: "market",
      text: "Market data shows 85% of mobile time is spent in native apps, but acquisition costs via app stores are 3x higher than web. For B2B SaaS, web-first wins. For consumer products, native app wins.",
      delay: 4000,
    },
    {
      agent: "defense",
      text: "Refining the PWA thesis: start web-first specifically for onboarding and acquisition (SEO, shareability), then build native mobile once you hit 500+ DAUs. This is exactly how Notion and Linear scaled.",
      delay: 5600,
    },
    {
      agent: "judge",
      text: "VERDICT: Web-first wins for 80% of early-stage products. Lower cost, faster iteration, better SEO. Build native mobile only after product-market fit is proven. Exception: camera-heavy or location-heavy apps should go native from day one.",
      delay: 7200,
    },
  ],
  "Should I hire a developer or use no-code?": [
    {
      agent: "ideator",
      text: "Use no-code (Bubble, Webflow, Framer) to launch your MVP in 2 weeks. Validate the idea, get first 100 users and revenue proof, THEN hire a developer to rebuild it properly.",
      delay: 800,
    },
    {
      agent: "opposer",
      text: "No-code creates technical debt traps. When you hit scale or need custom logic, you're stuck. Rebuilding from scratch costs 5x more than building right the first time. You're delaying the inevitable.",
      delay: 2400,
    },
    {
      agent: "market",
      text: "No-code tools have raised $4B+ in VC and power thousands of $1M+ businesses. Zapier, built on no-code principles, hit $140M ARR. The 'technical debt' argument is overblown for pre-PMF startups.",
      delay: 4000,
    },
    {
      agent: "defense",
      text: "The real answer depends on your runway. Under 6 months? No-code immediately. Over 12 months? Hire a developer now. Between 6-12 months? No-code for frontend, hire a backend dev part-time.",
      delay: 5600,
    },
    {
      agent: "judge",
      text: "VERDICT: No-code wins for validation phase (0-100 users). Hire a developer at Series A equivalent or when no-code becomes the bottleneck — whichever comes first. Don't over-engineer before you have signal.",
      delay: 7200,
    },
  ],
};

const QUESTIONS = Object.keys(SAMPLE_DEBATES);

function TypingIndicator({ agent }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "10px 14px",
        background: agent.accent,
        border: `1px solid ${agent.color}33`,
        borderRadius: "12px",
        width: "fit-content",
      }}
    >
      <span style={{ fontSize: "14px" }}>{agent.emoji}</span>
      <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: agent.color,
              animation: "bounce 1.2s infinite",
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
      <span
        style={{ fontSize: "11px", color: agent.color, fontFamily: "monospace" }}
      >
        {agent.name} is thinking...
      </span>
    </div>
  );
}

function AgentBubble({ message, agent, isNew }) {
  const isCenter = agent.side === "center";
  const isRight = agent.side === "right";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isCenter ? "center" : isRight ? "flex-end" : "flex-start",
        animation: isNew ? "slideIn 0.4s ease-out" : "none",
        marginBottom: "6px",
      }}
    >
      {/* Agent label */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          marginBottom: "6px",
          flexDirection: isRight ? "row-reverse" : "row",
        }}
      >
        <div
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${agent.color}33, ${agent.color}11)`,
            border: `1.5px solid ${agent.color}66`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "13px",
          }}
        >
          {agent.emoji}
        </div>
        <div>
          <span
            style={{
              fontSize: "11px",
              fontWeight: "700",
              color: agent.color,
              fontFamily: "'Space Mono', monospace",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            {agent.name}
          </span>
          <span
            style={{
              fontSize: "10px",
              color: "#555",
              marginLeft: "6px",
              fontFamily: "monospace",
            }}
          >
            {agent.role}
          </span>
        </div>
      </div>

      {/* Bubble */}
      <div
        style={{
          maxWidth: isCenter ? "80%" : "72%",
          padding: "14px 18px",
          background: isCenter
            ? `linear-gradient(135deg, ${agent.color}18, ${agent.color}08)`
            : agent.accent,
          border: `1px solid ${agent.color}${isCenter ? "55" : "33"}`,
          borderRadius: isCenter
            ? "16px"
            : isRight
            ? "16px 4px 16px 16px"
            : "4px 16px 16px 16px",
          boxShadow: isCenter ? `0 0 30px ${agent.color}22` : "none",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "13.5px",
            lineHeight: "1.7",
            color: isCenter ? agent.color : "#D4D4D4",
            fontFamily: isCenter ? "'Space Mono', monospace" : "'Lora', serif",
            fontWeight: isCenter ? "600" : "400",
          }}
        >
          {message.text}
        </p>
      </div>
    </div>
  );
}

function AgentCard({ agent, isActive, hasSpoken }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "4px",
        padding: "10px 8px",
        borderRadius: "12px",
        background: isActive
          ? `radial-gradient(ellipse, ${agent.color}20, transparent)`
          : "transparent",
        border: `1px solid ${isActive ? agent.color + "55" : "#1f1f1f"}`,
        transition: "all 0.3s ease",
        minWidth: "70px",
        position: "relative",
      }}
    >
      {hasSpoken && (
        <div
          style={{
            position: "absolute",
            top: "6px",
            right: "6px",
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: agent.color,
            boxShadow: `0 0 6px ${agent.color}`,
          }}
        />
      )}
      <div
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${agent.color}33, ${agent.color}11)`,
          border: `2px solid ${isActive ? agent.color : agent.color + "44"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "16px",
          boxShadow: isActive ? `0 0 16px ${agent.color}55` : "none",
          transition: "all 0.3s ease",
          animation: isActive ? "pulse 1.5s infinite" : "none",
        }}
      >
        {agent.emoji}
      </div>
      <span
        style={{
          fontSize: "9px",
          color: isActive ? agent.color : "#555",
          fontFamily: "monospace",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          transition: "color 0.3s",
          textAlign: "center",
        }}
      >
        {agent.name}
      </span>
    </div>
  );
}

export default function DebateArena() {
  const [topic, setTopic] = useState("");
  const [messages, setMessages] = useState([]);
  const [typingAgent, setTypingAgent] = useState(null);
  const [isDebating, setIsDebating] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [spokenAgents, setSpokenAgents] = useState(new Set());
  const [activeAgent, setActiveAgent] = useState(null);
  const chatRef = useRef(null);
  const timeoutsRef = useRef([]);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, typingAgent]);

  const clearTimeouts = () => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  };

  const startDebate = () => {
    if (!topic.trim()) return;
    clearTimeouts();
    setMessages([]);
    setSpokenAgents(new Set());
    setActiveAgent(null);
    setTypingAgent(null);
    setIsDone(false);
    setIsDebating(true);

    const script =
      SAMPLE_DEBATES[topic] ||
      SAMPLE_DEBATES["Should I build a mobile app or web app first?"];

    script.forEach((item, idx) => {
      const agent = AGENTS.find((a) => a.id === item.agent);

      // Show typing indicator
      const t1 = setTimeout(() => {
        setTypingAgent(agent);
        setActiveAgent(agent.id);
      }, item.delay);

      // Show message
      const t2 = setTimeout(() => {
        setTypingAgent(null);
        setMessages((prev) => [
          ...prev,
          { ...item, agent, isNew: true },
        ]);
        setSpokenAgents((prev) => new Set([...prev, agent.id]));
        if (idx === script.length - 1) {
          setIsDebating(false);
          setIsDone(true);
          setActiveAgent(null);
        }
      }, item.delay + 1400);

      timeoutsRef.current.push(t1, t2);
    });
  };

  const reset = () => {
    clearTimeouts();
    setMessages([]);
    setTypingAgent(null);
    setIsDebating(false);
    setIsDone(false);
    setSpokenAgents(new Set());
    setActiveAgent(null);
    setTopic("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#080808",
        color: "#E5E5E5",
        fontFamily: "'Lora', serif",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');
        
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-5px); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 12px var(--c); }
          50% { box-shadow: 0 0 24px var(--c); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes glow {
          0%, 100% { text-shadow: 0 0 10px #A855F755; }
          50% { text-shadow: 0 0 25px #A855F7aa; }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
        textarea:focus { outline: none; }
        button:hover { filter: brightness(1.15); }
        button:active { transform: scale(0.97); }
      `}</style>

      {/* Header */}
      <div
        style={{
          padding: "20px 28px 16px",
          borderBottom: "1px solid #1a1a1a",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#0a0a0a",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "18px",
              fontFamily: "'Space Mono', monospace",
              fontWeight: "700",
              color: "#fff",
              letterSpacing: "-0.02em",
            }}
          >
            ⚔️ DEBATE ARENA
          </h1>
          <p
            style={{
              margin: "2px 0 0",
              fontSize: "11px",
              color: "#444",
              fontFamily: "monospace",
            }}
          >
            5 AI agents. 1 verdict. No fluff.
          </p>
        </div>

        {/* Agent roster */}
        <div style={{ display: "flex", gap: "6px" }}>
          {AGENTS.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              isActive={activeAgent === agent.id}
              hasSpoken={spokenAgents.has(agent.id)}
            />
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div
        ref={chatRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "24px 28px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          minHeight: 0,
          maxHeight: "calc(100vh - 220px)",
        }}
      >
        {messages.length === 0 && !isDebating && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
              gap: "20px",
              padding: "40px 0",
              animation: "fadeIn 0.6s ease",
            }}
          >
            <div
              style={{
                fontSize: "48px",
                filter: "drop-shadow(0 0 20px #ffffff22)",
              }}
            >
              ⚔️
            </div>
            <div style={{ textAlign: "center" }}>
              <p
                style={{
                  margin: "0 0 6px",
                  fontSize: "20px",
                  color: "#fff",
                  fontFamily: "'Space Mono', monospace",
                  fontWeight: "700",
                }}
              >
                Ask anything.
              </p>
              <p style={{ margin: 0, fontSize: "13px", color: "#444" }}>
                5 specialists will debate it and deliver a verdict.
              </p>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                justifyContent: "center",
                maxWidth: "500px",
              }}
            >
              {QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => setTopic(q)}
                  style={{
                    padding: "8px 14px",
                    background: "#111",
                    border: "1px solid #252525",
                    borderRadius: "20px",
                    color: "#888",
                    fontSize: "11px",
                    cursor: "pointer",
                    fontFamily: "monospace",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = "#444";
                    e.target.style.color = "#ccc";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = "#252525";
                    e.target.style.color = "#888";
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <AgentBubble
            key={i}
            message={msg}
            agent={msg.agent}
            isNew={msg.isNew}
          />
        ))}

        {typingAgent && <TypingIndicator agent={typingAgent} />}

        {isDone && (
          <div
            style={{
              textAlign: "center",
              padding: "16px",
              animation: "fadeIn 0.8s ease",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                color: "#A855F7",
                fontFamily: "monospace",
                animation: "glow 2s infinite",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
              }}
            >
              ✦ Debate concluded ✦
            </span>
          </div>
        )}
      </div>

      {/* Input */}
      <div
        style={{
          padding: "16px 28px 24px",
          borderTop: "1px solid #1a1a1a",
          background: "#0a0a0a",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "flex-end",
            background: "#111",
            border: `1px solid ${isDebating ? "#333" : "#252525"}`,
            borderRadius: "14px",
            padding: "12px 14px",
            transition: "border-color 0.3s",
          }}
          onFocus={() => {}}
        >
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Type your question or business decision..."
            disabled={isDebating}
            rows={2}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              color: "#E5E5E5",
              fontSize: "13.5px",
              fontFamily: "'Lora', serif",
              resize: "none",
              lineHeight: "1.6",
              opacity: isDebating ? 0.4 : 1,
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (!isDebating && topic.trim()) startDebate();
              }
            }}
          />
          <div style={{ display: "flex", gap: "8px" }}>
            {(isDebating || isDone) && (
              <button
                onClick={reset}
                style={{
                  padding: "8px 14px",
                  background: "#1a1a1a",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  color: "#888",
                  fontSize: "11px",
                  cursor: "pointer",
                  fontFamily: "monospace",
                  transition: "all 0.2s",
                }}
              >
                Reset
              </button>
            )}
            <button
              onClick={startDebate}
              disabled={isDebating || !topic.trim()}
              style={{
                padding: "8px 20px",
                background: isDebating
                  ? "#1a1a1a"
                  : topic.trim()
                  ? "linear-gradient(135deg, #A855F7, #7C3AED)"
                  : "#1a1a1a",
                border: "none",
                borderRadius: "8px",
                color: isDebating || !topic.trim() ? "#444" : "#fff",
                fontSize: "12px",
                fontWeight: "700",
                cursor: isDebating || !topic.trim() ? "not-allowed" : "pointer",
                fontFamily: "'Space Mono', monospace",
                transition: "all 0.2s",
                boxShadow:
                  !isDebating && topic.trim()
                    ? "0 0 20px #A855F744"
                    : "none",
              }}
            >
              {isDebating ? "Debating..." : "DEBATE →"}
            </button>
          </div>
        </div>
        <p
          style={{
            margin: "8px 0 0",
            fontSize: "10px",
            color: "#333",
            fontFamily: "monospace",
            textAlign: "center",
          }}
        >
          Enter to debate · Shift+Enter for new line · Connect to your API to debate any topic
        </p>
      </div>
    </div>
  );
}
