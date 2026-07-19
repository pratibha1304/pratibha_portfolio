"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Hammer, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

interface SkillNode {
  id: string;
  name: string;
  x: number; // percentage
  y: number; // percentage
  category: "tech" | "creative" | "both";
  details: string;
  connections: string[]; // ids of connected nodes
}

const SKILL_NODES: SkillNode[] = [
  // Tech cluster
  { id: "rag", name: "RAG & LLMs", x: 18, y: 30, category: "tech", details: "Vector database indexing & retrieval augmentation", connections: ["langchain", "python", "cognee", "dataset"] },
  { id: "langchain", name: "LangChain", x: 12, y: 48, category: "tech", details: "Chaining agents and structured pipelines", connections: ["rag", "cognee", "python"] },
  { id: "cognee", name: "Cognee", x: 22, y: 62, category: "tech", details: "Graph databases, causal memories & metadata management", connections: ["rag", "neo4j", "fastapi"] },
  { id: "neo4j", name: "Neo4j", x: 35, y: 68, category: "tech", details: "Graph relationships & knowledge maps", connections: ["cognee", "postgres"] },
  { id: "python", name: "Python", x: 28, y: 22, category: "tech", details: "ML libraries, data analytics & scripts", connections: ["rag", "sigproc", "ml", "cryptography", "fastapi"] },
  { id: "sigproc", name: "Signal Processing", x: 15, y: 15, category: "tech", details: "EEG feature extraction (VMD, EFD, FDM)", connections: ["python", "ml"] },
  { id: "cryptography", name: "Cryptography", x: 10, y: 78, category: "tech", details: "RSA cryptanalysis & lattice-based attacks", connections: ["python", "cot"] },
  { id: "cot", name: "CoT Reasoning", x: 28, y: 88, category: "tech", details: "Chain-of-Thought reasoning paths engineering", connections: ["dataset", "cryptography"] },
  { id: "fastapi", name: "FastAPI", x: 32, y: 45, category: "tech", details: "Highly performant Python web APIs", connections: ["python", "cognee", "react", "docker"] },

  // DevOps & DB
  { id: "elixir", name: "Elixir / Phoenix", x: 42, y: 18, category: "tech", details: "Highly concurrent systems & socket channels", connections: ["react", "postgres"] },
  { id: "postgres", name: "PostgreSQL", x: 45, y: 45, category: "tech", details: "Database schemas, query optimizations & connections pooling", connections: ["elixir", "docker", "neo4j"] },
  { id: "docker", name: "Docker", x: 50, y: 60, category: "tech", details: "Containerized deployment configurations", connections: ["k8s", "aws", "fastapi"] },
  { id: "k8s", name: "Kubernetes", x: 40, y: 80, category: "tech", details: "Orchestrated container clusters management", connections: ["docker", "aws"] },
  { id: "aws", name: "AWS Cloud", x: 55, y: 78, category: "tech", details: "Cloud compute, access & storage management", connections: ["docker", "k8s"] },
  { id: "mysql", name: "MySQL", x: 58, y: 48, category: "tech", details: "Relational database indices & setups", connections: ["sih", "postgres"] },

  // AI & CV & Research
  { id: "opencv", name: "OpenCV", x: 60, y: 18, category: "tech", details: "Real-time camera frames visual processing", connections: ["python", "sih"] },
  { id: "dataset", name: "Dataset Eng", x: 72, y: 28, category: "tech", details: "Engineering high-density training data for LLMs", connections: ["cot", "rag", "technicalwriting"] },
  { id: "ml", name: "Machine Learning", x: 75, y: 15, category: "tech", details: "Standard predictive classifications & algorithms", connections: ["python", "sigproc", "rag"] },
  { id: "sih", name: "Routing Algos", x: 68, y: 45, category: "tech", details: "Geofencing & response routing optimization logic", connections: ["opencv", "mysql", "problemsolving"] },

  // Soft Skills & Bridge
  { id: "react", name: "React / Next.js", x: 52, y: 32, category: "both", details: "Visual interface structures & interactive graphics", connections: ["elixir", "fastapi", "problemsolving"] },
  { id: "problemsolving", name: "Problem Solving", x: 70, y: 65, category: "both", details: "Analytical algorithm design & debug logic", connections: ["react", "sih", "collaboration"] },
  { id: "collaboration", name: "Collaboration", x: 82, y: 75, category: "creative", details: "Multi-functional team syncs & integrations", connections: ["agile", "problemsolving", "sketching"] },
  { id: "agile", name: "Agile Methods", x: 88, y: 60, category: "creative", details: "Iterative sprints & milestone reviews", connections: ["collaboration", "technicalwriting"] },
  { id: "technicalwriting", name: "Tech Writing", x: 85, y: 42, category: "creative", details: "Documentation compilation & research writing", connections: ["agile", "dataset"] },
  { id: "sketching", name: "Sketching", x: 80, y: 88, category: "creative", details: "Charcoal object & human figure layouts", connections: ["collaboration"] }
];

export default function SkillEmbeddingSpace() {
  const [hoveredNode, setHoveredNode] = useState<SkillNode | null>(null);
  const [zoom, setZoom] = useState(1);
  const [time, setTime] = useState(0);
  const [dragOffsets, setDragOffsets] = useState<Record<string, { x: number; y: number }>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  // Organic time ticking for synchronization between SVG lines and floating nodes
  useEffect(() => {
    let animFrame: number;
    const tick = () => {
      setTime(Date.now() / 1500); // speed controls the float cycle
      animFrame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(animFrame);
  }, []);

  const getCategoryColor = (cat: "tech" | "creative" | "both") => {
    if (cat === "tech") return "#C1DBE8";      // Pastel Blue
    if (cat === "creative") return "#FFF1B5";  // Buttermilk
    return "#DBC1E8";                          // Pastel Lavender
  };

  // Helper to resolve live x/y percentage coordinates (combining base, dynamic float, and drag offsets)
  const getLivePosition = (node: SkillNode) => {
    const dragOffset = dragOffsets[node.id] || { x: 0, y: 0 };
    // Gentle floating waves
    const floatX = Math.sin(time + node.x * 0.5) * 0.7;
    const floatY = Math.cos(time + node.y * 0.5) * 0.9;
    return {
      x: node.x + floatX + dragOffset.x,
      y: node.y + floatY + dragOffset.y
    };
  };

  const handleZoom = (type: "in" | "out" | "reset") => {
    if (type === "in") setZoom(prev => Math.min(prev + 0.15, 2.5));
    if (type === "out") setZoom(prev => Math.max(prev - 0.15, 0.6));
    if (type === "reset") setZoom(1);
  };

  return (
    <section id="skills" className="w-full bg-[#222225] text-[#E8E4D8] py-24 px-6 select-none z-10 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Block without dashes */}
        <div className="border-b border-neutral-800 pb-4 mb-8 flex flex-col md:flex-row md:items-baseline md:justify-between">
          <div>
            <h3 className="text-2xl font-bold font-syne tracking-tight text-white flex items-center">
              <Hammer className="w-5 h-5 mr-2 text-[#FFF1B5]" /> 
              01 Skills
            </h3>
            <p className="text-xs text-neutral-400 font-mono mt-1">
              Interactive t-SNE Embedding: Hover to trace connections. Drag nodes to bend paths. Zoom using controls.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-3 md:mt-0 font-mono text-[10px] font-semibold uppercase tracking-wider">
            {/* Color keys */}
            <div className="flex space-x-3">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C1DBE8] inline-block border border-near-black/25" />
                <span className="text-neutral-300">Technical</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFF1B5] inline-block border border-near-black/25" />
                <span className="text-neutral-300">Creative</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DBC1E8] inline-block border border-near-black/25" />
                <span className="text-neutral-300">Bridge</span>
              </div>
            </div>

            {/* Zoom Controls */}
            <div className="flex items-center bg-[#1C1C1E] border border-neutral-800 rounded p-0.5 space-x-1">
              <button 
                onClick={() => handleZoom("in")} 
                title="Zoom In" 
                className="p-1 hover:bg-neutral-800 text-neutral-300 hover:text-white rounded transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => handleZoom("out")} 
                title="Zoom Out" 
                className="p-1 hover:bg-neutral-800 text-neutral-300 hover:text-white rounded transition-colors"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => handleZoom("reset")} 
                title="Reset Zoom" 
                className="p-1 hover:bg-neutral-800 text-neutral-300 hover:text-white rounded transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <span className="text-[9px] px-1 text-neutral-400 font-bold">{(zoom * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>

        {/* 2D Embedding space container */}
        <div 
          ref={containerRef}
          className="relative w-full h-[520px] border border-neutral-800 rounded bg-[#121214]/40 overflow-hidden select-none graph-paper-dark"
          data-cursor="pencil"
        >
          {/* Axis Labels */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 font-mono text-[9px] text-neutral-600 uppercase tracking-widest pointer-events-none z-0">
            &larr; Semantic Dimension 1 (Logic) &rarr;
          </div>
          <div className="absolute left-2 top-1/2 transform -translate-y-1/2 -rotate-90 origin-left font-mono text-[9px] text-neutral-600 uppercase tracking-widest pointer-events-none z-0">
            &larr; Semantic Dimension 2 (Aesthetic) &rarr;
          </div>

          {/* Zoomable / Draggable Stage */}
          <motion.div
            style={{ scale: zoom, transformOrigin: "center" }}
            className="w-full h-full relative"
          >
            {/* SVG Connection Lines (dynamically resolved to floating nodes in real-time) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {SKILL_NODES.map((node) => {
                const livePos = getLivePosition(node);
                const fromX = `${livePos.x}%`;
                const fromY = `${livePos.y}%`;

                return node.connections.map((connId) => {
                  const targetNode = SKILL_NODES.find((n) => n.id === connId);
                  if (!targetNode) return null;

                  const liveTarget = getLivePosition(targetNode);
                  const toX = `${liveTarget.x}%`;
                  const toY = `${liveTarget.y}%`;

                  const isHighlighted =
                    hoveredNode &&
                    (hoveredNode.id === node.id || hoveredNode.id === targetNode.id);

                  return (
                    <line
                      key={`${node.id}-${connId}`}
                      x1={fromX}
                      y1={fromY}
                      x2={toX}
                      y2={toY}
                      stroke={isHighlighted ? getCategoryColor(node.category) : "rgba(232, 228, 216, 0.05)"}
                      strokeWidth={isHighlighted ? 2.5 : 0.75}
                      strokeDasharray={isHighlighted ? "none" : "3,3"}
                      className="transition-all duration-75"
                    />
                  );
                });
              })}
            </svg>

            {/* Interactive Floating Nodes (drag matches state mapping coordinate) */}
            {SKILL_NODES.map((node) => {
              const livePos = getLivePosition(node);
              const isHovered = hoveredNode?.id === node.id;
              const isConnected = hoveredNode?.connections.includes(node.id) || false;
              const nodeColor = getCategoryColor(node.category);

              return (
                <div
                  key={node.id}
                  style={{
                    position: "absolute",
                    left: `${livePos.x}%`,
                    top: `${livePos.y}%`,
                  }}
                  className="transform -translate-x-1/2 -translate-y-1/2 z-10"
                >
                  <motion.div
                    drag
                    dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
                    dragElastic={0.15}
                    whileDrag={{ scale: 1.25, cursor: "grabbing" }}
                    onDrag={(e, info) => {
                      const rect = containerRef.current?.getBoundingClientRect();
                      if (rect) {
                        const pxToPctX = (info.offset.x / rect.width) * 100;
                        const pxToPctY = (info.offset.y / rect.height) * 100;
                        setDragOffsets(prev => ({
                          ...prev,
                          [node.id]: { x: pxToPctX, y: pxToPctY }
                        }));
                      }
                    }}
                    onDragEnd={() => {
                      // Reset spring return bounce back values
                      setDragOffsets(prev => ({
                        ...prev,
                        [node.id]: { x: 0, y: 0 }
                      }));
                    }}
                    className="relative group cursor-grab"
                    onMouseEnter={() => setHoveredNode(node)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    {/* Outer Glow on hover */}
                    <div
                      style={{
                        backgroundColor: nodeColor,
                        opacity: isHovered ? 0.35 : isConnected ? 0.15 : 0,
                      }}
                      className="absolute inset-0 scale-[2.2] blur-[4px] rounded-full transition-all duration-300 pointer-events-none"
                    />

                    {/* Circle core */}
                    <div
                      style={{
                        backgroundColor: nodeColor,
                      }}
                      className={`w-3.5 h-3.5 rounded-full border-2 border-white/90 shadow-sm transition-transform duration-300 ${
                        isHovered ? "scale-125" : ""
                      }`}
                    />

                    {/* Label */}
                    <span
                      className={`absolute left-5 -top-1 font-mono text-[9px] font-bold py-0.5 px-1.5 rounded whitespace-nowrap transition-all duration-300 ${
                        isHovered
                          ? "bg-[#1C1C1E] text-[#FFF1B5] border border-neutral-700 shadow-lg scale-105"
                          : "bg-[#1C1C1E]/80 text-neutral-350 border border-neutral-800/80"
                      }`}
                    >
                      {node.name}
                    </span>

                    {/* Node Description Tooltip on Hover */}
                    {isHovered && (
                      <div 
                        className="absolute left-1/2 bottom-full mb-3 transform -translate-x-1/2 bg-[#1C1C1E] text-[#E8E4D8] border border-neutral-700 text-[10px] p-2.5 rounded-lg shadow-xl w-48 pointer-events-none z-30 font-sans"
                        style={{ scale: 1 / zoom }} // compensate zoom scale to prevent tooltip blowup
                      >
                        <div className="font-bold border-b border-neutral-800 pb-1 mb-1 font-syne text-xs" style={{ color: nodeColor }}>
                          {node.name}
                        </div>
                        <p className="leading-relaxed text-neutral-300 font-sans font-normal whitespace-normal">{node.details}</p>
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
