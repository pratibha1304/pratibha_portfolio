"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface IllustrationProps {
  cursorPos: { x: number; y: number } | null;
  onTriggerQuery?: (query: string) => void;
}

// Restrained, cohesive editorial pixel palette matching the portfolio & Ask-the-Pond aesthetic
const PIXEL_PALETTE: Record<string, string> = {
  ".": "transparent",
  K: "#222225", // Deep charcoal ink
  D: "#4A4A50", // Dark slate
  G: "#7E7E85", // Mid cool grey
  L: "#B8B8BE", // Soft mist grey
  P: "#E3E1DA", // Graph shadow / paper edge
  W: "#FCFBF7", // Crisp warm white
  C: "#EFE6D5", // Warm cream / skin / pages
  N: "#DFD1BA", // Shaded cream
  O: "#DF6B41", // Terracotta orange
  R: "#B54824", // Deep terracotta shadow
  T: "#EE916D", // Soft peach highlight
  Y: "#DFAA2A", // Golden ochre
  B: "#F4D675", // Soft butter yellow
  S: "#6EA88F", // Sage green (plant leaves)
  M: "#9FD3B8", // Mint highlight
  U: "#6392B0", // Slate blue
  V: "#86AFC9", // Light slate blue
};

interface PixelLayerProps {
  rows: string[];
  marks?: Record<string, string>;
  tileSize?: number;
  offsetX?: number;
  offsetY?: number;
}

function PixelLayer({
  rows,
  marks = {},
  tileSize = 4.5,
  offsetX = 0,
  offsetY = 0,
}: PixelLayerProps) {
  return (
    <g transform={`translate(${offsetX}, ${offsetY})`}>
      {rows.map((row, rIdx) =>
        row.split("").map((ch, cIdx) => {
          const fill = PIXEL_PALETTE[ch];
          if (!fill || fill === "transparent") return null;
          const x = cIdx * tileSize;
          const y = rIdx * tileSize;
          const mark = marks[`${rIdx},${cIdx}`];
          const isDark = ch === "K" || ch === "D" || ch === "R" || ch === "U";

          return (
            <g key={`${rIdx}-${cIdx}`}>
              <rect
                x={x + 0.25}
                y={y + 0.25}
                width={tileSize - 0.5}
                height={tileSize - 0.5}
                rx={0.35}
                fill={fill}
              />
              {mark && (
                <text
                  x={x + tileSize / 2}
                  y={y + tileSize * 0.74}
                  textAnchor="middle"
                  fontSize={tileSize * 0.62}
                  fontFamily="var(--font-mono), monospace"
                  fontWeight={600}
                  fill={isDark ? "rgba(255,255,255,0.65)" : "rgba(28,28,30,0.5)"}
                >
                  {mark}
                </text>
              )}
            </g>
          );
        })
      )}
    </g>
  );
}

function useCursorProximity(
  ref: React.RefObject<HTMLDivElement | null>,
  cursorPos: { x: number; y: number } | null,
  maxDist = 230
) {
  const [offset, setOffset] = useState({ dx: 0, dy: 0, near: false });

  useEffect(() => {
    if (!cursorPos || !ref.current) {
      setOffset({ dx: 0, dy: 0, near: false });
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const vx = cursorPos.x - cx;
    const vy = cursorPos.y - cy;
    const dist = Math.hypot(vx, vy);

    if (dist < maxDist && dist > 0.1) {
      const strength = 1 - dist / maxDist;
      setOffset({
        dx: (vx / dist) * strength,
        dy: (vy / dist) * strength,
        near: true,
      });
    } else {
      setOffset({ dx: 0, dy: 0, near: false });
    }
  }, [cursorPos, maxDist, ref]);

  return offset;
}

/* 1. Hero Centerpiece: Pixel Builder Typing on Laptop + Flickering Code Screen + Rising Coffee Steam */
export function LaptopCharacter({ cursorPos, onTriggerQuery }: IllustrationProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { dx, near } = useCursorProximity(ref, cursorPos, 260);
  const [tick, setTick] = useState(0);
  const [excited, setExcited] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const id = setInterval(() => {
      setTick((t) => (t + 1) % 16);
    }, 220);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);

  const isPausedThinking = tick >= 11 && tick <= 13;
  const isBlinking = tick === 12;
  const leftHandUp = !isPausedThinking && tick % 2 === 0;
  const rightHandUp = !isPausedThinking && tick % 2 === 1;
  const headBob = tick === 11 || tick === 12 || tick === 4;
  const steamPhase = tick % 4;
  const lookOffset = dx > 0.25 ? 1 : dx < -0.25 ? -1 : 0;

  const ts = 4.5;

  const getEyeRow = () => {
    if (isBlinking) return ".KKGGGGGGKK..";
    if (lookOffset === 1) return ".KKCKCCCKCK..";
    if (lookOffset === -1) return ".KKKCCKCCCK..";
    return ".KKCKCCCKCK..";
  };

  const headRows = [
    "...KKKKKKK...",
    "..KKKKKKKKK..",
    ".KKKKKKKKKKK.",
    ".KKCCCCCCCKK.",
    getEyeRow(),
    ".KKCCCCCCCKK.",
    "..KCCCCCCCK..",
    "...KCCCCCK...",
  ];

  const torsoRows = [
    "...OOOOOOO...",
    "..OOTTOOTOO..",
    ".OOOOOOOOOOO.",
    ".OOROOOOOROO.",
  ];

  // Active flickering code lines on laptop monitor
  const codeLine1 =
    tick % 3 === 0 ? "..KDDYBWWBWDK.." : tick % 3 === 1 ? "..KDWWYBWWDDK.." : "..KDDWWOOYDDK..";
  const codeLine2 =
    tick % 2 === 0 ? "..KDDWGGWWWDK.." : "..KDDOOWWGDDK..";

  const laptopRows = [
    "..KKKKKKKKKKK..",
    "..KDDDDDDDDDK..",
    codeLine1,
    codeLine2,
    "..KDDDDDDDDDK..",
    ".KLLLLLLLLLLLK.",
  ];

  const deskRows = [
    "PPPPPPPPPPPPPPPPPPPPPPPPP",
    ".NNNNNNNNNNNNNNNNNNNNNNN.",
  ];

  const mugRows = [
    "KKKK",
    "KOOK",
    "KCCK",
    "KCCK",
    "KKKK",
  ];

  const handleClick = () => {
    setExcited(true);
    setTimeout(() => setExcited(false), 850);
    onTriggerQuery?.("How does DebugDiary 2.0 work?");
  };

  return (
    <div
      ref={ref}
      onClick={handleClick}
      className="relative cursor-pointer select-none group"
      title="3am builder · Click to ask about DebugDiary 2.0"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <motion.svg
        width="138"
        height="96"
        viewBox="0 0 138 96"
        className="overflow-visible"
        animate={excited && !shouldReduceMotion ? { y: [0, -7, 0] } : undefined}
        transition={{ duration: 0.4 }}
        aria-hidden="true"
      >
        <ellipse cx="69" cy="89" rx="52" ry="4.5" fill="#1C1C1E" fillOpacity="0.06" />
        <PixelLayer rows={deskRows} tileSize={ts} offsetX={12} offsetY={78} />

        {/* Head: typing nod + subtle cursor lean */}
        <motion.g
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: headBob ? 2 : 0,
                  rotate: near ? dx * 4 : 0,
                }
          }
          transition={{ duration: 0.22 }}
          style={{ transformBox: "fill-box", transformOrigin: "bottom center" }}
        >
          <PixelLayer
            rows={headRows}
            marks={{ "1,4": "0", "1,7": "1", "6,6": "." }}
            tileSize={ts}
            offsetX={33}
            offsetY={6}
          />
        </motion.g>

        <PixelLayer
          rows={torsoRows}
          marks={{ "2,4": "A", "2,8": "I" }}
          tileSize={ts}
          offsetX={33}
          offsetY={42}
        />

        {/* Independent Typing Pixel Hands */}
        <rect
          x={37}
          y={leftHandUp ? 47 : 53}
          width={6}
          height={6}
          rx={0.5}
          fill={PIXEL_PALETTE.C}
          stroke={PIXEL_PALETTE.K}
          strokeWidth={0.8}
        />
        <rect
          x={82}
          y={rightHandUp ? 47 : 53}
          width={6}
          height={6}
          rx={0.5}
          fill={PIXEL_PALETTE.C}
          stroke={PIXEL_PALETTE.K}
          strokeWidth={0.8}
        />

        {/* Active Pixel Laptop */}
        <PixelLayer
          rows={laptopRows}
          marks={{
            "2,4": tick % 2 === 0 ? ">" : "_",
            "2,7": tick % 3 === 0 ? "1" : "0",
          }}
          tileSize={ts}
          offsetX={28}
          offsetY={53}
        />

        {/* Mug + Continuously Rising Steam Pixels */}
        <PixelLayer
          rows={mugRows}
          marks={{ "2,1": "3", "2,2": "a" }}
          tileSize={4.2}
          offsetX={101}
          offsetY={58}
        />
        <g fill={PIXEL_PALETTE.G}>
          <rect
            x={104}
            y={52 - steamPhase * 3.5}
            width={4}
            height={4}
            opacity={steamPhase === 3 ? 0.15 : 0.75}
          />
          <rect
            x={110}
            y={50 - ((steamPhase + 2) % 4) * 3.5}
            width={4}
            height={4}
            opacity={steamPhase === 1 ? 0.2 : 0.7}
          />
        </g>

        {excited && !shouldReduceMotion && (
          <g fill={PIXEL_PALETTE.Y}>
            <rect x="20" y="14" width="5" height="5" />
            <rect x="100" y="10" width="5" height="5" />
            <rect x="108" y="20" width="4" height="4" fill={PIXEL_PALETTE.O} />
          </g>
        )}
      </motion.svg>
    </div>
  );
}

/* 2. Upper-Left: Gliding & Banking Pixel Paper Plane + Sequential Contrail */
export function PaperPlane({ cursorPos, onTriggerQuery }: IllustrationProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { dx, dy, near } = useCursorProximity(ref, cursorPos, 190);
  const [swoosh, setSwoosh] = useState(false);
  const [trailPhase, setTrailPhase] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const t = setInterval(() => setTrailPhase((p) => (p + 1) % 4), 300);
    return () => clearInterval(t);
  }, [shouldReduceMotion]);

  const ts = 4.5;
  const cloudRows = [
    "...LLLLL...",
    ".LLWWWWWL..",
    "LWWWWWWWWL.",
    ".PPPPPPPP..",
  ];

  const planeRows = [
    ".........KK.",
    ".......KKWK.",
    ".....KKWWOK.",
    "...KKWWWROK.",
    ".KKWWWWWRKK.",
    "KKCCCCCRK...",
    "...KKCCOK...",
    ".....KKK....",
  ];

  const handleClick = () => {
    setSwoosh(true);
    setTimeout(() => setSwoosh(false), 850);
    onTriggerQuery?.("Tell me about Voice-Enabled Hindi RAG");
  };

  return (
    <div
      ref={ref}
      onClick={handleClick}
      className="cursor-pointer select-none opacity-95 hover:opacity-100 transition-opacity"
      title="Pixel paper plane · Click to ask about Voice-Enabled Hindi RAG"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <svg width="132" height="86" viewBox="0 0 132 86" className="overflow-visible" aria-hidden="true">
        {/* Drifting Cloudlet */}
        <motion.g
          animate={shouldReduceMotion ? undefined : { x: [-4, 5, -4] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <PixelLayer rows={cloudRows} tileSize={4} offsetX={8} offsetY={12} />
        </motion.g>

        {/* Sequential Animated Pixel Contrail */}
        <g fill={PIXEL_PALETTE.G}>
          <rect x="14" y="60" width="4" height="4" opacity={trailPhase === 0 ? 0.85 : 0.2} />
          <rect x="24" y="63" width="4" height="4" opacity={trailPhase === 1 ? 0.85 : 0.2} />
          <rect x="34" y="60" width="4" height="4" opacity={trailPhase === 2 ? 0.85 : 0.2} />
          <rect x="44" y="55" width="4" height="4" opacity={trailPhase === 3 ? 0.85 : 0.2} />
        </g>

        {/* Gliding & Banking Pixel Plane */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={
            shouldReduceMotion
              ? undefined
              : swoosh
              ? { x: [0, 22, -8, 0], y: [0, -18, -4, 0], rotate: [0, -18, 10, 0] }
              : {
                  x: [-10, 14, 16, -6, -10],
                  y: [4, -10, -8, 6, 4],
                  rotate: [-5, -10, -2, 6, -5],
                }
          }
          transition={
            swoosh
              ? { duration: 0.8, ease: "easeInOut" }
              : {
                  duration: 5.8,
                  times: [0, 0.35, 0.52, 0.82, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <PixelLayer
            rows={planeRows}
            marks={{ "4,6": ">", "5,4": "0", "5,5": "1" }}
            tileSize={ts}
            offsetX={52 + (near ? -dx * 6 : 0)}
            offsetY={16 + (near ? -dy * 6 : 0)}
          />
        </motion.g>
      </svg>
    </div>
  );
}

/* 3. Left-Middle: Animated AI Pixel Robot (Pulsing Antenna, Neural Chest Core, Waving Arm, Blinking Eyes) */
export function PixelRobot({ cursorPos, onTriggerQuery }: IllustrationProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { dx, near } = useCursorProximity(ref, cursorPos, 220);
  const [tick, setTick] = useState(0);
  const [excited, setExcited] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const id = setInterval(() => {
      setTick((t) => (t + 1) % 12);
    }, 280);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);

  const ts = 4.4;
  const isBlinking = tick === 9;
  const antennaLit = tick % 2 === 0 || near || excited;
  const wavePhase = tick % 4;
  const lookShift = dx > 0.25 ? 1 : dx < -0.25 ? -1 : 0;

  const eyeRow = isBlinking
    ? ".KGGGGGGGGK."
    : lookShift === 1
    ? ".KWKWKWKWKK."
    : lookShift === -1
    ? ".KKWKWKWKWK."
    : ".KWKWWWWKWK.";

  const headRows = [
    "...KKKKKK...",
    "..KVVVVVVK..",
    ".KVVVVVVVVK.",
    eyeRow,
    ".KVVVVVVVVK.",
    "..KKKKKKKK..",
  ];

  // Animated AI neural equalizer pattern inside chest screen
  const chestRow =
    wavePhase === 0
      ? "KUUKOYYOKUUK"
      : wavePhase === 1
      ? "KUUKYOOYKUUK"
      : wavePhase === 2
      ? "KUUKWWYYKUUK"
      : "KUUKYWWOKUUK";

  const bodyRows = [
    ".KKKKKKKKKK.",
    "KUUUUUUUUUUK",
    chestRow,
    "KUUKCCCCKUUK",
    "KUUUUUUUUUUK",
    ".KKKKKKKKKK.",
  ];

  const armRows = ["KK", "KC", "KO", "KK"];

  const legRows = [
    ".KK....KK.",
    ".KK....KK.",
    "KKK....KKK",
  ];

  const handleClick = () => {
    setExcited(true);
    setTimeout(() => setExcited(false), 850);
    onTriggerQuery?.("Tell me about Voice-Enabled Hindi RAG");
  };

  return (
    <div
      ref={ref}
      onClick={handleClick}
      className="cursor-pointer select-none"
      title="AI Robot · Click to ask about AI & RAG projects"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <motion.svg
        width="104"
        height="98"
        viewBox="0 0 104 98"
        className="overflow-visible"
        animate={
          shouldReduceMotion
            ? undefined
            : excited
            ? { y: [0, -8, 0] }
            : { y: [0, -3, 0] }
        }
        transition={{
          duration: excited ? 0.45 : 3.6,
          repeat: excited ? 0 : Infinity,
          ease: "easeInOut",
        }}
        aria-hidden="true"
      >
        <ellipse cx="52" cy="90" rx="28" ry="4" fill="#1C1C1E" fillOpacity="0.07" />

        {/* Emitting Radio Signal Pixels Above Antenna */}
        {!shouldReduceMotion && (
          <g fill={PIXEL_PALETTE.O}>
            <rect
              x="41"
              y="2"
              width="3.5"
              height="3.5"
              opacity={tick % 3 === 0 ? 0.85 : 0.15}
            />
            <rect
              x="59"
              y="2"
              width="3.5"
              height="3.5"
              opacity={tick % 3 === 1 ? 0.85 : 0.15}
            />
            <rect
              x="36"
              y="-3"
              width="3.5"
              height="3.5"
              opacity={tick % 3 === 2 ? 0.7 : 0.1}
              fill={PIXEL_PALETTE.Y}
            />
            <rect
              x="64"
              y="-3"
              width="3.5"
              height="3.5"
              opacity={tick % 3 === 2 ? 0.7 : 0.1}
              fill={PIXEL_PALETTE.Y}
            />
          </g>
        )}

        {/* Pulsing Antenna */}
        <rect x="50" y="9" width="4.4" height="7" fill={PIXEL_PALETTE.K} />
        <rect
          x="48"
          y="4"
          width="8"
          height="6"
          rx="1"
          fill={antennaLit ? PIXEL_PALETTE.O : PIXEL_PALETTE.Y}
          stroke={PIXEL_PALETTE.K}
          strokeWidth="1"
        />

        {/* Robot Head (nods + tracks cursor) */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "bottom center" }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: tick === 10 || tick === 11 ? 1.5 : 0,
                  rotate: near ? dx * 5 : [-3, 3, -3],
                }
          }
          transition={{ duration: near ? 0.25 : 4.4, repeat: near ? 0 : Infinity, ease: "easeInOut" }}
        >
          <PixelLayer
            rows={headRows}
            marks={{ "1,4": "0", "1,5": "1" }}
            tileSize={ts}
            offsetX={26}
            offsetY={15}
          />
        </motion.g>

        {/* Left Waving Pixel Arm */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "top right" }}
          animate={
            shouldReduceMotion
              ? undefined
              : excited
              ? { rotate: [0, 38, -14, 34, 0] }
              : { rotate: [0, 26, -6, 22, 0, 0] }
          }
          transition={
            excited
              ? { duration: 0.6 }
              : {
                  duration: 4.8,
                  times: [0, 0.2, 0.35, 0.5, 0.68, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <PixelLayer rows={armRows} tileSize={ts} offsetX={16} offsetY={45} />
        </motion.g>

        {/* Right Articulating Pixel Arm (out of phase) */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "top left" }}
          animate={shouldReduceMotion ? undefined : { rotate: [0, -14, 6, -10, 0] }}
          transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <PixelLayer rows={armRows} tileSize={ts} offsetX={80} offsetY={45} />
        </motion.g>

        {/* Robot Torso with Live Neural Core */}
        <PixelLayer
          rows={bodyRows}
          marks={{ "3,4": "A", "3,7": "I" }}
          tileSize={ts}
          offsetX={26}
          offsetY={43}
        />

        {/* Robot Legs */}
        <PixelLayer rows={legRows} tileSize={ts} offsetX={30} offsetY={71} />

        {excited && !shouldReduceMotion && (
          <g fill={PIXEL_PALETTE.Y}>
            <rect x="14" y="12" width="4.5" height="4.5" />
            <rect x="84" y="14" width="4.5" height="4.5" fill={PIXEL_PALETTE.O} />
          </g>
        )}
      </motion.svg>
    </div>
  );
}

/* 4. Lower-Left: Swaying Pixel Plant + Actively Sketching Pencil & Sketchbook */
export function SwayingPlant({ cursorPos, onTriggerQuery }: IllustrationProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { dx, near } = useCursorProximity(ref, cursorPos, 200);
  const [rustle, setRustle] = useState(false);

  const ts = 4.2;

  const leftLeafRows = [
    ".KKK...",
    "KMMMK..",
    ".KSSMK.",
    "..KSSK.",
    "....KK.",
  ];
  const centerLeafRows = [
    ".KK.",
    "KMKK",
    "KSSK",
    "KSSK",
    ".KK.",
  ];
  const rightLeafRows = [
    "...KKK.",
    "..KMMMK",
    ".KMSSK.",
    ".KSSK..",
    ".KK....",
  ];
  const potRows = [
    "KKKKKKKKKK",
    "KOOOOOOOOO",
    ".KRRRRRRK.",
    ".KROOOORK.",
    "..KKKKKK..",
  ];

  const sketchbookRows = [
    ".KKKKKKKKKK.",
    "KWWWKCCKWWWK",
    "KWGGKCCKWOWK",
    "KWWWKCCKWYYK",
    "KCCCNCCKCCCK",
    ".KKKKKKKKKK.",
  ];

  const handleClick = () => {
    setRustle(true);
    setTimeout(() => setRustle(false), 800);
    onTriggerQuery?.("What are her hobbies and creative side?");
  };

  return (
    <div
      ref={ref}
      onClick={handleClick}
      className="cursor-pointer select-none"
      title="Plant & sketchbook · Click to ask about hobbies & creative side"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <svg width="132" height="94" viewBox="0 0 132 94" className="overflow-visible" aria-hidden="true">
        <ellipse cx="64" cy="86" rx="48" ry="4" fill="#1C1C1E" fillOpacity="0.06" />

        {/* Left Leaf Swaying */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "bottom right" }}
          animate={
            shouldReduceMotion
              ? undefined
              : { rotate: rustle ? [-14, 14, -8, 0] : [-7, 5 + (near ? -dx * 5 : 0), -7] }
          }
          transition={{ duration: rustle ? 0.6 : 3.6, repeat: rustle ? 0 : Infinity, ease: "easeInOut" }}
        >
          <PixelLayer rows={leftLeafRows} marks={{ "1,2": "*" }} tileSize={ts} offsetX={10} offsetY={34} />
        </motion.g>

        {/* Center Tall Leaf Swaying */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "bottom center" }}
          animate={
            shouldReduceMotion
              ? undefined
              : { rotate: rustle ? [-10, 10, -5, 0] : [-5, 6, -5] }
          }
          transition={{ duration: rustle ? 0.65 : 4.4, repeat: rustle ? 0 : Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <PixelLayer rows={centerLeafRows} marks={{ "2,1": "+" }} tileSize={ts} offsetX={28} offsetY={20} />
        </motion.g>

        {/* Right Leaf Swaying */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "bottom left" }}
          animate={
            shouldReduceMotion
              ? undefined
              : { rotate: rustle ? [12, -12, 6, 0] : [7, -6 + (near ? -dx * 5 : 0), 7] }
          }
          transition={{ duration: rustle ? 0.62 : 3.9, repeat: rustle ? 0 : Infinity, ease: "easeInOut", delay: 0.25 }}
        >
          <PixelLayer rows={rightLeafRows} marks={{ "1,4": "~" }} tileSize={ts} offsetX={36} offsetY={32} />
        </motion.g>

        <PixelLayer rows={potRows} marks={{ "3,4": "0", "3,5": "1" }} tileSize={ts} offsetX={16} offsetY={54} />

        <PixelLayer
          rows={sketchbookRows}
          marks={{ "2,2": "/", "2,9": "*" }}
          tileSize={ts}
          offsetX={66}
          offsetY={58}
        />

        {/* Pencil Actively Sketching on Sketchbook */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "bottom left" }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, -6, 2, -4, 0, 0],
                  y: [0, -3, 1, -2, 0, 0],
                  rotate: [0, -10, 6, -6, 0, 0],
                }
          }
          transition={{
            duration: 4.6,
            times: [0, 0.2, 0.34, 0.48, 0.65, 1],
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <rect x="108" y="48" width="4" height="4" fill={PIXEL_PALETTE.O} />
          <rect x="104" y="52" width="4" height="4" fill={PIXEL_PALETTE.Y} />
          <rect x="100" y="56" width="4" height="4" fill={PIXEL_PALETTE.Y} />
          <rect x="96" y="60" width="4" height="4" fill={PIXEL_PALETTE.C} />
          <rect x="93" y="63" width="3" height="3" fill={PIXEL_PALETTE.K} />
        </motion.g>
      </svg>
    </div>
  );
}

/* 5. Upper-Right: Expressive Twinkling Pixel Star Character */
export function BlinkingStar({ cursorPos, onTriggerQuery }: IllustrationProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { dx, near } = useCursorProximity(ref, cursorPos, 190);
  const [frame, setFrame] = useState(0);
  const [popped, setPopped] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const t = setInterval(() => setFrame((f) => (f + 1) % 8), 340);
    return () => clearInterval(t);
  }, [shouldReduceMotion]);

  const isBlink = frame === 6;
  const eyeRow = isBlink
    ? ".KYGGYYYYGGYK."
    : dx > 0.3
    ? ".KYYKYYYYKYYK."
    : ".KYKYYYYYYKYK.";

  const starRows = [
    "......KK......",
    ".....KYYK.....",
    "....KYBBYK....",
    ".KKKKYYYYKKKK.",
    "KYYYYYYYYYYYYK",
    ".KYYYYYYYYYYK.",
    eyeRow,
    "..KYYTOOTYYK..",
    "..KYYYYYYYYK..",
    ".KYYK....KYYK.",
    ".KKK......KKK.",
  ];

  const handleClick = () => {
    setPopped(true);
    setTimeout(() => setPopped(false), 800);
    onTriggerQuery?.("Tell me about the Google WE Scholarship");
  };

  return (
    <div
      ref={ref}
      onClick={handleClick}
      className="cursor-pointer select-none opacity-95 hover:opacity-100 transition-opacity"
      title="Star sprite · Click to ask about Google WE Scholarship"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <svg width="96" height="88" viewBox="0 0 96 88" className="overflow-visible" aria-hidden="true">
        {/* Pulsing Twinkle Pixels */}
        <motion.rect
          x="10"
          y="16"
          width="5"
          height="5"
          fill={PIXEL_PALETTE.O}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={shouldReduceMotion ? undefined : { scale: [0.6, 1.4, 0.6], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect
          x="80"
          y="20"
          width="4.5"
          height="4.5"
          fill={PIXEL_PALETTE.Y}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={shouldReduceMotion ? undefined : { scale: [1.3, 0.6, 1.3], opacity: [1, 0.3, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        />
        <motion.rect
          x="74"
          y="64"
          width="5"
          height="5"
          fill={PIXEL_PALETTE.O}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={shouldReduceMotion ? undefined : { scale: [0.7, 1.35, 0.7], opacity: [0.25, 0.95, 0.25] }}
          transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
        />

        {/* Floating, Tilting & Blinking Star Body */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={
            shouldReduceMotion
              ? undefined
              : popped
              ? { rotate: [0, 360], scale: [1, 1.18, 1] }
              : {
                  y: [0, -6, 0],
                  rotate: [-7, 7, -7],
                  scale: near ? 1.08 : [1, 1.05, 1],
                  x: near ? dx * 4 : 0,
                }
          }
          transition={
            popped
              ? { duration: 0.72, ease: "easeOut" }
              : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <PixelLayer
            rows={starRows}
            marks={{ "4,6": "*", "8,6": "W", "8,7": "E" }}
            tileSize={4.5}
            offsetX={16}
            offsetY={16}
          />
        </motion.g>
      </svg>
    </div>
  );
}

/* 6. Right-Middle: Floating Pixel Folder Opening Slightly & Peeking Files */
export function FloatingFolderCharacter({ cursorPos, onTriggerQuery }: IllustrationProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { near } = useCursorProximity(ref, cursorPos, 210);
  const [fanned, setFanned] = useState(false);

  const ts = 4.4;

  const backFlapRows = [
    "KKKKKK........",
    "KUUUUKKKKKKKK.",
    "KUUUUUUUUUUUUK",
  ];
  const paper1Rows = [
    "KKKKKK",
    "KWWWWK",
    "KWGGWK",
    "KWWWWK",
  ];
  const paper2Rows = [
    "KKKKKK",
    "KOOOOK",
    "KOWWOK",
    "KOOOOK",
  ];
  const frontPocketRows = [
    "KKKKKKKKKKKKKK",
    "KVVVVVVVVVVVVK",
    "KUUUUUUUUUUUUK",
    "KUUUKUUUUUKUUU",
    "KUUUUUUUUUUUUK",
    "KKKKKKKKKKKKKK",
  ];

  const handleClick = () => {
    setFanned(true);
    setTimeout(() => setFanned(false), 820);
    onTriggerQuery?.("Tell me about PeerUp");
  };

  return (
    <div
      ref={ref}
      onClick={handleClick}
      className="cursor-pointer select-none"
      title="Project folder · Click to ask about PeerUp & projects"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <motion.svg
        width="106"
        height="88"
        viewBox="0 0 106 88"
        className="overflow-visible"
        animate={
          shouldReduceMotion
            ? undefined
            : { rotate: [-3.5, 2.5, -3.5], y: [0, -6, 0] }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <ellipse cx="52" cy="80" rx="34" ry="4" fill="#1C1C1E" fillOpacity="0.06" />

        <PixelLayer rows={backFlapRows} marks={{ "1,2": "0", "1,3": "1" }} tileSize={ts} offsetX={18} offsetY={18} />

        {/* Peeking Pixel Sheet 1 */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "bottom center" }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: fanned ? -12 : near ? -8 : [0, -8, 0],
                  rotate: fanned ? -10 : [-1, -7, -1],
                }
          }
          transition={{ duration: fanned ? 0.4 : 3.6, repeat: fanned ? 0 : Infinity, ease: "easeInOut" }}
        >
          <PixelLayer rows={paper1Rows} marks={{ "2,2": "A" }} tileSize={ts} offsetX={24} offsetY={14} />
        </motion.g>

        {/* Peeking Pixel Sheet 2 */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "bottom center" }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: fanned ? -14 : near ? -9 : [0, -9, 0],
                  rotate: fanned ? 10 : [1, 7, 1],
                }
          }
          transition={{ duration: fanned ? 0.45 : 4.1, repeat: fanned ? 0 : Infinity, ease: "easeInOut", delay: 0.35 }}
        >
          <PixelLayer rows={paper2Rows} marks={{ "2,2": ">" }} tileSize={ts} offsetX={49} offsetY={12} />
        </motion.g>

        {/* Front Pixel Pocket (visibly opens & closes) */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "bottom center" }}
          animate={
            shouldReduceMotion
              ? undefined
              : { scaleY: fanned ? 0.86 : near ? 0.9 : [1, 0.88, 1] }
          }
          transition={{ duration: 3.9, repeat: Infinity, ease: "easeInOut" }}
        >
          <PixelLayer rows={frontPocketRows} marks={{ "4,6": "." }} tileSize={ts} offsetX={18} offsetY={34} />
        </motion.g>
      </motion.svg>
    </div>
  );
}

/* 7. Lower-Right: Open Pixel Book with Turning Pages & Swaying Bookmark */
export function AnimatedBook({ cursorPos, onTriggerQuery }: IllustrationProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { near } = useCursorProximity(ref, cursorPos, 200);
  const [flipCount, setFlipCount] = useState(0);

  const ts = 4.4;
  const leftPageRows = [
    ".KKKKKKKK.",
    "KWWGGGWWWK",
    "KWWWWWWWWK",
    "KWWGGGGWWK",
    "KWWWWWWWWK",
    "KCCCCCCCCK",
    "KKKKKKKKKK",
  ];
  const rightPageRows = [
    ".KKKKKKKK.",
    "KGGGWWWWWK",
    "KWWWWWWWWK",
    "KCCGGGGWWK",
    "KWWWWWWWWK",
    "KCCCCCCCCK",
    "KKKKKKKKKK",
  ];
  const turningPageRows = [
    ".KKKKKKKK.",
    "KWWWWWWWWK",
    "KWGGGGWWWK",
    "KWWWWWWWWK",
    "KCCCCCCCCK",
    "KKKKKKKKKK",
  ];

  const handleClick = () => {
    setFlipCount((c) => c + 1);
    onTriggerQuery?.("What is her ICICV 2026 EEG research?");
  };

  return (
    <div
      ref={ref}
      onClick={handleClick}
      className="cursor-pointer select-none"
      title="Open pixel book · Click to ask about ICICV 2026 research"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <svg width="118" height="82" viewBox="0 0 118 82" className="overflow-visible" aria-hidden="true">
        <ellipse cx="59" cy="72" rx="44" ry="4" fill="#1C1C1E" fillOpacity="0.06" />

        <rect x="11" y="24" width="96" height="36" rx="1.5" fill={PIXEL_PALETTE.Y} stroke={PIXEL_PALETTE.K} strokeWidth="1.2" />

        <PixelLayer rows={leftPageRows} marks={{ "2,3": "M", "2,4": "L" }} tileSize={ts} offsetX={15} offsetY={18} />
        <PixelLayer rows={rightPageRows} marks={{ "2,5": "0", "2,6": "1" }} tileSize={ts} offsetX={59} offsetY={18} />

        {/* Turning Pixel Page (flips cleanly left ↔ right) */}
        <motion.g
          key={flipCount}
          style={{ transformBox: "fill-box", transformOrigin: "left center" }}
          animate={
            shouldReduceMotion
              ? undefined
              : flipCount > 0
              ? { scaleX: [1, 0.08, -0.95, 1], skewY: [0, -8, 6, 0] }
              : { scaleX: [1, 1, 0.1, -0.95, -0.95, 1], skewY: [0, 0, -7, 5, 5, 0] }
          }
          transition={
            flipCount > 0
              ? { duration: 0.72, ease: "easeInOut" }
              : { duration: 5.0, times: [0, 0.25, 0.42, 0.6, 0.8, 1], repeat: Infinity, ease: "easeInOut" }
          }
        >
          <PixelLayer rows={turningPageRows} marks={{ "1,4": "+" }} tileSize={ts} offsetX={59} offsetY={20} />
        </motion.g>

        {/* Swaying Terracotta Bookmark Ribbon */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "top center" }}
          animate={shouldReduceMotion ? undefined : { rotate: near ? [-14, 14, -14] : [-9, 10, -9] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        >
          <rect x="57" y="54" width="4.5" height="6" fill={PIXEL_PALETTE.O} />
          <rect x="57" y="60" width="4.5" height="5" fill={PIXEL_PALETTE.R} />
        </motion.g>
      </svg>
    </div>
  );
}
