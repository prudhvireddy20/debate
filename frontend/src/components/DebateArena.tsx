import { useState, useEffect, useRef } from "react";

// ── SVG Human Avatars ─────────────────────────────────────────────────────────
const AvatarIdeator = ({ size = 64, glow }: { size?: number; glow?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    {glow && <circle cx="32" cy="32" r="30" fill="#F59E0B18" />}
    <rect x="27" y="44" width="10" height="10" rx="3" fill="#FBBF6A" />
    <ellipse cx="32" cy="28" rx="16" ry="18" fill="#FCD89A" />
    <ellipse cx="32" cy="13" rx="16" ry="8" fill="#92400E" />
    <rect x="16" y="13" width="5" height="12" rx="2" fill="#92400E" />
    <rect x="43" y="13" width="5" height="12" rx="2" fill="#92400E" />
    <ellipse cx="25" cy="27" rx="3" ry="3.5" fill="#fff" />
    <ellipse cx="39" cy="27" rx="3" ry="3.5" fill="#fff" />
    <circle cx="26" cy="28" r="1.8" fill="#1a1a1a" />
    <circle cx="40" cy="28" r="1.8" fill="#1a1a1a" />
    <circle cx="26.6" cy="27.2" r="0.7" fill="#fff" />
    <circle cx="40.6" cy="27.2" r="0.7" fill="#fff" />
    <path d="M25 35 Q32 41 39 35" stroke="#C07A40" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M22 23 Q25 21 28 23" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M36 23 Q39 21 42 23" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <circle cx="32" cy="7" r="5" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1" />
    <path d="M30 10 L30 13 L34 13 L34 10" stroke="#F59E0B" strokeWidth="1" fill="#FDE68A" />
  </svg>
);

const AvatarOpposer = ({ size = 64, glow }: { size?: number; glow?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    {glow && <circle cx="32" cy="32" r="30" fill="#EF444418" />}
    <rect x="27" y="44" width="10" height="10" rx="3" fill="#F5A89A" />
    <ellipse cx="32" cy="28" rx="16" ry="18" fill="#FECACA" />
    <path d="M16 20 Q18 8 32 10 Q46 8 48 20 Q44 12 32 14 Q20 12 16 20Z" fill="#1C1C1C" />
    <rect x="16" y="18" width="4" height="8" rx="1" fill="#1C1C1C" />
    <rect x="44" y="18" width="4" height="8" rx="1" fill="#1C1C1C" />
    <ellipse cx="25" cy="27" rx="3" ry="2.5" fill="#fff" />
    <ellipse cx="39" cy="27" rx="3" ry="2.5" fill="#fff" />
    <circle cx="25.5" cy="27.5" r="2" fill="#1a1a1a" />
    <circle cx="39.5" cy="27.5" r="2" fill="#1a1a1a" />
    <circle cx="26" cy="27" r="0.7" fill="#fff" />
    <circle cx="40" cy="27" r="0.7" fill="#fff" />
    <path d="M25 37 Q32 33 39 37" stroke="#C87070" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M22 22 Q25 25 28 22" stroke="#1C1C1C" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M36 22 Q39 25 42 22" stroke="#1C1C1C" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M29 6 L35 12 M35 6 L29 12" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const AvatarMarket = ({ size = 64, glow }: { size?: number; glow?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    {glow && <circle cx="32" cy="32" r="30" fill="#3B82F618" />}
    <rect x="27" y="44" width="10" height="10" rx="3" fill="#93C5FD" />
    <ellipse cx="32" cy="28" rx="16" ry="18" fill="#DBEAFE" />
    <ellipse cx="32" cy="13" rx="16" ry="8" fill="#374151" />
    <path d="M16 14 Q20 10 32 11 L32 16 Q20 16 16 14Z" fill="#374151" />
    <rect x="16" y="13" width="4" height="10" rx="1" fill="#374151" />
    <rect x="19" y="24" width="10" height="8" rx="3" stroke="#3B82F6" strokeWidth="1.5" fill="#3B82F611" />
    <rect x="35" y="24" width="10" height="8" rx="3" stroke="#3B82F6" strokeWidth="1.5" fill="#3B82F611" />
    <line x1="29" y1="28" x2="35" y2="28" stroke="#3B82F6" strokeWidth="1.5" />
    <line x1="17" y1="27" x2="19" y2="26" stroke="#3B82F6" strokeWidth="1.5" />
    <line x1="45" y1="26" x2="47" y2="27" stroke="#3B82F6" strokeWidth="1.5" />
    <circle cx="24" cy="28" r="1.5" fill="#1a1a1a" />
    <circle cx="40" cy="28" r="1.5" fill="#1a1a1a" />
    <path d="M27 36 Q32 38 37 36" stroke="#93A3B8" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M20 22 Q24 21 28 22" stroke="#374151" strokeWidth="1.5" fill="none" />
    <path d="M36 22 Q40 21 44 22" stroke="#374151" strokeWidth="1.5" fill="none" />
    <rect x="26" y="3" width="12" height="9" rx="2" fill="#3B82F6" opacity="0.8" />
    <path d="M28 10 L30 7 L32 9 L35 5" stroke="#fff" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AvatarDefender = ({ size = 64, glow }: { size?: number; glow?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    {glow && <circle cx="32" cy="32" r="30" fill="#10B98118" />}
    <rect x="27" y="44" width="10" height="10" rx="3" fill="#6EE7B7" />
    <ellipse cx="32" cy="28" rx="17" ry="18" fill="#A7F3D0" />
    <ellipse cx="32" cy="34" rx="14" ry="10" fill="#A7F3D0" />
    <circle cx="20" cy="16" r="7" fill="#065F46" />
    <circle cx="28" cy="11" r="7" fill="#065F46" />
    <circle cx="36" cy="11" r="7" fill="#065F46" />
    <circle cx="44" cy="16" r="7" fill="#065F46" />
    <rect x="16" y="16" width="32" height="8" fill="#065F46" />
    <ellipse cx="25" cy="27" rx="3.5" ry="3" fill="#fff" />
    <ellipse cx="39" cy="27" rx="3.5" ry="3" fill="#fff" />
    <circle cx="26" cy="27.5" r="2" fill="#1a1a1a" />
    <circle cx="40" cy="27.5" r="2" fill="#1a1a1a" />
    <circle cx="26.6" cy="26.8" r="0.7" fill="#fff" />
    <circle cx="40.6" cy="26.8" r="0.7" fill="#fff" />
    <path d="M24 35 Q32 42 40 35" stroke="#059669" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M21 23 L28 22" stroke="#065F46" strokeWidth="2" strokeLinecap="round" />
    <path d="M36 22 L43 23" stroke="#065F46" strokeWidth="2" strokeLinecap="round" />
    <path d="M29 3 L35 3 L37 9 L32 12 L27 9 Z" fill="#10B981" stroke="#059669" strokeWidth="1" />
    <path d="M30 6 L34 6 M32 5 L32 10" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

const AvatarJudge = ({ size = 64, glow }: { size?: number; glow?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    {glow && <circle cx="32" cy="32" r="30" fill="#A855F718" />}
    <rect x="27" y="44" width="10" height="10" rx="3" fill="#D8B4FE" />
    <ellipse cx="32" cy="29" rx="15" ry="17" fill="#EDE9FE" />
    <ellipse cx="32" cy="14" rx="18" ry="10" fill="#F5F3FF" />
    <ellipse cx="17" cy="22" rx="5" ry="10" fill="#F5F3FF" />
    <ellipse cx="47" cy="22" rx="5" ry="10" fill="#F5F3FF" />
    <ellipse cx="32" cy="14" rx="16" ry="8" fill="#E0D7FF" />
    <ellipse cx="25" cy="28" rx="3" ry="3.5" fill="#fff" />
    <ellipse cx="39" cy="28" rx="3" ry="3.5" fill="#fff" />
    <circle cx="25.5" cy="28.5" r="2" fill="#2D1B69" />
    <circle cx="39.5" cy="28.5" r="2" fill="#2D1B69" />
    <circle cx="26" cy="27.8" r="0.7" fill="#fff" />
    <circle cx="40" cy="27.8" r="0.7" fill="#fff" />
    <path d="M26 37 Q32 40 38 37" stroke="#9D77C4" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M22 24 Q25 22.5 28 24" stroke="#6D28D9" strokeWidth="1.5" fill="none" />
    <path d="M36 24 Q39 22.5 42 24" stroke="#6D28D9" strokeWidth="1.5" fill="none" />
    <rect x="27" y="3" width="10" height="5" rx="2" fill="#7C3AED" />
    <rect x="30.5" y="7" width="3" height="6" rx="1" fill="#A855F7" />
  </svg>
);

interface Agent {
  id: string;
  name: string;
  role: string;
  color: string;
  accent: string;
  side: "left" | "right" | "center";
  tagline: string;
}

interface Message {
  agent: Agent;
  text: string;
}

interface DebateItem {
  agent: string;
  delay: number;
  text: string;
}

const AVATAR_MAP: Record<string, React.ComponentType<{ size?: number; glow?: boolean }>> = {
  ideator: AvatarIdeator,
  opposer: AvatarOpposer,
  market: AvatarMarket,
  defense: AvatarDefender,
  judge: AvatarJudge,
};

const AGENTS: Agent[] = [
  { id: "ideator", name: "Ideator", role: "Idea Generator", color: "#F59E0B", accent: "#F59E0B1a", side: "left", tagline: "Proposes bold ideas" },
  { id: "opposer", name: "Opposer", role: "Devil's Advocate", color: "#EF4444", accent: "#EF44441a", side: "right", tagline: "Finds every flaw" },
  { id: "market", name: "Market Analyst", role: "Market Strategist", color: "#3B82F6", accent: "#3B82F61a", side: "left", tagline: "Validates market fit" },
  { id: "defense", name: "Defender", role: "Idea Defender", color: "#10B981", accent: "#10B9811a", side: "right", tagline: "Refines & defends" },
  { id: "judge", name: "Judge", role: "Final Arbitrator", color: "#A855F7", accent: "#A855F71a", side: "center", tagline: "Delivers the verdict" },
];

const DEBATES: Record<string, DebateItem[]> = {
  "Should I build a mobile app or web app first?": [
    { agent: "ideator", delay: 600, text: "Build a Progressive Web App (PWA) first — you get the reach of web AND near-native mobile experience in one shot. Ship faster, iterate on real data, then decide if native is worth the investment." },
    { agent: "opposer", delay: 2800, text: "PWAs still lag behind native in performance, push notifications, and App Store discoverability. You're trading user experience for dev convenience. Day-one users will notice." },
    { agent: "market", delay: 5000, text: "Market data shows 85% of mobile time is spent in native apps — but B2B SaaS users almost exclusively use web. Your target segment defines the answer more than any technical argument." },
    { agent: "defense", delay: 7200, text: "Refining: start web-first for acquisition and onboarding (SEO, shareability, zero install friction), then build native after 500 DAUs. That's exactly how Notion and Linear scaled." },
    { agent: "judge", delay: 9400, text: "VERDICT: Web-first wins for 80% of early-stage products. Lower cost, faster iteration, better SEO. Go native only after product-market fit is proven. Exception: camera-heavy or GPS-heavy apps should start native." },
  ],
  "Should I hire a developer or use no-code?": [
    { agent: "ideator", delay: 600, text: "Use no-code to launch your MVP in 2 weeks flat. Validate the idea, land your first 100 users, prove revenue — THEN hire a developer to rebuild it properly with a real foundation." },
    { agent: "opposer", delay: 2800, text: "No-code creates technical debt traps. When you hit scale or need custom logic, you're boxed in. Rebuilding from scratch costs 5× more than building right the first time." },
    { agent: "market", delay: 5000, text: "No-code tools have powered thousands of $1M+ businesses. Zapier hit $140M ARR. The 'technical debt' argument is massively overblown for pre-PMF startups still searching for signal." },
    { agent: "defense", delay: 7200, text: "Real frame: runway. Under 6 months? No-code immediately. Over 12 months? Hire a developer now. Between 6–12 months? No-code frontend + part-time backend developer." },
    { agent: "judge", delay: 9400, text: "VERDICT: No-code wins for validation (0–100 users). Hire a developer when no-code becomes the bottleneck or at funding — whichever comes first. Don't over-engineer before you have signal." },
  ],
};

const QUESTIONS = Object.keys(DEBATES);

const THOUGHTS: Record<string, string[]> = {
  ideator: ["Connecting the dots…", "What if we tried…", "Bold idea incoming ✦"],
  opposer: ["Wait, but what about…", "I see a flaw here…", "Counter-argument loading ⚡"],
  market: ["Checking market signals…", "The data suggests…", "Validating the thesis 📊"],
  defense: ["Absorbing all arguments…", "Refining the idea…", "Building the case 🛡️"],
  judge: ["Weighing all perspectives…", "Processing arguments…", "Forming the verdict ⚖️"],
};

function ThoughtCycle({ lines, color }: { lines: string[]; color: string }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % lines.length), 1100);
    return () => clearInterval(t);
  }, [lines.length]);
  return <span style={{ color }}>{lines[idx]}</span>;
}

function ThoughtBubble({ agent }: { agent: Agent }) {
  return (
    <div style={{
      position: "absolute", top: "-54px", left: "50%",
      transform: "translateX(-50%)", zIndex: 20,
      background: "#0f0f0f", border: `1px solid ${agent.color}55`,
      borderRadius: "10px", padding: "7px 13px", whiteSpace: "nowrap",
      fontSize: "10px", fontFamily: "'Space Mono', monospace",
      boxShadow: `0 0 16px ${agent.color}33`,
      animation: "thoughtPop 0.35s cubic-bezier(0.34,1.56,0.64,1) both",
    }}>
      <ThoughtCycle lines={THOUGHTS[agent.id]} color={agent.color} />
      <div style={{
        position: "absolute", bottom: "-5px", left: "50%",
        transform: "translateX(-50%) rotate(45deg)",
        width: "9px", height: "9px", background: "#0f0f0f",
        borderRight: `1px solid ${agent.color}55`,
        borderBottom: `1px solid ${agent.color}55`,
      }} />
    </div>
  );
}

function StageAvatar({ agent, isActive, hasSpoken }: { agent: Agent; isActive: boolean; hasSpoken: boolean }) {
  const Av = AVATAR_MAP[agent.id];
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      gap: "5px", position: "relative", cursor: "default",
      transition: "transform 0.45s cubic-bezier(0.34,1.56,0.64,1)",
      transform: isActive ? "translateY(-20px) scale(1.18)" : "translateY(0) scale(1)",
      zIndex: isActive ? 10 : 1,
    }}>
      {isActive && <ThoughtBubble agent={agent} />}
      {isActive && (
        <div style={{
          position: "absolute", bottom: "-10px", left: "50%",
          transform: "translateX(-50%)",
          width: "90px", height: "18px",
          background: `radial-gradient(ellipse, ${agent.color}66, transparent)`,
          filter: "blur(8px)", borderRadius: "50%", zIndex: -1,
        }} />
      )}
      <div style={{
        width: "58px", height: "58px", borderRadius: "50%",
        background: isActive
          ? `radial-gradient(circle, ${agent.color}28, ${agent.color}08)`
          : "#0d0d0d",
        border: `2px solid ${isActive ? agent.color : hasSpoken ? agent.color + "44" : "#1a1a1a"}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden", position: "relative",
        boxShadow: isActive ? `0 0 28px ${agent.color}77, 0 0 60px ${agent.color}22` : "none",
        transition: "all 0.4s ease",
      }}>
        <Av size={52} glow={isActive} />
        {isActive && (
          <div style={{
            position: "absolute", inset: "-3px", borderRadius: "50%",
            border: `2px solid ${agent.color}`,
            animation: "ringOut 1.6s ease-out infinite",
          }} />
        )}
      </div>
      <span style={{
        fontSize: "9px", fontFamily: "'Space Mono', monospace",
        textTransform: "uppercase", letterSpacing: "0.07em",
        color: isActive ? agent.color : hasSpoken ? agent.color + "88" : "#2a2a2a",
        transition: "color 0.3s",
      }}>{agent.name}</span>
      {hasSpoken && !isActive && (
        <div style={{
          width: "5px", height: "5px", borderRadius: "50%",
          background: agent.color, boxShadow: `0 0 6px ${agent.color}`,
        }} />
      )}
    </div>
  );
}

function ChatBubble({ msg }: { msg: Message }) {
  const { agent, text } = msg;
  const isRight = agent.side === "right";
  const isCenter = agent.side === "center";
  const Av = AVATAR_MAP[agent.id];

  return (
    <div style={{
      display: "flex",
      flexDirection: isCenter ? "column" : isRight ? "row-reverse" : "row",
      alignItems: isCenter ? "center" : "flex-end",
      gap: "10px",
      animation: "bubbleIn 0.5s cubic-bezier(0.34,1.56,0.64,1) both",
    }}>
      {!isCenter && (
        <div style={{
          width: "38px", height: "38px", borderRadius: "50%", flexShrink: 0,
          background: `radial-gradient(circle, ${agent.color}22, transparent)`,
          border: `1.5px solid ${agent.color}55`,
          display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden",
        }}>
          <Av size={34} />
        </div>
      )}

      <div style={{
        display: "flex", flexDirection: "column",
        alignItems: isCenter ? "center" : isRight ? "flex-end" : "flex-start",
        maxWidth: isCenter ? "76%" : "68%", gap: "4px",
      }}>
        <span style={{
          fontSize: "10px", fontFamily: "'Space Mono', monospace",
          color: agent.color, textTransform: "uppercase",
          letterSpacing: "0.08em", fontWeight: "700",
        }}>
          {agent.name}
          <span style={{ color: "#383838", fontWeight: "400", marginLeft: "6px" }}>{agent.role}</span>
        </span>

        <div style={{
          padding: isCenter ? "16px 22px" : "12px 16px",
          background: isCenter
            ? `linear-gradient(135deg, ${agent.color}18, ${agent.color}07)`
            : agent.accent,
          border: `1px solid ${agent.color}${isCenter ? "55" : "28"}`,
          borderRadius: isCenter ? "16px" : isRight ? "16px 3px 16px 16px" : "3px 16px 16px 16px",
          boxShadow: isCenter ? `0 0 36px ${agent.color}28` : "none",
        }}>
          <p style={{
            margin: 0, fontSize: "13px", lineHeight: "1.78",
            color: isCenter ? agent.color : "#CFCFCF",
            fontFamily: isCenter ? "'Space Mono', monospace" : "'Lora', serif",
            fontWeight: isCenter ? "600" : "400",
          }}>{text}</p>
        </div>
      </div>

      {isCenter && (
        <div style={{
          width: "44px", height: "44px", borderRadius: "50%", order: -1,
          background: `radial-gradient(circle, ${agent.color}28, transparent)`,
          border: `2px solid ${agent.color}77`,
          display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden", marginTop: "8px",
          boxShadow: `0 0 28px ${agent.color}55`,
        }}>
          <Av size={40} />
        </div>
      )}
    </div>
  );
}

function TypingRow({ agent }: { agent: Agent }) {
  const isRight = agent.side === "right";
  const Av = AVATAR_MAP[agent.id];
  return (
    <div style={{
      display: "flex", flexDirection: isRight ? "row-reverse" : "row",
      alignItems: "center", gap: "10px",
      animation: "bubbleIn 0.35s ease both",
    }}>
      <div style={{
        width: "38px", height: "38px", borderRadius: "50%", flexShrink: 0,
        background: `radial-gradient(circle, ${agent.color}22, transparent)`,
        border: `1.5px solid ${agent.color}66`,
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden", boxShadow: `0 0 14px ${agent.color}44`,
      }}>
        <Av size={34} />
      </div>
      <div style={{
        padding: "10px 16px", background: agent.accent,
        border: `1px solid ${agent.color}28`,
        borderRadius: isRight ? "16px 3px 16px 16px" : "3px 16px 16px 16px",
        display: "flex", alignItems: "center", gap: "5px",
      }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: "7px", height: "7px", borderRadius: "50%",
            background: agent.color,
            animation: "dotBounce 1.2s infinite",
            animationDelay: `${i * 0.2}s`,
          }} />
        ))}
      </div>
    </div>
  );
}

export function DebateArena() {
  const [topic, setTopic] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingAgent, setTypingAgent] = useState<Agent | null>(null);
  const [activeAgent, setActiveAgent] = useState<string | null>(null);
  const [isDebating, setIsDebating] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [spoken, setSpoken] = useState(new Set<string>());
  const chatRef = useRef<HTMLDivElement>(null);
  const timers = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, typingAgent]);

  const clearT = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const startDebate = () => {
    if (!topic.trim() || isDebating) return;
    clearT();
    setMessages([]);
    setSpoken(new Set());
    setActiveAgent(null);
    setTypingAgent(null);
    setIsDone(false);
    setIsDebating(true);

    const script = DEBATES[topic] || DEBATES[QUESTIONS[0]];
    script.forEach((item, idx) => {
      const agent = AGENTS.find(a => a.id === item.agent);
      if (!agent) return;

      timers.current.push(
        setTimeout(() => {
          setActiveAgent(agent.id);
          setTypingAgent(agent);
        }, item.delay)
      );

      timers.current.push(
        setTimeout(() => {
          setTypingAgent(null);
          setMessages(p => [...p, { text: item.text, agent }]);
          setSpoken(p => new Set([...p, agent.id]));
          if (idx === script.length - 1) {
            setIsDebating(false);
            setIsDone(true);
            setActiveAgent(null);
          }
        }, item.delay + 1700)
      );
    });
  };

  const reset = () => {
    clearT();
    setMessages([]);
    setTypingAgent(null);
    setIsDebating(false);
    setIsDone(false);
    setSpoken(new Set());
    setActiveAgent(null);
    setTopic("");
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#080808", color: "#E5E5E5",
      fontFamily: "'Lora', serif", display: "flex", flexDirection: "column",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');
        @keyframes dotBounce  { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-6px)} }
        @keyframes bubbleIn   { from{opacity:0;transform:scale(0.86) translateY(12px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes ringOut    { 0%{opacity:0.9;transform:scale(1)} 100%{opacity:0;transform:scale(1.6)} }
        @keyframes thoughtPop { from{opacity:0;transform:translateX(-50%) scale(0.8) translateY(6px)} to{opacity:1;transform:translateX(-50%) scale(1) translateY(0)} }
        @keyframes fadeUp     { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes verdictGlow{ 0%,100%{text-shadow:0 0 12px #A855F766} 50%{text-shadow:0 0 30px #A855F7cc} }
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:#0a0a0a}
        ::-webkit-scrollbar-thumb{background:#1e1e1e;border-radius:4px}
        textarea:focus{outline:none}
        button{transition:all 0.2s ease;cursor:pointer}
        button:hover{filter:brightness(1.12)}
        button:active{transform:scale(0.96)}
      `}</style>

      {/* Header */}
      <div style={{
        padding: "14px 24px 12px", borderBottom: "1px solid #111",
        background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <h1 style={{
            margin: 0, fontSize: "15px", fontFamily: "'Space Mono', monospace",
            fontWeight: "700", color: "#fff", letterSpacing: "-0.01em",
          }}>⚔️ DEBATE ARENA</h1>
          <p style={{ margin: "2px 0 0", fontSize: "10px", color: "#2e2e2e", fontFamily: "monospace" }}>
            5 AI agents · 1 decision · zero ambiguity
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          {spoken.size > 0 && (
            <span style={{ fontSize: "9px", color: "#333", fontFamily: "monospace", marginRight: "4px" }}>
              {spoken.size}/5 spoken
            </span>
          )}
          {AGENTS.map(a => (
            <div key={a.id} style={{
              width: "7px", height: "7px", borderRadius: "50%",
              background: spoken.has(a.id) ? a.color : "#1a1a1a",
              boxShadow: spoken.has(a.id) ? `0 0 6px ${a.color}` : "none",
              transition: "all 0.4s",
            }} />
          ))}
        </div>
      </div>

      {/* Chat */}
      <div ref={chatRef} style={{
        flex: 1, overflowY: "auto", padding: "24px 28px",
        display: "flex", flexDirection: "column", gap: "20px",
        minHeight: 0, maxHeight: "calc(100vh - 280px)",
      }}>
        {messages.length === 0 && !isDebating && (
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", flex: 1, gap: "22px", padding: "32px 0",
            animation: "fadeUp 0.6s ease both",
          }}>
            <div style={{ fontSize: "38px", filter: "drop-shadow(0 0 18px #ffffff22)" }}>⚔️</div>
            <div style={{ textAlign: "center" }}>
              <p style={{ margin: "0 0 6px", fontSize: "17px", color: "#fff", fontFamily: "'Space Mono', monospace", fontWeight: "700" }}>
                Put any question to the arena.
              </p>
              <p style={{ margin: 0, fontSize: "12px", color: "#333" }}>
                5 specialists debate live and deliver a verdict.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", maxWidth: "480px" }}>
              {QUESTIONS.map(q => (
                <button key={q} onClick={() => setTopic(q)} style={{
                  padding: "8px 16px", background: "#0e0e0e",
                  border: "1px solid #1e1e1e", borderRadius: "20px",
                  color: "#555", fontSize: "11px", fontFamily: "monospace",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#3a3a3a"; e.currentTarget.style.color = "#aaa"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#1e1e1e"; e.currentTarget.style.color = "#555"; }}
                >{q}</button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => <ChatBubble key={i} msg={msg} />)}
        {typingAgent && <TypingRow agent={typingAgent} />}
        {isDone && (
          <div style={{ textAlign: "center", padding: "10px", animation: "fadeUp 0.8s ease" }}>
            <span style={{
              fontSize: "10px", color: "#A855F7", fontFamily: "monospace",
              letterSpacing: "0.18em", textTransform: "uppercase",
              animation: "verdictGlow 2s infinite",
            }}>✦ Debate Concluded ✦</span>
          </div>
        )}
      </div>

      {/* Stage */}
      <div style={{
        borderTop: "1px solid #111", background: "#0a0a0a",
        padding: "22px 24px 16px",
      }}>
        <div style={{
          display: "flex", justifyContent: "center", alignItems: "flex-end",
          gap: "24px", position: "relative",
        }}>
          <div style={{
            position: "absolute", bottom: 0, left: "8%", right: "8%",
            height: "1px",
            background: "linear-gradient(90deg, transparent, #1a1a1a 20%, #222 50%, #1a1a1a 80%, transparent)",
          }} />
          {AGENTS.map(agent => (
            <StageAvatar
              key={agent.id}
              agent={agent}
              isActive={activeAgent === agent.id}
              hasSpoken={spoken.has(agent.id)}
            />
          ))}
        </div>
      </div>

      {/* Input */}
      <div style={{ padding: "12px 24px 20px", background: "#0a0a0a" }}>
        <div style={{
          display: "flex", gap: "10px", alignItems: "flex-end",
          background: "#0e0e0e",
          border: `1px solid ${isDebating ? "#181818" : "#1c1c1c"}`,
          borderRadius: "14px", padding: "12px 14px",
        }}>
          <textarea
            value={topic}
            onChange={e => setTopic(e.target.value)}
            placeholder="Type your question or decision to debate…"
            disabled={isDebating}
            rows={2}
            style={{
              flex: 1, background: "transparent", border: "none",
              color: "#E5E5E5", fontSize: "13px", fontFamily: "'Lora', serif",
              resize: "none", lineHeight: "1.6",
              opacity: isDebating ? 0.4 : 1,
            }}
            onKeyDown={e => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                startDebate();
              }
            }}
          />
          <div style={{ display: "flex", gap: "8px" }}>
            {(isDebating || isDone) && (
              <button onClick={reset} style={{
                padding: "8px 14px", background: "#141414",
                border: "1px solid #222", borderRadius: "8px",
                color: "#555", fontSize: "11px", fontFamily: "monospace",
              }}>Reset</button>
            )}
            <button
              onClick={startDebate}
              disabled={isDebating || !topic.trim()}
              style={{
                padding: "8px 20px",
                background: (!isDebating && topic.trim())
                  ? "linear-gradient(135deg, #A855F7, #7C3AED)" : "#141414",
                border: "none", borderRadius: "8px",
                color: (!isDebating && topic.trim()) ? "#fff" : "#333",
                fontSize: "12px", fontWeight: "700",
                fontFamily: "'Space Mono', monospace",
                boxShadow: (!isDebating && topic.trim()) ? "0 0 24px #A855F766" : "none",
              }}
            >
              {isDebating ? "Debating…" : "DEBATE →"}
            </button>
          </div>
        </div>
        <p style={{
          margin: "7px 0 0", fontSize: "10px", color: "#1e1e1e",
          fontFamily: "monospace", textAlign: "center",
        }}>↵ Enter to debate · Shift+Enter for new line</p>
      </div>
    </div>
  );
}
