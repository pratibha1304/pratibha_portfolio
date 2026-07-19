"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectPreviewProps {
  project: {
    id: string;
    num: string;
    title: string;
    desc: string;
    tags: string[];
    image?: string;
    caption: string;
    svgMockup?: React.ReactNode;
  } | null;
  isVisible: boolean;
  mousePos: { x: number; y: number };
}

export default function ProjectPreview({ project, isVisible, mousePos }: ProjectPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [gridBlocks, setGridBlocks] = useState<number[]>([]);

  // Generate randomized sequence of blocks for the pixel dissolve effect
  useEffect(() => {
    const blocksCount = 64; // 8x8 grid
    const arr = Array.from({ length: blocksCount }, (_, i) => i);
    // Shuffle the array to randomize dissolve order
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setGridBlocks(arr);
  }, [project]);

  useEffect(() => {
    if (!isVisible) return;
    
    // Smooth trailing follow cursor
    const targetX = mousePos.x + 25; // offset from cursor
    const targetY = mousePos.y + 25;

    let id: number;
    const updatePosition = () => {
      setPosition((prev) => {
        const dx = targetX - prev.x;
        const dy = targetY - prev.y;
        // Adjust speed factor for trailing effect (0.15 is smooth)
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      id = requestAnimationFrame(updatePosition);
    };

    id = requestAnimationFrame(updatePosition);
    return () => cancelAnimationFrame(id);
  }, [mousePos, isVisible]);

  if (!project) return null;

  return (
    <div
      ref={containerRef}
      className="fixed pointer-events-none z-50 select-none hidden md:block"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: "320px",
      }}
    >
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="border-2 border-rust bg-paper-warm rounded-lg p-3 shadow-[8px_8px_0px_#141210] overflow-hidden"
          >
            {/* Project Image Panel / Custom styled SVG Sketch */}
            <div className="relative w-full h-44 bg-near-black rounded border border-rust/20 flex items-center justify-center overflow-hidden">
              
              {/* Graphic Mockup inside canvas */}
              {project.svgMockup ? (
                <div className="w-full h-full flex items-center justify-center p-4">
                  {project.svgMockup}
                </div>
              ) : (
                <div className="w-full h-full bg-near-black flex items-center justify-center text-xs font-mono text-rust/40">
                  [no_image]
                </div>
              )}

              {/* Pixel Dissolve Overlay Grid */}
              <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 pointer-events-none">
                {gridBlocks.map((val, idx) => {
                  // Determine delay based on randomized shuffle sequence
                  const delay = (val / 64) * 0.45;
                  return (
                    <motion.div
                      key={idx}
                      className="bg-paper-warm border-[0.5px] border-graph-line/30"
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 0 }}
                      transition={{
                        duration: 0.15,
                        delay: delay,
                        ease: "easeOut",
                      }}
                    />
                  );
                })}
              </div>

            </div>

            {/* Project Details */}
            <div className="mt-3 flex flex-col space-y-2">
              {/* Technical tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="font-mono text-[9px] bg-near-black text-glow-teal px-1.5 py-0.5 rounded border border-glow-teal/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Humorous Caption */}
              <p className="font-caveat text-base text-rust font-bold leading-tight mt-1">
                {"\"" + project.caption + "\""}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
