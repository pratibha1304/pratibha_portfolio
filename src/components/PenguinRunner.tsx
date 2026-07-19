"use client";

import { motion } from "framer-motion";

interface PenguinRunnerProps {
  state: "idle" | "run" | "jump" | "stumble" | "victory";
  className?: string;
}

export default function PenguinRunner({ state, className = "" }: PenguinRunnerProps) {
  // 14x14 pixel grid for the penguin mascot
  // Colors: '.' = transparent, 'K' = black (#1e1e20), 'W' = white (#ffffff), 'R' = rust (#c1583a), 'P' = purple (#8b5cf6), 'T' = teal (#3fd6a0)
  const grid = [
    "....PPPPP.....", // Purple headphones headband
    "...PKKKKKP....",
    "..PKKWWKKKP...",
    ".PKKKWKWKKKK..", // Face + Headphone earcups
    "PKKTKKKTKKKKP.", // Teal glowing eyes (AI indicator)
    "PKKKKKKKKKKKP.",
    "....KRRKK.....", // Rust beak
    "....KKKKK.....",
    "...KKWWKKK....", // White belly
    "..KKWWWWKKK...",
    ".KKKWWWWKKKK..",
    "KKKKWWWWKKKKK.",
    ".KKKKKKKKKKK..",
    "..RR....RR....", // Rust feet
    ".RRR...RRR...."
  ];

  const colorMap: Record<string, string> = {
    ".": "transparent",
    "K": "#1e1e20",       // dark slate body
    "W": "#ffffff",       // white belly
    "R": "#c1583a",       // rust accents (feet/beak)
    "P": "#8b5cf6",       // electric purple headphones
    "T": "#3fd6a0"        // glow teal eyes
  };

  // Determine wing rotations and translations based on state
  let rightWingRotate = 0;
  let leftWingRotate = 0;
  let bobY = [0, 0];
  let rotate = 0;

  if (state === "run") {
    rightWingRotate = 15;
    leftWingRotate = -15;
    bobY = [0, -4, 0];
  } else if (state === "jump") {
    rightWingRotate = -45;
    leftWingRotate = 45;
    bobY = [-20, -20]; // stay up
  } else if (state === "stumble") {
    rightWingRotate = 70;
    leftWingRotate = -70;
    rotate = 30; // Tilt body
    bobY = [2, 2];
  } else if (state === "victory") {
    rightWingRotate = -60;
    leftWingRotate = 60;
    bobY = [0, -6, 0];
  }

  return (
    <div className={`relative w-20 h-20 select-none pointer-events-none ${className}`}>
      {/* Stumble Stars animation */}
      {state === "stumble" && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex space-x-1">
          <span className="text-[10px] text-yellow-400 animate-spin">⭐</span>
          <span className="text-[10px] text-yellow-400 animate-bounce delay-75">⭐</span>
          <span className="text-[10px] text-yellow-400 animate-ping delay-150">⭐</span>
        </div>
      )}

      {/* Main Penguin Body Container */}
      <motion.div
        animate={
          state === "run" || state === "victory"
            ? { y: bobY }
            : state === "jump"
            ? { y: [0, -28, -28, 0] }
            : { y: 0 }
        }
        transition={
          state === "run"
            ? { duration: 0.4, repeat: Infinity, ease: "linear" }
            : state === "victory"
            ? { duration: 0.5, repeat: Infinity, ease: "easeInOut" }
            : state === "jump"
            ? { duration: 0.8, times: [0, 0.35, 0.65, 1], ease: "easeInOut" }
            : { duration: 0 }
        }
        style={{ rotate: `${rotate}deg` }}
        className="w-full h-full relative"
      >
        <svg viewBox="0 0 14 15" className="w-full h-full shape-rendering-crispEdges">
          {/* Main Grid */}
          {grid.map((row, y) =>
            row.split("").map((char, x) => {
              const color = colorMap[char];
              if (color === "transparent") return null;

              // Hide default wing pixels so we can animate them separately
              const isRightWing = x >= 10 && y >= 8 && y <= 11;
              const isLeftWing = x <= 2 && y >= 8 && y <= 11;
              if (isRightWing || isLeftWing) return null;

              return (
                <rect
                  key={`${x}-${y}`}
                  x={x}
                  y={y}
                  width={1.05}
                  height={1.05}
                  fill={color}
                />
              );
            })
          )}

          {/* Left Wing (Animated) */}
          <g
            style={{
              transformOrigin: "2px 9px",
              transform: `rotate(${leftWingRotate}deg)`,
              transition: "transform 0.15s ease-in-out"
            }}
          >
            <rect x={1} y={9} width={1} height={2} fill="#1e1e20" />
            <rect x={2} y={8} width={1} height={2} fill="#1e1e20" />
          </g>

          {/* Right Wing (Animated) */}
          <g
            style={{
              transformOrigin: "11px 9px",
              transform: `rotate(${rightWingRotate}deg)`,
              transition: "transform 0.15s ease-in-out"
            }}
          >
            <rect x={11} y={8} width={1.05} height={2} fill="#1e1e20" />
            <rect x={10} y={9} width={1.05} height={2} fill="#1e1e20" />
          </g>

          {/* Alternate feet walking animation when running */}
          {state === "run" && (
            <motion.g
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.2, repeat: Infinity, ease: "linear" }}
            >
              <rect x={2} y={13} width={2} height={2} fill="#c1583a" />
            </motion.g>
          )}
        </svg>
      </motion.div>
    </div>
  );
}
