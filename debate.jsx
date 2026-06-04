import { useState, useEffect, useRef } from "react";

/* ─── Anime SVG Characters (half-body, distinctive styles) ─────────────── */

const CharKai = ({ size = 220 }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 220 286" fill="none">
    {/* Body */}
    <rect x="60" y="190" width="100" height="96" rx="12" fill="#FF6B35" />
    <rect x="75" y="190" width="70" height="96" rx="8" fill="#FF8C5A" />
    {/* Collar */}
    <path d="M90 190 L110 218 L130 190" fill="#fff" opacity="0.9" />
    {/* Neck */}
    <rect x="98" y="168" width="24" height="28" rx="6" fill="#FFD4A8" />
    {/* Head */}
    <ellipse cx="110" cy="130" rx="52" ry="58" fill="#FFD4A8" />
    {/* Spiky hair - orange */}
    <path d="M58 120 Q50 80 70 60 Q80 100 85 110Z" fill="#FF4500" />
    <path d="M72 90 Q75 50 95 40 Q95 80 100 100Z" fill="#FF6020" />
    <path d="M90 70 Q100 30 120 28 Q115 70 115 92Z" fill="#FF4500" />
    <path d="M120 65 Q138 28 155 42 Q140 72 132 90Z" fill="#FF6020" />
    <path d="M145 88 Q160 55 170 72 Q158 98 152 108Z" fill="#FF4500" />
    <path d="M58 128 Q52 110 58 98 Q68 112 72 124Z" fill="#FF4500" />
    <path d="M155 118 Q162 100 168 110 Q162 128 158 136Z" fill="#FF4500" />
    {/* Big anime eyes */}
    <ellipse cx="92" cy="130" rx="16" ry="18" fill="#fff" />
    <ellipse cx="128" cy="130" rx="16" ry="18" fill="#fff" />
    <ellipse cx="92" cy="132" rx="11" ry="13" fill="#FF6B00" />
    <ellipse cx="128" cy="132" rx="11" ry="13" fill="#FF6B00" />
    <ellipse cx="92" cy="133" rx="7" ry="9" fill="#1a0800" />
    <ellipse cx="128" cy="133" rx="7" ry="9" fill="#1a0800" />
    <circle cx="88" cy="128" r="3" fill="#fff" />
    <circle cx="124" cy="128" r="3" fill="#fff" />
    <circle cx="96" cy="138" r="1.5" fill="#fff" opacity="0.6" />
    <circle cx="132" cy="138" r="1.5" fill="#fff" opacity="0.6" />
    {/* Eyebrows - sharp */}
    <path d="M78 110 Q92 104 102 108" stroke="#8B2500" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M118 108 Q128 104 142 110" stroke="#8B2500" strokeWidth="3" fill="none" strokeLinecap="round" />
    {/* Nose */}
    <path d="M107 148 Q110 152 113 148" stroke="#E8A87C" strokeWidth="1.5" fill="none" />
    {/* Smile */}
    <path d="M90 166 Q110 178 130 166" stroke="#C07A50" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Blush */}
    <ellipse cx="80" cy="152" rx="10" ry="5" fill="#FF9999" opacity="0.5" />
    <ellipse cx="140" cy="152" rx="10" ry="5" fill="#FF9999" opacity="0.5" />
  </svg>
);

const CharRei = ({ size = 220 }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 220 286" fill="none">
    {/* Body */}
    <rect x="58" y="188" width="104" height="98" rx="12" fill="#1E3A5F" />
    <rect x="72" y="188" width="76" height="98" rx="8" fill="#264D7A" />
    {/* High collar */}
    <rect x="88" y="178" width="44" height="22" rx="6" fill="#1E3A5F" />
    {/* Neck */}
    <rect x="99" y="162" width="22" height="28" rx="5" fill="#E8D4C0" />
    {/* Head */}
    <ellipse cx="110" cy="122" rx="50" ry="56" fill="#E8D4C0" />
    {/* Sleek blue hair */}
    <ellipse cx="110" cy="80" rx="52" ry="30" fill="#2255AA" />
    <rect x="58" y="70" width="16" height="60" rx="8" fill="#2255AA" />
    <rect x="146" y="70" width="16" height="60" rx="8" fill="#2255AA" />
    <path d="M58 80 Q60 50 75 38 Q80 70 80 88Z" fill="#1A4499" />
    <path d="M162 80 Q160 50 145 38 Q140 70 140 88Z" fill="#1A4499" />
    <ellipse cx="110" cy="72" rx="50" ry="24" fill="#3366CC" />
    {/* Sharp anime eyes */}
    <ellipse cx="91" cy="122" rx="15" ry="17" fill="#fff" />
    <ellipse cx="129" cy="122" rx="15" ry="17" fill="#fff" />
    <ellipse cx="91" cy="124" rx="10" ry="12" fill="#1A6EFF" />
    <ellipse cx="129" cy="124" rx="10" ry="12" fill="#1A6EFF" />
    <ellipse cx="91" cy="125" rx="7" ry="8" fill="#050F2A" />
    <ellipse cx="129" cy="125" rx="7" ry="8" fill="#050F2A" />
    <circle cx="87" cy="120" r="3" fill="#fff" />
    <circle cx="125" cy="120" r="3" fill="#fff" />
    {/* Eyelid lines - cool/half-lidded */}
    <path d="M76 116 Q91 110 106 116" stroke="#2255AA" strokeWidth="2.5" fill="none" />
    <path d="M114 116 Q129 110 144 116" stroke="#2255AA" strokeWidth="2.5" fill="none" />
    {/* Eyebrows flat/serious */}
    <path d="M78 106 L104 104" stroke="#1A3366" strokeWidth="3" strokeLinecap="round" />
    <path d="M116 104 L142 106" stroke="#1A3366" strokeWidth="3" strokeLinecap="round" />
    {/* Nose */}
    <path d="M107 140 Q110 144 113 140" stroke="#C8A88A" strokeWidth="1.5" fill="none" />
    {/* Neutral/cool expression */}
    <path d="M94 158 Q110 162 126 158" stroke="#B09080" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);

const CharMiku = ({ size = 220 }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 220 286" fill="none">
    {/* Body */}
    <rect x="56" y="186" width="108" height="100" rx="14" fill="#C026D3" />
    <rect x="70" y="186" width="80" height="100" rx="10" fill="#D946EF" />
    {/* Bow/ribbon */}
    <path d="M90 186 Q110 170 130 186 Q120 198 110 192 Q100 198 90 186Z" fill="#F472B6" />
    <circle cx="110" cy="188" r="7" fill="#EC4899" />
    {/* Neck */}
    <rect x="100" y="164" width="20" height="26" rx="5" fill="#FDE8D8" />
    {/* Head - slightly rounder */}
    <ellipse cx="110" cy="118" rx="54" ry="58" fill="#FDE8D8" />
    {/* Twin tails - pink */}
    <ellipse cx="110" cy="72" rx="54" ry="26" fill="#FF69B4" />
    {/* Left twintail */}
    <ellipse cx="58" cy="100" rx="14" ry="40" fill="#FF69B4" transform="rotate(-15 58 100)" />
    <path d="M44 130 Q38 160 46 185 Q56 165 62 140Z" fill="#FF85C2" />
    {/* Right twintail */}
    <ellipse cx="162" cy="100" rx="14" ry="40" fill="#FF69B4" transform="rotate(15 162 100)" />
    <path d="M176 130 Q182 160 174 185 Q164 165 158 140Z" fill="#FF85C2" />
    {/* Hair top */}
    <ellipse cx="110" cy="68" rx="52" ry="22" fill="#FF85C2" />
    {/* Big sparkly anime eyes */}
    <ellipse cx="90" cy="118" rx="17" ry="20" fill="#fff" />
    <ellipse cx="130" cy="118" rx="17" ry="20" fill="#fff" />
    <ellipse cx="90" cy="120" rx="12" ry="15" fill="#C026D3" />
    <ellipse cx="130" cy="120" rx="12" ry="15" fill="#C026D3" />
    <ellipse cx="90" cy="121" rx="8" ry="10" fill="#1a0015" />
    <ellipse cx="130" cy="121" rx="8" ry="10" fill="#1a0015" />
    <circle cx="85" cy="114" r="4" fill="#fff" />
    <circle cx="125" cy="114" r="4" fill="#fff" />
    <circle cx="93" cy="124" r="2" fill="#fff" opacity="0.7" />
    <circle cx="133" cy="124" r="2" fill="#fff" opacity="0.7" />
    {/* Star sparkle in eyes */}
    <path d="M96 114 L97 116 L99 115 L97 117 L98 119 L96 117 L94 119 L95 117 L93 115 L95 116Z" fill="#fff" opacity="0.8" scale="0.5" />
    {/* Curved happy eyebrows */}
    <path d="M76 100 Q90 94 102 99" stroke="#C026D3" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M118 99 Q130 94 144 100" stroke="#C026D3" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Nose */}
    <path d="M107 142 Q110 146 113 142" stroke="#E8A8A8" strokeWidth="1.5" fill="none" />
    {/* Big smile */}
    <path d="M86 162 Q110 180 134 162" stroke="#C07080" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Big blush */}
    <ellipse cx="76" cy="146" rx="12" ry="7" fill="#FF9999" opacity="0.6" />
    <ellipse cx="144" cy="146" rx="12" ry="7" fill="#FF9999" opacity="0.6" />
  </svg>
);

const CharZen = ({ size = 220 }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 220 286" fill="none">
    {/* Body - dark robe */}
    <rect x="54" y="185" width="112" height="101" rx="14" fill="#1A1035" />
    <rect x="68" y="185" width="84" height="101" rx="10" fill="#24184A" />
    {/* Robe detail */}
    <path d="M92 185 L110 210 L128 185" fill="#9333EA" opacity="0.7" />
    <path d="M100 185 L110 200 L120 185" fill="#A855F7" opacity="0.5" />
    {/* Neck */}
    <rect x="100" y="163" width="20" height="26" rx="5" fill="#E0D0F0" />
    {/* Head */}
    <ellipse cx="110" cy="118" rx="50" ry="56" fill="#E0D0F0" />
    {/* Long silver/white flowing hair */}
    <ellipse cx="110" cy="72" rx="52" ry="26" fill="#C8B8E8" />
    <rect x="56" y="72" width="22" height="90" rx="11" fill="#C8B8E8" />
    <rect x="142" y="72" width="22" height="90" rx="11" fill="#C8B8E8" />
    <path d="M56 88 Q48 130 54 180 Q64 150 70 112Z" fill="#D8CCF0" />
    <path d="M164 88 Q172 130 166 180 Q156 150 150 112Z" fill="#D8CCF0" />
    <ellipse cx="110" cy="66" rx="50" ry="22" fill="#D8CCF0" />
    {/* Wise half-lidded eyes */}
    <ellipse cx="90" cy="120" rx="15" ry="16" fill="#fff" />
    <ellipse cx="130" cy="120" rx="15" ry="16" fill="#fff" />
    <ellipse cx="90" cy="122" rx="10" ry="11" fill="#7C3AED" />
    <ellipse cx="130" cy="122" rx="10" ry="11" fill="#7C3AED" />
    <ellipse cx="90" cy="123" rx="6.5" ry="7.5" fill="#100820" />
    <ellipse cx="130" cy="123" rx="6.5" ry="7.5" fill="#100820" />
    <circle cx="86" cy="118" r="3" fill="#fff" />
    <circle cx="126" cy="118" r="3" fill="#fff" />
    {/* Heavy eyelids - wise look */}
    <path d="M75 116 Q90 108 105 116" stroke="#5B21B6" strokeWidth="3" fill="none" />
    <path d="M115 116 Q130 108 145 116" stroke="#5B21B6" strokeWidth="3" fill="none" />
    {/* Calm brows */}
    <path d="M78 106 Q90 102 104 106" stroke="#6B21A8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M116 106 Q130 102 142 106" stroke="#6B21A8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Nose */}
    <path d="M107 142 Q110 146 113 142" stroke="#C0A8D8" strokeWidth="1.5" fill="none" />
    {/* Slight wise smile */}
    <path d="M96 160 Q110 167 124 160" stroke="#A890C8" strokeWidth="2" fill="none" strokeLinecap="round" />
    {/* Mystical mark on forehead */}
    <circle cx="110" cy="94" r="5" fill="#A855F7" opacity="0.8" />
    <circle cx="110" cy="94" r="3" fill="#C084FC" />
  </svg>
);

/* ─── Character Config ────────────────────────────────────────────────────── */
const CHARS = [
  { id: "kai",  name: "Kai",  color: "#FF6B35", glow: "#FF6B3555", pos: "left",       Component: CharKai  },
  { id: "rei",  name: "Rei",  color: "#3B82F6", glow: "#3B82F655", pos: "right",      Component: CharRei  },
  { id: "miku", name: "Miku", color: "#D946EF", glow: "#D946EF55", pos: "left",       Component: CharMiku },
  { id: "zen",  name: "Zen",  color: "#A855F7", glow: "#A855F755", pos: "right",      Component: CharZen  },
];

/* ─── Sample Conversation ─────────────────────────────────────────────────── */
const STORY = [
  { char: "kai",  delay: 0,    text: "Guys, I just had the wildest idea! What if we built an AI that could actually debate itself and give better answers?!" },
  { char: "rei",  delay: 4000, text: "Hmm. The concept has merit. Multi-agent disagreement reduces single-model bias. But execution would be non-trivial." },
  { char: "miku", delay: 8000, text: "Ohh that sounds SO cool!! Like they all argue and the winner gets to answer?! I love it!! ✨" },
  { char: "zen",  delay: 12000,text: "The old masters called it dialectics. When minds clash, truth emerges from the friction between them. This is not new... but the form is." },
  { char: "kai",  delay: 16000,text: "See?! Even Zen agrees! So — are we building this or what?! I'm ready to start RIGHT NOW!!" },
  { char: "rei",  delay: 20000,text: "I'll architect the pipeline. We'll need an Ideator, Opposer, Analyst, Defender, and a Judge. Five roles. Clean separation." },
  { char: "miku", delay: 24000,text: "Can I design the UI? I want it to look super cute with little avatar bubbles popping up!! Please please please~" },
  { char: "zen",  delay: 28000,text: "And I will define the judgment criteria. A verdict without wisdom is merely noise wearing authority's clothes." },
];

/* ─── Cloud Speech Bubble ─────────────────────────────────────────────────── */
function CloudBubble({ text, color, pos, visible }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    if (!visible || !text) return;
    let i = 0;
    intervalRef.current = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) { clearInterval(intervalRef.current); setDone(true); }
    }, 28);
    return () => clearInterval(intervalRef.current);
  }, [text, visible]);

  const isLeft = pos === "left";

  return (
    <div style={{
      position: "absolute",
      bottom: "72%",
      [isLeft ? "left" : "right"]: "2%",
      width: "min(340px, 72vw)",
      opacity: visible ? 1 : 0,
      transform: visible ? "scale(1) translateY(0)" : "scale(0.7) translateY(30px)",
      transformOrigin: isLeft ? "bottom left" : "bottom right",
      transition: "opacity 0.4s ease, transform 0.5s cubic-bezier(0.34,1.56,0.64,1)",
      zIndex: 30,
      pointerEvents: "none",
    }}>
      {/* Cloud SVG border */}
      <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", overflow:"visible" }} preserveAspectRatio="none">
        <defs>
          <filter id={`glow-${pos}`}>
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        {/* Cloud bumps on top */}
        <ellipse cx="15%" cy="18%" rx="9%" ry="22%" fill={color} opacity="0.12" />
        <ellipse cx="32%" cy="10%" rx="11%" ry="28%" fill={color} opacity="0.12" />
        <ellipse cx="52%" cy="7%"  rx="13%" ry="32%" fill={color} opacity="0.12" />
        <ellipse cx="72%" cy="10%" rx="11%" ry="28%" fill={color} opacity="0.12" />
        <ellipse cx="88%" cy="18%" rx="9%" ry="22%" fill={color} opacity="0.12" />
        {/* Main bubble */}
        <rect x="4%" y="18%" width="92%" height="74%" rx="5%" fill={color} opacity="0.13" />
        {/* Outline */}
        <ellipse cx="15%" cy="18%" rx="9%" ry="22%" fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
        <ellipse cx="32%" cy="10%" rx="11%" ry="28%" fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
        <ellipse cx="52%" cy="7%"  rx="13%" ry="32%" fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
        <ellipse cx="72%" cy="10%" rx="11%" ry="28%" fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
        <ellipse cx="88%" cy="18%" rx="9%" ry="22%" fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
        <rect x="4%" y="18%" width="92%" height="74%" rx="5%" fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
        {/* Tail pointing down toward character */}
        {isLeft ? (
          <path d={`M 18% 92% Q 12% 105% 8% 108%`} fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
        ) : (
          <path d={`M 82% 92% Q 88% 105% 92% 108%`} fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
        )}
      </svg>

      {/* Text */}
      <div style={{
        position: "relative", zIndex: 2,
        padding: "22px 20px 18px",
        minHeight: "80px",
        display: "flex", flexDirection: "column", justifyContent: "center",
      }}>
        {/* Name tag */}
        <div style={{
          fontSize: "10px", fontFamily: "'Orbitron', monospace",
          color: color, letterSpacing: "0.2em", textTransform: "uppercase",
          marginBottom: "8px", fontWeight: "700",
          textShadow: `0 0 10px ${color}`,
        }}>▸ {CHARS.find(c=>c.color===color)?.name ?? ""}</div>

        <p style={{
          margin: 0, fontSize: "13.5px", lineHeight: "1.72",
          color: "#F0EAFF", fontFamily: "'Noto Serif JP', serif",
          fontWeight: "400", letterSpacing: "0.01em",
          minHeight: "40px",
        }}>
          {displayed}
          {!done && visible && (
            <span style={{
              display: "inline-block", width: "2px", height: "14px",
              background: color, marginLeft: "2px", verticalAlign: "text-bottom",
              animation: "cursorBlink 0.6s steps(1) infinite",
            }} />
          )}
        </p>
      </div>
    </div>
  );
}

/* ─── Character Stage Slot ────────────────────────────────────────────────── */
function CharSlot({ char, active, text }) {
  const { Component, color, glow, pos } = char;
  const isLeft = pos === "left";

  return (
    <div style={{
      position: "absolute",
      bottom: 0,
      [isLeft ? "left" : "right"]: "3%",
      width: "clamp(160px, 28vw, 260px)",
      display: "flex", flexDirection: "column", alignItems: "center",
      transition: "transform 0.6s cubic-bezier(0.34,1.56,0.64,1), opacity 0.5s ease, filter 0.5s ease",
      transform: active ? "translateY(0) scale(1)" : "translateY(120%) scale(0.85)",
      opacity: active ? 1 : 0,
      filter: active ? `drop-shadow(0 0 28px ${glow}) drop-shadow(0 8px 16px rgba(0,0,0,0.6))` : "none",
      zIndex: 20,
      pointerEvents: "none",
    }}>
      {/* Glow ring on floor */}
      {active && (
        <div style={{
          position: "absolute", bottom: "4px",
          width: "80%", height: "16px",
          background: `radial-gradient(ellipse, ${color}88, transparent)`,
          borderRadius: "50%", filter: "blur(8px)",
          animation: "floorGlow 2s ease-in-out infinite alternate",
        }} />
      )}

      <Component size={Math.min(240, window.innerWidth * 0.28)} />

      {/* Cloud bubble */}
      <CloudBubble text={text} color={color} pos={pos} visible={active} />
    </div>
  );
}

/* ─── Particles ───────────────────────────────────────────────────────────── */
function Particles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 8,
    dur: 6 + Math.random() * 8,
    size: 2 + Math.random() * 4,
    color: ["#FF6B35","#3B82F6","#D946EF","#A855F7","#FFD700","#00FFCC"][i % 6],
  }));

  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", overflow:"hidden", zIndex:1 }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          left: `${p.x}%`,
          bottom: "-10px",
          width: `${p.size}px`, height: `${p.size}px`,
          borderRadius: "50%",
          background: p.color,
          boxShadow: `0 0 ${p.size*2}px ${p.color}`,
          animation: `floatUp ${p.dur}s ${p.delay}s linear infinite`,
          opacity: 0.6,
        }} />
      ))}
    </div>
  );
}

/* ─── Main App ────────────────────────────────────────────────────────────── */
export default function AnimeTalk() {
  const [step, setStep]         = useState(-1);
  const [activeChar, setActive] = useState(null);
  const [activeText, setText]   = useState("");
  const [running, setRunning]   = useState(false);
  const [ended, setEnded]       = useState(false);
  const timers = useRef([]);

  const clearT = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const runStory = () => {
    clearT(); setRunning(true); setEnded(false);
    STORY.forEach((line, i) => {
      timers.current.push(setTimeout(() => {
        setStep(i);
        setActive(line.char);
        setText(line.text);
        if (i === STORY.length - 1) {
          timers.current.push(setTimeout(() => {
            setRunning(false); setEnded(true);
          }, line.text.length * 28 + 2500));
        }
      }, line.delay));
    });
  };

  const reset = () => {
    clearT(); setStep(-1); setActive(null); setText("");
    setRunning(false); setEnded(false);
  };

  const currentChar = CHARS.find(c => c.id === activeChar);

  return (
    <div style={{
      width: "100vw", height: "100vh", overflow: "hidden",
      background: "#0C0818", position: "relative",
      display: "flex", flexDirection: "column",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700&family=Noto+Serif+JP:wght@400;600&display=swap');
        @keyframes floatUp    { 0%{transform:translateY(0) rotate(0deg);opacity:0.6} 100%{transform:translateY(-100vh) rotate(360deg);opacity:0} }
        @keyframes cursorBlink{ 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes floorGlow  { from{transform:scaleX(0.8);opacity:0.5} to{transform:scaleX(1.2);opacity:1} }
        @keyframes bgPulse    { 0%,100%{opacity:0.4} 50%{opacity:0.65} }
        @keyframes titleFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes scanline   { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
        * { box-sizing: border-box; }
        body { margin: 0; }
      `}</style>

      {/* ── Background layers ── */}
      {/* Deep gradient */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        background: "radial-gradient(ellipse 120% 80% at 50% 100%, #1A0A35 0%, #0C0818 60%, #050310 100%)",
      }} />

      {/* Active character bg aura */}
      {currentChar && (
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: `radial-gradient(ellipse 60% 50% at ${currentChar.pos==="left"?"25%":"75%"} 100%, ${currentChar.color}18, transparent)`,
          transition: "all 1.2s ease",
          animation: "bgPulse 3s ease-in-out infinite",
        }} />
      )}

      {/* Grid lines */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0, opacity: 0.06,
        backgroundImage: "linear-gradient(#8B5CF640 1px, transparent 1px), linear-gradient(90deg, #8B5CF640 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }} />

      {/* Scanline effect */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
        background: "linear-gradient(transparent 50%, rgba(0,0,0,0.03) 50%)",
        backgroundSize: "100% 4px", opacity: 0.4,
      }} />

      {/* Particles */}
      <Particles />

      {/* ── Stage floor ── */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: "3px", zIndex: 5,
        background: currentChar
          ? `linear-gradient(90deg, transparent 0%, ${currentChar.color}88 30%, ${currentChar.color} 50%, ${currentChar.color}88 70%, transparent 100%)`
          : "linear-gradient(90deg, transparent 0%, #5B21B688 30%, #7C3AED 50%, #5B21B688 70%, transparent 100%)",
        transition: "background 1s ease",
        boxShadow: currentChar ? `0 0 20px ${currentChar.color}88` : "0 0 12px #7C3AED44",
      }} />

      {/* ── Characters ── */}
      {CHARS.map(char => (
        <CharSlot
          key={char.id}
          char={char}
          active={activeChar === char.id}
          text={activeChar === char.id ? activeText : ""}
        />
      ))}

      {/* ── Center divider line ── */}
      <div style={{
        position: "absolute", top: "8%", bottom: "0",
        left: "50%", width: "1px", zIndex: 4,
        background: "linear-gradient(to bottom, transparent, #4C1D9533, #4C1D95, #4C1D9533, transparent)",
        opacity: 0.4,
      }} />

      {/* ── Header ── */}
      <div style={{
        position: "relative", zIndex: 40,
        padding: "20px 28px", display: "flex",
        alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ animation: "titleFloat 4s ease-in-out infinite" }}>
          <h1 style={{
            margin: 0, fontSize: "clamp(13px, 2vw, 18px)",
            fontFamily: "'Orbitron', monospace", fontWeight: "700",
            color: "#fff", letterSpacing: "0.15em",
            textShadow: "0 0 20px #A855F7, 0 0 40px #7C3AED66",
          }}>✦ DEBATE CHRONICLE ✦</h1>
          <p style={{
            margin: "3px 0 0", fontSize: "10px", color: "#6D28D9",
            fontFamily: "'Orbitron', monospace", letterSpacing: "0.2em",
          }}>EPISODE · AI ORIGINS</p>
        </div>

        {/* Character indicators */}
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {CHARS.map(c => (
            <div key={c.id} style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: "3px",
            }}>
              <div style={{
                width: "10px", height: "10px", borderRadius: "50%",
                background: activeChar === c.id ? c.color : "transparent",
                border: `1.5px solid ${activeChar === c.id ? c.color : "#2a1a4a"}`,
                boxShadow: activeChar === c.id ? `0 0 10px ${c.color}` : "none",
                transition: "all 0.4s",
              }} />
              <span style={{
                fontSize: "8px", fontFamily: "'Orbitron', monospace",
                color: activeChar === c.id ? c.color : "#2a1a4a",
                letterSpacing: "0.1em", transition: "color 0.4s",
              }}>{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Progress line ── */}
      {step >= 0 && (
        <div style={{
          position: "absolute", top: "78px", left: "28px", right: "28px",
          height: "2px", background: "#1a0a30", borderRadius: "2px", zIndex: 40,
        }}>
          <div style={{
            height: "100%", borderRadius: "2px",
            width: `${((step + 1) / STORY.length) * 100}%`,
            background: currentChar
              ? `linear-gradient(90deg, #7C3AED, ${currentChar.color})`
              : "linear-gradient(90deg, #7C3AED, #A855F7)",
            transition: "width 0.6s ease, background 0.8s ease",
            boxShadow: currentChar ? `0 0 8px ${currentChar.color}88` : "0 0 8px #A855F788",
          }} />
        </div>
      )}

      {/* ── Start / Reset ── */}
      {!running && !ended && step === -1 && (
        <div style={{
          position: "absolute", inset: 0, zIndex: 50,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: "28px",
        }}>
          <div style={{ textAlign: "center" }}>
            <p style={{
              margin: "0 0 8px", fontSize: "clamp(22px, 4vw, 36px)",
              fontFamily: "'Orbitron', monospace", fontWeight: "700",
              color: "#fff", letterSpacing: "0.1em",
              textShadow: "0 0 30px #A855F7, 0 0 60px #7C3AED44",
              animation: "titleFloat 3s ease-in-out infinite",
            }}>DEBATE CHRONICLE</p>
            <p style={{
              margin: 0, fontSize: "12px", color: "#6D28D9",
              fontFamily: "'Orbitron', monospace", letterSpacing: "0.25em",
            }}>4 MINDS · 1 IDEA · INFINITE POSSIBILITIES</p>
          </div>

          {/* Character preview row */}
          <div style={{ display: "flex", gap: "20px", alignItems: "flex-end" }}>
            {CHARS.map((c, i) => (
              <div key={c.id} style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                gap: "6px", opacity: 0.8,
                animation: `titleFloat ${3 + i * 0.4}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}>
                <c.Component size={72} />
                <span style={{
                  fontSize: "9px", fontFamily: "'Orbitron', monospace",
                  color: c.color, letterSpacing: "0.15em",
                  textShadow: `0 0 8px ${c.color}`,
                }}>{c.name}</span>
              </div>
            ))}
          </div>

          <button onClick={runStory} style={{
            padding: "14px 48px",
            background: "transparent",
            border: "2px solid #7C3AED",
            borderRadius: "4px", color: "#fff",
            fontSize: "14px", fontFamily: "'Orbitron', monospace",
            fontWeight: "700", letterSpacing: "0.2em",
            cursor: "pointer",
            boxShadow: "0 0 24px #7C3AED88, inset 0 0 24px #7C3AED22",
            textShadow: "0 0 12px #A855F7",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "#7C3AED33";
            e.currentTarget.style.boxShadow = "0 0 40px #A855F7aa, inset 0 0 40px #7C3AED44";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.boxShadow = "0 0 24px #7C3AED88, inset 0 0 24px #7C3AED22";
          }}
          >▶ START EPISODE</button>
        </div>
      )}

      {ended && (
        <div style={{
          position: "absolute", bottom: "12%", left: "50%",
          transform: "translateX(-50%)", zIndex: 50, textAlign: "center",
        }}>
          <p style={{
            margin: "0 0 12px", fontSize: "11px", color: "#7C3AED",
            fontFamily: "'Orbitron', monospace", letterSpacing: "0.2em",
          }}>✦ END OF EPISODE ✦</p>
          <button onClick={reset} style={{
            padding: "10px 32px", background: "transparent",
            border: "1px solid #4C1D95", borderRadius: "4px",
            color: "#A855F7", fontSize: "11px", fontFamily: "'Orbitron', monospace",
            letterSpacing: "0.15em", cursor: "pointer",
            transition: "all 0.3s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background="#4C1D9533"; e.currentTarget.style.borderColor="#7C3AED"; }}
          onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.borderColor="#4C1D95"; }}
          >↺ REPLAY</button>
        </div>
      )}
    </div>
  );
}