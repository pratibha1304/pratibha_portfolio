"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Play, RotateCcw, Search, Radio } from "lucide-react";

interface ThumbnailProps {
  projectId: string;
  accentColor: string;
  isHovered?: boolean;
}

export function ProjectThumbnail({ projectId, accentColor, isHovered = false }: ThumbnailProps) {
  const shouldReduceMotion = useReducedMotion();

  if (projectId === "debugdiary") {
    return (
      <svg viewBox="0 0 180 96" className="w-full h-full" aria-hidden="true">
        {/* Mini Knowledge Graph Islands */}
        <line x1="36" y1="30" x2="88" y2="48" stroke="#161616" strokeWidth="1.2" strokeOpacity="0.28" />
        <line x1="88" y1="48" x2="140" y2="28" stroke="#161616" strokeWidth="1.5" strokeOpacity="0.55" />
        <line x1="88" y1="48" x2="128" y2="72" stroke="#161616" strokeWidth="1.2" strokeOpacity="0.28" />
        <line x1="36" y1="30" x2="48" y2="72" stroke="#161616" strokeWidth="1.2" strokeOpacity="0.25" />
        <line x1="48" y1="72" x2="128" y2="72" stroke="#161616" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.3" />

        <motion.circle
          cx="88"
          cy="48"
          r="9"
          fill="#161616"
          style={{ transformOrigin: "88px 48px" }}
          animate={isHovered && !shouldReduceMotion ? { scale: [1, 1.2, 1] } : { scale: 1 }}
          transition={{ duration: 1.4, repeat: isHovered && !shouldReduceMotion ? Infinity : 0 }}
        />
        <circle cx="88" cy="48" r="3.5" fill={accentColor} />
        <circle cx="36" cy="30" r="6" fill="#161616" fillOpacity="0.8" />
        <circle cx="140" cy="28" r="6.5" fill="#161616" fillOpacity="0.85" />
        <circle cx="128" cy="72" r="5" fill="#161616" fillOpacity="0.7" />
        <circle cx="48" cy="72" r="5" fill="#161616" fillOpacity="0.65" />

        {/* Mini RRF Pill */}
        <rect x="10" y="76" width="60" height="14" rx="4" fill="#161616" fillOpacity="0.08" />
        <text x="15" y="86" fontSize="6.8" fontFamily="monospace" fontWeight="700" fill="#161616">
          ~0.8ms RRF
        </text>
      </svg>
    );
  }

  if (projectId === "peerup") {
    return (
      <svg viewBox="0 0 180 96" className="w-full h-full" aria-hidden="true">
        {/* Two Peer Nodes Collaborating */}
        <motion.path
          d="M 48 48 Q 90 18 132 48"
          fill="none"
          stroke="#161616"
          strokeWidth="1.6"
          strokeDasharray="4 3"
          animate={isHovered && !shouldReduceMotion ? { strokeDashoffset: [0, -14] } : undefined}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
        />
        <path d="M 48 48 Q 90 78 132 48" fill="none" stroke="#161616" strokeWidth="1.2" strokeOpacity="0.3" />

        {/* Left Person */}
        <circle cx="42" cy="38" r="7.5" fill="#161616" />
        <path d="M 28 64 C 28 52 56 52 56 64 Z" fill="#161616" />

        {/* Right Person */}
        <circle cx="138" cy="38" r="7.5" fill="#161616" />
        <path d="M 124 64 C 124 52 152 52 152 64 Z" fill="#161616" />

        {/* Center Jaccard Match Badge */}
        <rect x="69" y="38" width="42" height="18" rx="9" fill="#161616" />
        <text x="90" y="50" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={accentColor}>
          94% J
        </text>
      </svg>
    );
  }

  if (projectId === "hindi-rag") {
    return (
      <svg viewBox="0 0 180 96" className="w-full h-full" aria-hidden="true">
        {/* Voice Waveform Bars */}
        {[22, 38, 58, 30, 64, 46, 26, 52, 34].map((h, i) => (
          <motion.rect
            key={i}
            x={18 + i * 10}
            y={48 - h / 2}
            width="5"
            height={h}
            rx="2.5"
            fill="#161616"
            fillOpacity={i % 2 === 0 ? 0.85 : 0.45}
            style={{ transformOrigin: `${20.5 + i * 10}px 48px` }}
            animate={
              isHovered && !shouldReduceMotion
                ? { scaleY: [1, 0.55, 1] }
                : { scaleY: 1 }
            }
            transition={{
              duration: 0.9,
              repeat: isHovered && !shouldReduceMotion ? Infinity : 0,
              delay: i * 0.08,
            }}
          />
        ))}
        {/* Parquet / 3-gram stack */}
        <rect x="116" y="22" width="50" height="14" rx="3" fill="#161616" fillOpacity="0.85" />
        <rect x="116" y="40" width="50" height="14" rx="3" fill="#161616" fillOpacity="0.6" />
        <rect x="116" y="58" width="50" height="14" rx="3" fill="#161616" fillOpacity="0.35" />
        <text x="141" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill={accentColor}>
          512MB
        </text>
        <text x="141" y="50" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#FFFFFF">
          3-GRAM
        </text>
        <text x="141" y="68" textAnchor="middle" fontSize="6.2" fontFamily="monospace" fontWeight="700" fill="#161616">
          ~11ms
        </text>
      </svg>
    );
  }

  if (projectId === "rsa-crypt") {
    return (
      <svg viewBox="0 0 180 96" className="w-full h-full" aria-hidden="true">
        {/* Lattice Grid + Key */}
        <g stroke="#161616" strokeOpacity="0.16" strokeWidth="1">
          <line x1="20" y1="20" x2="160" y2="20" />
          <line x1="20" y1="44" x2="160" y2="44" />
          <line x1="20" y1="68" x2="160" y2="68" />
          <line x1="40" y1="12" x2="40" y2="82" />
          <line x1="90" y1="12" x2="90" y2="82" />
          <line x1="140" y1="12" x2="140" y2="82" />
        </g>
        <motion.g
          animate={isHovered && !shouldReduceMotion ? { rotate: [-4, 4, -4] } : undefined}
          transition={{ duration: 1.4, repeat: Infinity }}
          style={{ transformOrigin: "90px 46px" }}
        >
          <circle cx="64" cy="46" r="14" fill="none" stroke="#161616" strokeWidth="5" />
          <rect x="78" y="43" width="50" height="6" rx="2" fill="#161616" />
          <rect x="108" y="49" width="6" height="10" rx="1" fill="#161616" />
          <rect x="120" y="49" width="6" height="13" rx="1" fill="#161616" />
        </motion.g>
        <text x="14" y="88" fontSize="6.8" fontFamily="monospace" fontWeight="700" fill="#161616">
          5 Vectors · CRT
        </text>
      </svg>
    );
  }

  // SheShield
  return (
    <svg viewBox="0 0 180 96" className="w-full h-full" aria-hidden="true">
      <circle cx="90" cy="46" r="32" fill="none" stroke="#161616" strokeOpacity="0.2" strokeWidth="1.2" strokeDasharray="3 3" />
      <motion.circle
        cx="90"
        cy="46"
        r="20"
        fill="#161616"
        fillOpacity="0.08"
        stroke="#161616"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        style={{ transformOrigin: "90px 46px" }}
        animate={
          isHovered && !shouldReduceMotion
            ? { scale: [0.85, 1.25, 0.85], opacity: [0.6, 0.25, 0.6] }
            : { scale: 1, opacity: 0.5 }
        }
        transition={{ duration: 1.6, repeat: isHovered && !shouldReduceMotion ? Infinity : 0 }}
      />
      <path d="M 90 26 L 106 33 V 47 C 106 58 98 65 90 69 C 82 65 74 58 74 47 V 33 Z" fill="#161616" />
      <circle cx="90" cy="46" r="4" fill={accentColor} />
      <text x="12" y="88" fontSize="6.8" fontFamily="monospace" fontWeight="700" fill="#161616">
        500m Geofence
      </text>
    </svg>
  );
}

interface DemoProps {
  projectId: string;
  accentColor: string;
}

export function ProjectInteractiveDemo({ projectId, accentColor }: DemoProps) {
  // DebugDiary Secret Redactor + Hybrid Search state
  const [redacted, setRedacted] = useState(true);
  const [ddQuery, setDdQuery] = useState("login redirect loop after timeout");

  // PeerUp state
  const [matched, setMatched] = useState(false);

  // Hindi RAG state
  const [hindiMode, setHindiMode] = useState<"cache" | "fallback">("cache");

  // RSA state
  const [rsaTimer, setRsaTimer] = useState(75);
  const [rsaState, setRsaState] = useState<"locked" | "running" | "done">("locked");
  const rsaRef = useRef<NodeJS.Timeout | null>(null);

  // SheShield state
  const [radarPct, setRadarPct] = useState(25);
  const [sosSent, setSosSent] = useState(false);

  useEffect(() => {
    return () => {
      if (rsaRef.current) clearInterval(rsaRef.current);
    };
  }, []);

  if (projectId === "debugdiary") {
    const rawSample = `const token = "ghp_9xK2mP7qL4vR8wZ1aB3cD5eF6gH7iJ8kL9mN";\n// fix: attach refreshed token to retry interceptor`;
    const cleanSample = `const token = "[REDACTED_SECRET]";\n// fix: attach refreshed token to retry interceptor`;

    return (
      <div className="rounded-xl border border-black/15 bg-[#161616] text-[#E8E4D8] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
            Interactive Security Gate &amp; Hybrid Search Probe
          </span>
          <button
            type="button"
            onClick={() => setRedacted((r) => !r)}
            className="px-2.5 py-1 rounded text-[10px] font-mono font-bold border border-white/15 hover:border-white/40 transition-colors"
            style={{ backgroundColor: redacted ? accentColor : "#27272A", color: redacted ? "#161616" : "#FFFFFF" }}
          >
            {redacted ? "Security Gate: ON (Secrets Stripped)" : "Show Raw Diff"}
          </button>
        </div>

        <pre className="p-3 rounded-lg bg-[#0E0E10] border border-white/10 font-mono text-[11px] overflow-x-auto text-neutral-200 leading-relaxed">
          {redacted ? cleanSample : rawSample}
        </pre>

        <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center pt-1">
          <div className="flex-1 flex items-center gap-2 bg-[#0E0E10] border border-white/10 rounded-lg px-3 py-1.5">
            <Search className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
            <input
              type="text"
              value={ddQuery}
              onChange={(e) => setDdQuery(e.target.value)}
              className="w-full bg-transparent outline-none font-mono text-[11px] text-white"
              aria-label="Test DebugDiary hybrid search query"
            />
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-[#222225] border border-white/10 font-mono text-[10px] flex items-center gap-2">
            <span className="text-emerald-400 font-bold">RRF k=60</span>
            <span className="text-neutral-400">· ~0.79ms warm cache</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "peerup") {
    return (
      <div className="rounded-xl border border-black/15 bg-[#161616] text-[#E8E4D8] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
            Skill-Alias Jaccard Matcher &amp; WebRTC Pair Simulator
          </span>
          <button
            type="button"
            onClick={() => setMatched((m) => !m)}
            className="px-3 py-1 rounded text-[10px] font-mono font-bold transition-colors"
            style={{ backgroundColor: accentColor, color: "#161616" }}
          >
            {matched ? "Reset Pairs" : "Run Jaccard Match"}
          </button>
        </div>
        <div className="h-24 bg-[#0E0E10] border border-white/10 rounded-lg p-2 relative">
          <svg viewBox="0 0 260 72" className="w-full h-full">
            {[
              { y1: 16, y2: 20, label: "Next.js 15 ↔ Next" },
              { y1: 36, y2: 36, label: "Py ↔ Python" },
              { y1: 56, y2: 52, label: "WebRTC ↔ STUN" },
            ].map((row, idx) => (
              <g key={idx}>
                <line
                  x1="56"
                  y1={row.y1}
                  x2="204"
                  y2={row.y2}
                  stroke={matched ? accentColor : "rgba(255,255,255,0.14)"}
                  strokeWidth={matched ? 2 : 1}
                  strokeDasharray={matched ? "none" : "4 4"}
                />
                <circle cx="52" cy={row.y1} r="4" fill={matched ? accentColor : "#52525B"} />
                <circle cx="208" cy={row.y2} r="4" fill={matched ? accentColor : "#52525B"} />
                <text x="130" y={row.y1 - 3} textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#A1A1AA">
                  {matched ? `${row.label} (matched)` : row.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    );
  }

  if (projectId === "hindi-rag") {
    return (
      <div className="rounded-xl border border-black/15 bg-[#161616] text-[#E8E4D8] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
            55GB Out-of-Core Pipeline &amp; 429 Fallback Inspector
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setHindiMode("cache")}
              className="px-2.5 py-1 rounded text-[10px] font-mono font-bold border border-white/15"
              style={hindiMode === "cache" ? { backgroundColor: accentColor, color: "#161616" } : undefined}
            >
              3-Gram Cache (&lt;15ms)
            </button>
            <button
              type="button"
              onClick={() => setHindiMode("fallback")}
              className="px-2.5 py-1 rounded text-[10px] font-mono font-bold border border-white/15"
              style={hindiMode === "fallback" ? { backgroundColor: accentColor, color: "#161616" } : undefined}
            >
              Simulate 429 Fallback
            </button>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-[#0E0E10] border border-white/10 font-mono text-[11px] space-y-1.5">
          {hindiMode === "cache" ? (
            <>
              <div className="text-emerald-400">✓ Render 512MB Tier · torch omitted · boot self.ngram_cache loaded</div>
              <div className="text-neutral-300">↳ Devnagari danda (&lsquo;।&rsquo;) chunking → 9.8–12.5ms 3-gram retrieval</div>
              <div className="text-neutral-400">↳ Single-roundtrip Pydantic RAGResponse guardrail (&ge;0.22 cutoff)</div>
            </>
          ) : (
            <>
              <div className="text-amber-400">! Upstream HTTP 429 detected (avoids ~3,024ms retry backoff)</div>
              <div className="text-emerald-400">✓ Circuit breaker latched self.llm_disabled = True</div>
              <div className="text-neutral-300">↳ Local 2-sentence extractive fallback in &lt;0.1ms (0.07–0.08ms)</div>
            </>
          )}
        </div>
      </div>
    );
  }

  if (projectId === "rsa-crypt") {
    const runRsa = () => {
      if (rsaState === "running") return;
      setRsaTimer(5);
      setRsaState("running");
      let t = 5;
      rsaRef.current = setInterval(() => {
        t -= 1;
        if (t <= 0) {
          if (rsaRef.current) clearInterval(rsaRef.current);
          setRsaTimer(0);
          setRsaState("done");
        } else {
          setRsaTimer(t);
        }
      }, 120);
    };

    return (
      <div className="rounded-xl border border-black/15 bg-[#161616] text-[#E8E4D8] p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block">
            Coppersmith Lattice Basis Reduction &amp; CRT Simulator
          </span>
          <div className="font-mono text-2xl font-bold mt-1">
            {rsaState === "done" ? (
              <span className="text-emerald-400 flex items-center gap-1.5 text-base sm:text-lg">
                <ShieldCheck className="w-5 h-5" /> Small-root lattice basis reduced (test fixture)
              </span>
            ) : (
              <span>{rsaState === "running" ? `Reducing basis (${rsaTimer})...` : "5 RSA Attack Vectors"}</span>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={runRsa}
            className="px-3.5 py-2 rounded-lg text-[11px] font-mono font-bold flex items-center gap-1.5"
            style={{ backgroundColor: accentColor, color: "#161616" }}
          >
            <Play className="w-3.5 h-3.5" /> Run Simulation
          </button>
          {rsaState === "done" && (
            <button
              type="button"
              onClick={() => {
                setRsaTimer(5);
                setRsaState("locked");
              }}
              className="p-2 rounded-lg border border-white/15 text-neutral-300 hover:text-white"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // SheShield
  const triggerSos = () => {
    setSosSent(false);
    setRadarPct(25);
    const id = setInterval(() => {
      setRadarPct((p) => {
        if (p >= 100) {
          clearInterval(id);
          setSosSent(true);
          return 100;
        }
        return p + 15;
      });
    }, 90);
  };

  return (
    <div className="rounded-xl border border-black/15 bg-[#161616] text-[#E8E4D8] p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center relative">
          <div
            style={{ width: `${radarPct}%`, height: `${radarPct}%` }}
            className="rounded-full bg-red-500/25 border border-red-400 transition-all"
          />
          <Radio className="w-4 h-4 text-red-400 absolute" />
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block">
            500m Geofence SOS Dispatch
          </span>
          <span className="font-mono text-xs text-white">
            {sosSent
              ? "✓ Geo-referenced OpenCV frame dispatched to nearby volunteers"
              : "Trigger to simulate 500m volunteer routing"}
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={triggerSos}
        className="px-3.5 py-2 rounded-lg text-[11px] font-mono font-bold bg-red-600 hover:bg-red-700 text-white transition-colors"
      >
        Trigger SOS
      </button>
    </div>
  );
}
