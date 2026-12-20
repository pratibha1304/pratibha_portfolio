"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Hammer, ZoomIn, ZoomOut, RotateCcw, Star } from "lucide-react";

type SkillCategory = "ai" | "backend" | "data" | "lang_ml" | "evals" | "creative";

interface SkillNode {
  id: string;
  name: string;
  x: number;
  y: number;
  category: SkillCategory;
  core?: boolean;
  details: string;
  connections: string[];
}

// Color scheme from attached Spring 2024 Palette
const CATEGORY_META: Record<
  SkillCategory,
  { label: string; swatchName: string; fill: string; ink: string }
> = {
  ai: {
    label: "AI, LLMs & Search",
    swatchName: "Grapefruit",
    fill: "#F28C74",
    ink: "#1E2238",
  },
  backend: {
    label: "Backend & Web",
    swatchName: "Gingham",
    fill: "#6392B0",
    ink: "#FFFFFF",
  },
  data: {
    label: "Data, Cache & DevOps",
    swatchName: "Feeling Fresh!",
    fill: "#9FD3B8",
    ink: "#1E2238",
  },
  lang_ml: {
    label: "Languages & ML",
    swatchName: "Tie Dye",
    fill: "#D4B4D8",
    ink: "#1E2238",
  },
  evals: {
    label: "Evals & Research",
    swatchName: "Texas Sun",
    fill: "#D2C53D",
    ink: "#1E2238",
  },
  creative: {
    label: "Creative & Bridge",
    swatchName: "Cream Blush",
    fill: "#F3BFCB",
    ink: "#1E2238",
  },
};

const SKILL_NODES: SkillNode[] = [
  // AI, LLMs & Search (Grapefruit)
  {
    id: "rag",
    name: "RAG Pipelines",
    x: 15,
    y: 24,
    category: "ai",
    core: true,
    details: "Production retrieval-augmented generation with quad-strategy chunking & citations",
    connections: ["hybrid", "chunking", "sentencetransformers", "python"],
  },
  {
    id: "hybrid",
    name: "BM25 + RRF",
    x: 28,
    y: 15,
    category: "ai",
    details: "Hybrid lexical + 384-d cosine search fused via Reciprocal Rank Fusion (k=60)",
    connections: ["rag", "sentencetransformers", "redis"],
  },
  {
    id: "sentencetransformers",
    name: "SentenceTransformers",
    x: 12,
    y: 42,
    category: "ai",
    details: "Dense vector embeddings paired with in-memory & 3-gram caches (<15ms)",
    connections: ["rag", "hybrid", "pyarrow"],
  },
  {
    id: "chunking",
    name: "Semantic Chunking",
    x: 27,
    y: 34,
    category: "ai",
    details: "Devnagari danda splits & parent-child hierarchical chunking",
    connections: ["rag", "guardrails"],
  },
  {
    id: "guardrails",
    name: "Pydantic & Guardrails",
    x: 20,
    y: 54,
    category: "ai",
    details: "Structured LLM JSON outputs, secret redaction & 429 extractive fallbacks",
    connections: ["chunking", "swebench", "zod"],
  },

  // Evals & Research (Texas Sun)
  {
    id: "swebench",
    name: "SWE-bench Evals",
    x: 11,
    y: 72,
    category: "evals",
    core: true,
    details: "10+ coding problems with solutions and tests, calibrated to a 30%–60% model pass rate",
    connections: ["guardrails", "cot", "docker"],
  },
  {
    id: "cot",
    name: "CoT & Test Harnesses",
    x: 25,
    y: 85,
    category: "evals",
    details: "100% edge-case test suites & Chain-of-Thought reasoning paths",
    connections: ["swebench", "python"],
  },
  {
    id: "sigproc",
    name: "EEG Signal Processing",
    x: 78,
    y: 22,
    category: "evals",
    details: "VMD, EFD & FDM decomposition deployed on Raspberry Pi 4 (ICICV 2026)",
    connections: ["sklearn", "python"],
  },

  // Languages & ML Frameworks (Tie Dye)
  {
    id: "python",
    name: "Python",
    x: 43,
    y: 14,
    category: "lang_ml",
    core: true,
    details: "Core language for FastAPI, PyArrow streaming, ML pipelines & eval harnesses",
    connections: ["rag", "fastapi", "sklearn", "sigproc", "cot"],
  },
  {
    id: "ts_js",
    name: "TypeScript / JS",
    x: 56,
    y: 16,
    category: "lang_ml",
    core: true,
    details: "End-to-end typed backend services, Next.js 15 apps & search engines",
    connections: ["nextjs", "nodejs", "zod"],
  },
  {
    id: "sql_c",
    name: "SQL & C",
    x: 42,
    y: 30,
    category: "lang_ml",
    details: "Relational schema normalization, query optimization & systems fundamentals",
    connections: ["postgres", "mssql", "python"],
  },
  {
    id: "sklearn",
    name: "Scikit-Learn & NumPy",
    x: 68,
    y: 14,
    category: "lang_ml",
    details: "Tuned SVM/KNN classifiers & Stratified 10-Fold CV pipelines",
    connections: ["python", "sigproc", "opencv"],
  },
  {
    id: "opencv",
    name: "OpenCV",
    x: 66,
    y: 30,
    category: "lang_ml",
    details: "Real-time geo-referenced camera frame capture for SheShield SOS pipeline",
    connections: ["sklearn", "python"],
  },
  {
    id: "zod",
    name: "Zod",
    x: 37,
    y: 44,
    category: "lang_ml",
    details: "Runtime schema validation for LLM postmortems & API endpoints",
    connections: ["ts_js", "guardrails", "nextjs"],
  },

  // Backend & Web (Gingham)
  {
    id: "nextjs",
    name: "Next.js 15 / React 18",
    x: 54,
    y: 34,
    category: "backend",
    core: true,
    details: "Full-stack interfaces, DebugDiary, PeerUp & interactive visualizations",
    connections: ["ts_js", "zod", "nodejs", "firebase", "websockets"],
  },
  {
    id: "fastapi",
    name: "FastAPI",
    x: 47,
    y: 48,
    category: "backend",
    core: true,
    details: "High-throughput Python APIs for Voice-Enabled Hindi RAG",
    connections: ["python", "pyarrow", "docker"],
  },
  {
    id: "nodejs",
    name: "Node.js / Express",
    x: 64,
    y: 46,
    category: "backend",
    core: true,
    details: "Multi-tenant ingestion servers, GitHub webhooks & RESTful APIs",
    connections: ["ts_js", "nextjs", "postgres"],
  },
  {
    id: "elixir",
    name: "Elixir / Phoenix",
    x: 77,
    y: 40,
    category: "backend",
    details: "Concurrent Phoenix LiveView real-time features for 50k+ MAU platform",
    connections: ["postgres", "websockets"],
  },
  {
    id: "websockets",
    name: "WebSockets & WebRTC",
    x: 68,
    y: 60,
    category: "backend",
    details: "Real-time P2P WebRTC audio via STUN signaling & live state sync",
    connections: ["nextjs", "elixir", "firebase"],
  },

  // Data, Caching & DevOps (Feeling Fresh!)
  {
    id: "postgres",
    name: "PostgreSQL",
    x: 52,
    y: 62,
    category: "data",
    core: true,
    details: "Normalized schemas, Prisma ORM & 3x daily automated MSSQL syncs",
    connections: ["sql_c", "mssql", "nodejs", "elixir"],
  },
  {
    id: "mssql",
    name: "MSSQL",
    x: 38,
    y: 60,
    category: "data",
    details: "Legacy schema migration & lookup-table reconciliation",
    connections: ["sql_c", "postgres"],
  },
  {
    id: "firebase",
    name: "Firebase Firestore",
    x: 58,
    y: 76,
    category: "data",
    details: "Real-time chat sync over onSnapshot (HTTP/2 SSE) for PeerUp",
    connections: ["nextjs", "websockets"],
  },
  {
    id: "redis",
    name: "Redis & Caching",
    x: 35,
    y: 74,
    category: "data",
    details: "Low-latency RAM & Redis caching layers (<3ms vector lookups)",
    connections: ["hybrid", "docker", "postgres"],
  },
  {
    id: "pyarrow",
    name: "PyArrow & Parquet",
    x: 24,
    y: 68,
    category: "data",
    details: "Out-of-core streaming over 55GB MSMARCO-XI datasets on 512MB RAM",
    connections: ["sentencetransformers", "fastapi"],
  },
  {
    id: "docker",
    name: "Docker & Linux/RHEL 9",
    x: 42,
    y: 87,
    category: "data",
    details: "Sandboxed evaluation containers, Docker Compose, Git & staging servers",
    connections: ["swebench", "fastapi", "redis", "aws"],
  },
  {
    id: "aws",
    name: "AWS (S3/EC2) & Capacitor",
    x: 56,
    y: 88,
    category: "data",
    details: "Cloud storage/compute deployment, Postman & Android Capacitor builds",
    connections: ["docker", "firebase"],
  },

  // Creative & Bridge (Cream Blush)
  {
    id: "problemsolving",
    name: "Problem Solving",
    x: 83,
    y: 55,
    category: "creative",
    details: "Algorithmic debugging, token-bucket rate limiting & 3am prototyping",
    connections: ["websockets", "agile", "techwriting"],
  },
  {
    id: "techwriting",
    name: "Tech Writing",
    x: 85,
    y: 69,
    category: "creative",
    details: "Research papers (ICICV 2026) & system walkthrough documentation",
    connections: ["problemsolving", "agile"],
  },
  {
    id: "agile",
    name: "Leadership & Agile",
    x: 77,
    y: 81,
    category: "creative",
    details: "Head Coordinator (Technical Committee) & NSS Team Leader",
    connections: ["problemsolving", "techwriting", "sketching"],
  },
  {
    id: "sketching",
    name: "Charcoal Sketching",
    x: 88,
    y: 87,
    category: "creative",
    details: "Charcoal object & human figure studies in an open sketchbook",
    connections: ["agile"],
  },
];

export default function SkillEmbeddingSpace() {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredNode, setHoveredNode] = useState<SkillNode | null>(null);
  const [selectedMobileSkill, setSelectedMobileSkill] = useState<SkillNode | null>(SKILL_NODES[0]);
  const [activeCategory, setActiveCategory] = useState<SkillCategory | "all">("all");
  const [zoom, setZoom] = useState(1);
  const [time, setTime] = useState(0);
  const [dragOffsets, setDragOffsets] = useState<Record<string, { x: number; y: number }>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion) return;
    let animFrame: number;
    const tick = () => {
      setTime(Date.now() / 1700);
      animFrame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(animFrame);
  }, [shouldReduceMotion]);

  const getLivePosition = (node: SkillNode) => {
    const dragOffset = dragOffsets[node.id] || { x: 0, y: 0 };
    const floatX = shouldReduceMotion ? 0 : Math.sin(time + node.x * 0.45) * 0.55;
    const floatY = shouldReduceMotion ? 0 : Math.cos(time + node.y * 0.45) * 0.7;
    return {
      x: node.x + floatX + dragOffset.x,
      y: node.y + floatY + dragOffset.y,
    };
  };

  const handleZoom = (type: "in" | "out" | "reset") => {
    if (type === "in") setZoom((prev) => Math.min(prev + 0.15, 2.2));
    if (type === "out") setZoom((prev) => Math.max(prev - 0.15, 0.7));
    if (type === "reset") setZoom(1);
  };

  const visibleCategories = (Object.keys(CATEGORY_META) as SkillCategory[]).filter(
    (cat) => activeCategory === "all" || activeCategory === cat
  );

  return (
    <section
      id="skills"
      className="w-full bg-[#222225] text-[#E8E4D8] py-20 md:py-24 px-4 sm:px-6 select-none z-10 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Block */}
        <div className="border-b border-neutral-800 pb-4 mb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <h3 className="text-2xl md:text-4xl font-bold font-syne tracking-tight text-white flex items-center">
              <Hammer className="w-5 h-5 mr-2.5 text-[#F28C74]" />
              01 Skills
            </h3>
            <p className="text-xs text-neutral-400 font-mono mt-1">
              <span className="hidden md:inline">
                Interactive Embedding Space: Hover nodes to trace connections (★ = Core Stack), click a color cluster to filter, or drag nodes.
              </span>
              <span className="md:hidden">
                Grouped by domain (★ = Core Stack). Tap any skill pill to inspect usage details.
              </span>
            </p>
          </div>

          <div className="flex w-full lg:w-auto flex-wrap items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider lg:justify-end">
            {/* Spring 2024 Palette Filter Keys */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`h-9 md:h-8 px-3 inline-flex items-center justify-center whitespace-nowrap leading-none rounded-md border transition-colors cursor-pointer ${
                  activeCategory === "all"
                    ? "bg-[#E8E4D8] text-[#1E2238] border-[#E8E4D8]"
                    : "bg-[#1C1C1E] text-neutral-400 border-neutral-800 hover:text-white"
                }`}
              >
                All
              </button>
              {(Object.keys(CATEGORY_META) as SkillCategory[]).map((cat) => {
                const meta = CATEGORY_META[cat];
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(isSelected ? "all" : cat)}
                    style={{
                      backgroundColor: isSelected ? meta.fill : "#1C1C1E",
                      borderColor: isSelected ? meta.fill : "rgba(255,255,255,0.1)",
                      color: isSelected ? meta.ink : "#D4D4D8",
                    }}
                    className="h-9 md:h-8 px-3 inline-flex items-center gap-1.5 whitespace-nowrap leading-none rounded-md border transition-all hover:opacity-95 cursor-pointer"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block border border-black/25 flex-shrink-0"
                      style={{ backgroundColor: meta.fill }}
                    />
                    <span>{meta.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Zoom Controls (Desktop Only) */}
            <div className="hidden md:inline-flex h-8 items-center bg-[#1C1C1E] border border-neutral-800 rounded-md px-1 gap-0.5">
              <button
                type="button"
                onClick={() => handleZoom("in")}
                title="Zoom In"
                className="h-6 w-6 inline-flex items-center justify-center hover:bg-neutral-800 text-neutral-300 hover:text-white rounded transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleZoom("out")}
                title="Zoom Out"
                className="h-6 w-6 inline-flex items-center justify-center hover:bg-neutral-800 text-neutral-300 hover:text-white rounded transition-colors"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleZoom("reset")}
                title="Reset Zoom"
                className="h-6 w-6 inline-flex items-center justify-center hover:bg-neutral-800 text-neutral-300 hover:text-white rounded transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <span className="text-[9px] px-1.5 text-neutral-400 font-bold leading-none">
                {(zoom * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        </div>

        {/* Core stack row, readable without exploring the graph */}
        <div className="mb-6 flex w-full flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-400 mr-1">
            Core stack
          </span>
          {["Python", "FastAPI", "RAG", "LLM evaluation", "Next.js", "Node.js", "PostgreSQL", "TypeScript"].map(
            (skill) => (
              <span
                key={skill}
                className="h-8 px-3 inline-flex items-center justify-center whitespace-nowrap leading-none rounded-lg bg-[#E8E4D8] text-[#1E2238] font-mono text-[11px] font-bold"
              >
                {skill}
              </span>
            )
          )}
          <span className="font-mono text-[10px] text-neutral-500 lg:ml-auto">
            Everything else in the graph below is supporting.
          </span>
        </div>

        {/* MOBILE SKILLS VIEW (< md): Grouped Categories with Core vs Supporting distinction & Tap Details */}
        <div className="md:hidden space-y-4">
          {selectedMobileSkill && (
            <div
              className="rounded-xl border p-4 bg-[#161618] space-y-1.5"
              style={{ borderColor: CATEGORY_META[selectedMobileSkill.category].fill }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-syne font-bold text-sm text-white flex items-center gap-1.5">
                  {selectedMobileSkill.core && (
                    <Star
                      className="w-3.5 h-3.5 fill-current"
                      style={{ color: CATEGORY_META[selectedMobileSkill.category].fill }}
                    />
                  )}
                  {selectedMobileSkill.name}
                </span>
                <span
                  className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: CATEGORY_META[selectedMobileSkill.category].fill,
                    color: CATEGORY_META[selectedMobileSkill.category].ink,
                  }}
                >
                  {selectedMobileSkill.core ? "Core Stack" : "Supporting"}
                </span>
              </div>
              <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                {selectedMobileSkill.details}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4">
            {visibleCategories.map((cat) => {
              const meta = CATEGORY_META[cat];
              const nodes = SKILL_NODES.filter((n) => n.category === cat);
              const coreNodes = nodes.filter((n) => n.core);
              const supportingNodes = nodes.filter((n) => !n.core);

              return (
                <div
                  key={cat}
                  className="rounded-xl border border-neutral-800 bg-[#161618]/90 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: meta.fill }}
                      />
                      <h4 className="font-syne font-bold text-sm text-white">{meta.label}</h4>
                    </div>
                    <span className="font-mono text-[9px] text-neutral-500 uppercase">
                      {nodes.length} skills
                    </span>
                  </div>

                  {coreNodes.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block">
                        Core Production Stack
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {coreNodes.map((node) => {
                          const isActive = selectedMobileSkill?.id === node.id;
                          return (
                            <button
                              key={node.id}
                              type="button"
                              onClick={() => setSelectedMobileSkill(node)}
                              style={{
                                backgroundColor: meta.fill,
                                color: meta.ink,
                                boxShadow: isActive ? "0 0 0 2px #FFFFFF" : undefined,
                              }}
                              className="min-h-[38px] px-3 py-1.5 rounded-lg font-mono text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer active:scale-95 transition-transform"
                            >
                              <span>★</span>
                              <span>{node.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {supportingNodes.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 block">
                        Supporting &amp; Applied
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {supportingNodes.map((node) => {
                          const isActive = selectedMobileSkill?.id === node.id;
                          return (
                            <button
                              key={node.id}
                              type="button"
                              onClick={() => setSelectedMobileSkill(node)}
                              style={{
                                borderColor: isActive ? "#FFFFFF" : meta.fill,
                              }}
                              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#1C1C1E] border font-mono text-[11px] text-neutral-200 cursor-pointer active:scale-95 transition-transform"
                            >
                              {node.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* DESKTOP INTERACTIVE EMBEDDING SPACE (md+) */}
        <div
          ref={containerRef}
          className="hidden md:block relative w-full h-[580px] border border-neutral-800 rounded-lg bg-[#121214]/60 overflow-hidden select-none graph-paper-dark"
          data-cursor="pencil"
        >
          {/* Axis Labels */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 font-mono text-[9px] text-neutral-500 uppercase tracking-widest pointer-events-none z-0">
            &larr; Semantic Dimension 1 (Systems &amp; Retrieval) &rarr;
          </div>
          <div className="absolute left-2 top-1/2 transform -translate-y-1/2 -rotate-90 origin-left font-mono text-[9px] text-neutral-500 uppercase tracking-widest pointer-events-none z-0">
            &larr; Semantic Dimension 2 (Applied AI &amp; Craft) &rarr;
          </div>

          {/* Zoomable / Draggable Stage */}
          <motion.div
            style={{ scale: zoom, transformOrigin: "center" }}
            className="w-full h-full relative"
          >
            {/* SVG Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {SKILL_NODES.map((node) => {
                const livePos = getLivePosition(node);
                const meta = CATEGORY_META[node.category];

                return node.connections.map((connId) => {
                  const targetNode = SKILL_NODES.find((n) => n.id === connId);
                  if (!targetNode) return null;

                  const liveTarget = getLivePosition(targetNode);
                  const isHighlighted =
                    hoveredNode &&
                    (hoveredNode.id === node.id || hoveredNode.id === targetNode.id);
                  const matchesFilter =
                    activeCategory === "all" ||
                    node.category === activeCategory ||
                    targetNode.category === activeCategory;

                  return (
                    <line
                      key={`${node.id}-${connId}`}
                      x1={`${livePos.x}%`}
                      y1={`${livePos.y}%`}
                      x2={`${liveTarget.x}%`}
                      y2={`${liveTarget.y}%`}
                      stroke={
                        isHighlighted || (activeCategory !== "all" && matchesFilter)
                          ? meta.fill
                          : "rgba(232, 228, 216, 0.08)"
                      }
                      strokeWidth={isHighlighted ? 2.4 : matchesFilter && activeCategory !== "all" ? 1.5 : 0.8}
                      strokeDasharray={isHighlighted ? "none" : "3,3"}
                      strokeOpacity={activeCategory !== "all" && !matchesFilter ? 0.15 : 1}
                    />
                  );
                });
              })}
            </svg>

            {/* Interactive Floating Nodes */}
            {SKILL_NODES.map((node) => {
              const livePos = getLivePosition(node);
              const isHovered = hoveredNode?.id === node.id;
              const isConnected = hoveredNode?.connections.includes(node.id) || false;
              const meta = CATEGORY_META[node.category];
              const isDimmed =
                (activeCategory !== "all" && node.category !== activeCategory) ||
                (hoveredNode !== null && !isHovered && !isConnected);

              return (
                <div
                  key={node.id}
                  style={{
                    position: "absolute",
                    left: `${livePos.x}%`,
                    top: `${livePos.y}%`,
                    zIndex: isHovered ? 40 : isConnected ? 25 : 10,
                    opacity: isDimmed ? 0.28 : 1,
                  }}
                  className="transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
                >
                  <motion.div
                    drag
                    dragConstraints={{ left: -90, right: 90, top: -90, bottom: 90 }}
                    dragElastic={0.15}
                    whileDrag={{ scale: 1.2, cursor: "grabbing" }}
                    onDrag={(_e, info) => {
                      const rect = containerRef.current?.getBoundingClientRect();
                      if (rect) {
                        setDragOffsets((prev) => ({
                          ...prev,
                          [node.id]: {
                            x: (info.offset.x / rect.width) * 100,
                            y: (info.offset.y / rect.height) * 100,
                          },
                        }));
                      }
                    }}
                    onDragEnd={() => {
                      setDragOffsets((prev) => ({
                        ...prev,
                        [node.id]: { x: 0, y: 0 },
                      }));
                    }}
                    className="relative group cursor-grab"
                    onMouseEnter={() => setHoveredNode(node)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    {/* Node Dot */}
                    <div
                      style={{
                        backgroundColor: meta.fill,
                        borderColor: isHovered ? "#FFFFFF" : "#161618",
                        boxShadow: isHovered
                          ? `0 0 14px ${meta.fill}`
                          : node.core
                          ? `0 0 10px ${meta.fill}`
                          : "0 2px 6px rgba(0,0,0,0.5)",
                      }}
                      className={`rounded-full border-2 transition-transform duration-200 ${
                        node.core ? "w-5 h-5" : "w-2.5 h-2.5 opacity-70"
                      } ${isHovered ? "scale-125" : ""}`}
                    />

                    {/* Crisp Colored Label Pill */}
                    <span
                      style={{
                        backgroundColor: meta.fill,
                        color: meta.ink,
                        borderColor: isHovered ? "#FFFFFF" : "rgba(22,22,24,0.35)",
                      }}
                      className={`absolute left-5 -top-1.5 font-mono font-bold py-0.5 px-2 rounded border whitespace-nowrap shadow-md transition-all duration-200 ${
                        node.core
                          ? "text-[10.5px] opacity-100"
                          : "text-[9px] opacity-0 group-hover:opacity-90"
                      } ${isHovered ? "scale-105 opacity-100" : ""}`}
                    >
                      {node.core ? `★ ${node.name}` : node.name}
                    </span>

                    {/* Node Description Tooltip on Hover */}
                    {isHovered && (
                      <div
                        className="absolute left-1/2 bottom-full mb-3 transform -translate-x-1/2 bg-[#161618] text-[#E8E4D8] border text-[11px] p-3 rounded-lg shadow-2xl w-56 pointer-events-none z-50 font-sans"
                        style={{
                          borderColor: meta.fill,
                          scale: 1 / zoom,
                        }}
                      >
                        <div className="flex items-center justify-between border-b border-neutral-800 pb-1.5 mb-1.5 gap-2">
                          <span className="font-bold font-syne text-xs text-white">
                            {node.name}
                          </span>
                          <span
                            className="text-[8px] font-mono uppercase px-1.5 py-0.5 rounded font-bold flex-shrink-0"
                            style={{ backgroundColor: meta.fill, color: meta.ink }}
                          >
                            {node.core ? "CORE" : "APPLIED"}
                          </span>
                        </div>
                        <p className="leading-relaxed text-neutral-300 font-normal whitespace-normal">
                          {node.details}
                        </p>
                      </div>
                    )}
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
