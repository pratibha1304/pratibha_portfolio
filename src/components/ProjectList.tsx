"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RagChatbot from "./RagChatbot";

interface Project {
  id: string;
  num: string;
  title: string;
  desc: string;
  tags: string[];
  github: string;
  caption: string;
  color: string;
}

const PROJECTS: Project[] = [
  {
    id: "rsa-crypt",
    num: "01",
    title: "RSA Cryptanalysis",
    desc: "Implemented and benchmarked 5 distinct RSA attack methods, resolving and cracking 1024-bit keys in 75 seconds using Coppersmith's lattice basis reduction attacks. Applied CRT-based mathematical optimization to boost decryption calculations by 30%.",
    tags: ["Python", "gmpy2", "sympy", "Cryptography"],
    github: "https://github.com/pratibha1304/RSA-Cryptanalysis",
    caption: "Cracked 1024-bit RSA keys via lattice-reduction in 75s.",
    color: "#C1DBE8", // Pastel Blue
  },
  {
    id: "sheshield",
    num: "02",
    title: "SheShield Safety Pipeline",
    desc: "Developed a women's safety platform with an SOS alert pipeline capturing and broadcasting geo-referenced camera frames within 2.5s of trigger. Integrated volunteer geo-routing and 500m geofencing algorithms, speeding up response times by 30%. Created for Smart India Hackathon.",
    tags: ["Python", "Twilio", "OpenCV", "MySQL", "SIH"],
    github: "https://github.com/pratibha1304/SheShield",
    caption: "Safety SOS alert routing triggered in under 2.5 seconds.",
    color: "#FFF1B5", // Buttermilk
  },
  {
    id: "peerup",
    num: "03",
    title: "PeerUp Platform",
    desc: "Architected and built a peer-matching platform end-to-end utilizing React, Node.js, and Firebase. Integrated real-time chat, role-based filtering, and a custom peer-matching algorithm. Validated as a Top-40 Startup Finalist at IIT Madras E-Summit.",
    tags: ["React", "Node.js", "Firebase", "Algorithms"],
    github: "https://github.com/pratibha1304/PeerUp",
    caption: "Matching peers semantically, bootstrapping collaboration.",
    color: "#D1E8E2", // Pastel Sage
  },
  {
    id: "rag-bot",
    num: "04",
    title: "RAG Bot Engine",
    desc: "A production-grade retriever-augmented chatbot utilizing custom prompt graphs, ChromaDB vector search, and dynamic source citations to answer complex portfolio queries accurately.",
    tags: ["LangChain", "ChromaDB", "Python", "FastAPI"],
    github: "https://github.com/pratibha1304",
    caption: "Dynamic source citations and custom prompt mapping graphs.",
    color: "#E8C1C5", // Pastel Rose
  },
  {
    id: "debugdiary",
    num: "05",
    title: "DebugDiary Bug Dungeon",
    desc: "An agentic developer memory database tool utilizing Cognee. Indexes, structures, and links past coding errors, constructing semantic relationship graphs in Neo4j to stop repeating bugs.",
    tags: ["Cognee", "Neo4j", "OpenAI", "FastAPI"],
    github: "https://github.com/pratibha1304/DebugDiary",
    caption: "Causal memory graphs in Neo4j helping you code bug-free.",
    color: "#DBC1E8", // Pastel Lavender
  }
];

interface ProjectListProps {
  activeBossIndex: number;
  onSelectProject: (index: number) => void;
  onBossComplete: (index: number) => void;
  onHpDamage: (damage: number) => void;
}

export default function ProjectList({
  activeBossIndex,
  onSelectProject,
  onBossComplete,
  onHpDamage
}: ProjectListProps) {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);

  // --- Cipher Vault (RSA) Game States ---
  const [vaultTimer, setVaultTimer] = useState(75);
  const [vaultState, setVaultState] = useState<"locked" | "cracking" | "open">("locked");
  const vaultIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startVaultCrack = () => {
    if (vaultState !== "locked") return;
    setVaultState("cracking");
    let ticks = 75;
    vaultIntervalRef.current = setInterval(() => {
      ticks -= 5;
      if (ticks <= 0) {
        clearInterval(vaultIntervalRef.current!);
        setVaultTimer(0);
        setVaultState("open");
        onBossComplete(0);
      } else {
        setVaultTimer(ticks);
      }
    }, 80);
  };

  // --- SheShield Radar States ---
  const [radarRadius, setRadarRadius] = useState(0);
  const [radarActive, setRadarActive] = useState(false);

  const triggerRadar = () => {
    if (radarActive) return;
    setRadarActive(true);
    setRadarRadius(0);
    const interval = setInterval(() => {
      setRadarRadius((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          onBossComplete(1);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  // --- PeerUp Node States ---
  const [nodePairs, setNodePairs] = useState<{ id: number; connected: boolean; x1: number; y1: number; x2: number; y2: number }[]>([
    { id: 1, connected: false, x1: 20, y1: 30, x2: 80, y2: 30 },
    { id: 2, connected: false, x1: 30, y1: 70, x2: 70, y2: 70 },
    { id: 3, connected: false, x1: 15, y1: 50, x2: 85, y2: 50 }
  ]);

  const connectNodes = () => {
    setNodePairs((prev) => prev.map(p => ({ ...p, connected: true })));
    setTimeout(() => {
      onBossComplete(2);
    }, 600);
  };

  // --- DebugDiary Bug Dungeon Runner States ---
  const [gameState, setGameState] = useState<"idle" | "run" | "jump" | "stumble" | "victory">("idle");
  const [bugPosition, setBugPosition] = useState(100);
  const gameIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const gameStateRef = useRef(gameState);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  const startDungeonRun = () => {
    if (gameStateRef.current !== "idle" && gameStateRef.current !== "stumble") return;
    setGameState("run");
    setBugPosition(100);

    let progress = 0;
    let bPos = 100;
    let hitCooldown = false;

    gameIntervalRef.current = setInterval(() => {
      progress += 2;
      bPos -= 4;
      if (bPos < -10) bPos = 100;
      setBugPosition(bPos);

      const isColliding = bPos > 10 && bPos < 25;
      if (isColliding && gameStateRef.current === "run" && !hitCooldown) {
        hitCooldown = true;
        setGameState("stumble");
        onHpDamage(12);
        setTimeout(() => {
          setGameState("run");
          hitCooldown = false;
        }, 800);
      }

      if (progress >= 100) {
        clearInterval(gameIntervalRef.current!);
        setGameState("victory");
        onBossComplete(4);
      }
    }, 120);
  };

  useEffect(() => {
    return () => {
      if (vaultIntervalRef.current) clearInterval(vaultIntervalRef.current);
      if (gameIntervalRef.current) clearInterval(gameIntervalRef.current);
    };
  }, []);

  return (
    <section id="projects" className="w-full bg-[#1C1C1E] text-[#E8E4D8] py-24 px-6 select-none z-10 relative">
      <div className="max-w-7xl mx-auto mb-12 border-b border-neutral-800 pb-4">
        <h2 className="text-2xl md:text-4xl font-bold font-syne tracking-tight text-white">
          02 Selected Projects
        </h2>
      </div>

      {/* Outer Grid Wrapper (Combined Hover Region) */}
      <div 
        className="relative w-full max-w-5xl mx-auto py-8 px-4"
        onMouseLeave={() => setHoveredProject(null)}
      >
        {/* 3D Curved Cards Deck Constellation */}
        <div className="flex flex-wrap md:flex-nowrap justify-center items-stretch gap-6 perspective-[1000px] overflow-visible w-full select-none">
          {PROJECTS.map((project, idx) => {
            const isActive = activeBossIndex === idx;
            const isHovered = hoveredProject?.id === project.id;
            const diff = idx - activeBossIndex;

            // Curved transformations
            const rotateY = diff * -12;
            const translateZ = Math.abs(diff) * -25;
            const translateY = Math.abs(diff) * 4;
            const scale = isHovered ? 1.08 : 0.95;
            const zIndex = 20 - Math.abs(diff);

            return (
              <div
                key={project.id}
                className="relative transition-all duration-300 group"
                onMouseEnter={() => {
                  onSelectProject(idx);
                  setHoveredProject(project);
                }}
              >
                {/* Card Container with custom pastel background */}
                <motion.div
                  style={{
                    transform: `rotateY(${rotateY}deg) translateZ(${translateZ}px) translateY(${translateY}px) scale(${scale})`,
                    zIndex: zIndex,
                    transformStyle: "preserve-3d",
                    backgroundColor: project.color,
                    borderColor: isHovered || isActive ? "#161616" : "rgba(0, 0, 0, 0.1)",
                    boxShadow: isHovered || isActive 
                      ? `0 15px 35px ${project.color}35`
                      : "0 4px 15px rgba(0,0,0,0.15)",
                  }}
                  className="w-44 md:w-52 h-72 md:h-80 rounded-xl p-5 flex flex-col justify-between cursor-pointer transition-all duration-500 relative border text-[#161616]"
                >
                  {/* Subtle float motion nested inside cards so it doesn't break 3D curves */}
                  <motion.div
                    animate={{
                      y: isHovered ? 0 : [0, -6, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.45
                    }}
                    className="w-full h-full flex flex-col justify-between"
                  >
                    {/* Header Info */}
                    <div className="flex justify-between items-start">
                      <span className="font-syne font-extrabold text-xl tracking-tighter opacity-80">
                        {project.num}
                      </span>
                    </div>

                    {/* Pixel Art Style SVG Visualizer inside Card (animated on hover) */}
                    <div className="flex-1 w-full flex items-center justify-center my-4 relative h-20 overflow-hidden bg-white/35 rounded-lg border border-black/5">
                      {project.id === "rsa-crypt" && (
                        <motion.svg 
                          viewBox="0 0 10 10" 
                          className="w-12 h-12 fill-neutral-800"
                          animate={isHovered ? { rotate: [0, 15, -15, 0], scale: 1.1 } : {}}
                          transition={{ duration: 0.8, repeat: Infinity }}
                        >
                          <rect x="3" y="1" width="4" height="4" />
                          <rect x="4" y="2" width="2" height="2" fill={project.color} />
                          <rect x="4" y="5" width="2" height="4" />
                          <rect x="6" y="6" width="2" height="1" />
                          <rect x="6" y="8" width="2" height="1" />
                        </motion.svg>
                      )}
                      {project.id === "sheshield" && (
                        <motion.svg 
                          viewBox="0 0 10 10" 
                          className="w-12 h-12 fill-neutral-800"
                          animate={isHovered ? { scale: [1, 1.15, 1] } : {}}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <rect x="2" y="1" width="6" height="1" />
                          <rect x="1" y="2" width="8" height="3" />
                          <rect x="2" y="5" width="6" height="1" />
                          <rect x="3" y="6" width="4" height="1" />
                          <rect x="4" y="7" width="2" height="2" />
                        </motion.svg>
                      )}
                      {project.id === "peerup" && (
                        <motion.svg 
                          viewBox="0 0 10 10" 
                          className="w-12 h-12 fill-neutral-800"
                          animate={isHovered ? { x: [-2, 2, -2] } : {}}
                          transition={{ duration: 1.2, repeat: Infinity }}
                        >
                          <rect x="1" y="2" width="2" height="2" />
                          <rect x="0" y="4" width="4" height="3" />
                          <rect x="7" y="2" width="2" height="2" />
                          <rect x="6" y="4" width="4" height="3" />
                          <rect x="4" y="3" width="2" height="1" />
                        </motion.svg>
                      )}
                      {project.id === "rag-bot" && (
                        <motion.svg 
                          viewBox="0 0 10 10" 
                          className="w-12 h-12 fill-neutral-800"
                          animate={isHovered ? { y: [-3, 3, -3] } : {}}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <rect x="2" y="1" width="6" height="1" />
                          <rect x="1" y="2" width="8" height="5" />
                          <rect x="3" y="4" width="1" height="1" fill={project.color} />
                          <rect x="6" y="4" width="1" height="1" fill={project.color} />
                          <rect x="3" y="6" width="4" height="1" fill={project.color} />
                        </motion.svg>
                      )}
                      {project.id === "debugdiary" && (
                        <motion.svg 
                          viewBox="0 0 10 10" 
                          className="w-12 h-12 fill-neutral-800"
                          animate={isHovered ? { rotate: [-10, 10, -10] } : {}}
                          transition={{ duration: 0.4, repeat: Infinity }}
                        >
                          <rect x="3" y="2" width="4" height="5" />
                          <rect x="2" y="1" width="1" height="1" />
                          <rect x="7" y="1" width="1" height="1" />
                          <rect x="1" y="3" width="2" height="1" />
                          <rect x="7" y="3" width="2" height="1" />
                          <rect x="1" y="5" width="2" height="1" />
                          <rect x="7" y="5" width="2" height="1" />
                        </motion.svg>
                      )}
                    </div>

                    {/* Footer Details */}
                    <div className="flex flex-col space-y-1 text-left mt-auto">
                      <h4 className="font-syne font-bold text-xs md:text-sm leading-snug tracking-tight">
                        {project.title}
                      </h4>
                      <p className="font-serif italic text-[9px] text-neutral-700 line-clamp-2">
                        {project.caption}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Hover Popup Detail Panel - Expands to cover a LARGER area over the grid limits (-inset-4) */}
        <AnimatePresence>
          {hoveredProject && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              style={{
                backgroundColor: hoveredProject.color,
                borderColor: "#161616",
                boxShadow: `0 20px 45px rgba(0,0,0,0.22)`
              }}
              className="absolute -inset-x-2 -inset-y-2 z-40 border-2 rounded-2xl p-8 flex flex-col justify-between text-[#161616]"
            >
              {/* popup header */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center w-full h-full">
                
                <div className="md:col-span-7 flex flex-col space-y-4 h-full justify-center">
                  <div className="flex items-center space-x-3">
                    <span className="font-sans text-[10px] font-bold px-2.5 py-0.5 rounded border border-neutral-800 text-neutral-800">
                      Project {hoveredProject.num}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {hoveredProject.tags.map((tag, i) => (
                        <span key={i} className="font-sans text-[10px] font-semibold bg-white/40 text-neutral-800 px-2 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="text-xl md:text-3xl font-bold font-syne tracking-tight text-neutral-900 leading-tight">
                    {hoveredProject.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-neutral-800 leading-relaxed max-w-lg">
                    {hoveredProject.desc}
                  </p>
                  <div className="pt-1 flex space-x-3">
                    <a
                      href={hoveredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 border border-neutral-800 rounded-lg text-[10px] font-bold bg-neutral-900 text-white transition-all duration-200 hover:bg-neutral-800"
                    >
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 mr-1.5 fill-current" stroke="none" style={{ width: "14px", height: "14px" }}>
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>

                {/* Interactive sandbox */}
                <div className="md:col-span-5 flex flex-col space-y-3 h-full justify-center">
                  {hoveredProject.id === "rsa-crypt" && (
                    <div className="border border-black/10 rounded-lg p-4 bg-white/20 flex flex-col space-y-3">
                      <span className="text-[9px] font-mono font-bold text-neutral-800">LATTICE_DECRYPTOR</span>
                      <div className="bg-white/40 border border-black/10 rounded py-2.5 text-center font-mono">
                        <div className="text-3xl font-bold text-[#161616]">{vaultTimer}s</div>
                      </div>
                      <button onClick={startVaultCrack} className="px-2 py-1.5 bg-red-600 text-white rounded font-bold text-[10px] uppercase hover:bg-red-700">Solve</button>
                    </div>
                  )}
                  {hoveredProject.id === "sheshield" && (
                    <div className="border border-black/10 rounded-lg p-4 bg-white/20 flex flex-col space-y-3">
                      <div className="bg-white/40 border border-black/10 rounded p-4 flex justify-center items-center">
                        <div className="w-16 h-16 rounded-full border border-black/20 flex items-center justify-center relative">
                          <div style={{ width: `${radarRadius}%`, height: `${radarRadius}%` }} className="rounded-full border border-red-500/40 bg-red-500/10 transition-all" />
                        </div>
                      </div>
                      <button onClick={triggerRadar} className="px-2 py-1.5 bg-red-600 text-white rounded font-bold text-[10px] uppercase hover:bg-red-700">Trigger Alert</button>
                    </div>
                  )}
                  {hoveredProject.id === "peerup" && (
                    <div className="border border-black/10 rounded-lg p-4 bg-white/20 flex flex-col space-y-3">
                      <div className="bg-white/40 border border-black/10 rounded p-2 h-[80px]">
                        <svg className="w-full h-full">
                          {nodePairs.map((pair, idx) => (
                            <line key={idx} x1={`${pair.x1}%`} y1={`${pair.y1}%`} x2={`${pair.x2}%`} y2={`${pair.y2}%`} stroke={pair.connected ? "#161616" : "rgba(0,0,0,0.15)"} strokeWidth="1.5" />
                          ))}
                        </svg>
                      </div>
                      <button onClick={connectNodes} className="px-2 py-1.5 bg-red-600 text-white rounded font-bold text-[10px] uppercase hover:bg-red-700">Connect</button>
                    </div>
                  )}
                  {hoveredProject.id === "rag-bot" && (
                    <div className="border border-black/10 rounded-lg p-2 bg-white/20 flex flex-col h-[170px]">
                      <RagChatbot />
                    </div>
                  )}
                  {hoveredProject.id === "debugdiary" && (
                    <div className="border border-black/10 rounded-lg p-4 bg-white/20 flex flex-col space-y-3">
                      <div className="bg-white/40 border border-black/10 rounded relative h-[80px] overflow-hidden">
                        <div className="absolute left-6 bottom-0 w-6 h-6 flex items-center justify-center z-10">🐧</div>
                        {gameState === "run" && <div style={{ left: `${bugPosition}%` }} className="absolute bottom-2 w-5 h-5 animate-bounce">👾</div>}
                      </div>
                      <button onClick={startDungeonRun} className="px-2 py-1.5 bg-red-600 text-white rounded font-bold text-[10px] uppercase hover:bg-red-700">Run</button>
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
