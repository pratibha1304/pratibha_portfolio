"use client";

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(true);
  const [cursorType, setCursorType] = useState<"default" | "pencil" | "terminal">("default");
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Check if device is mobile or touch-enabled
    const checkMobile = () => {
      const mobile = 
        window.matchMedia("(max-width: 768px)").matches || 
        ("ontouchstart" in window) || 
        (navigator.maxTouchPoints > 0);
      setIsMobile(mobile);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);

    if (isMobile) {
      return () => {
        window.removeEventListener("resize", checkMobile);
        window.removeEventListener("scroll", handleScroll);
      };
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (hidden) setHidden(false);
    };

    const handleMouseLeave = () => {
      setHidden(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverable = target.closest("[data-cursor]");
      if (hoverable) {
        const type = hoverable.getAttribute("data-cursor") as "pencil" | "terminal";
        if (type === "pencil" || type === "terminal") {
          setCursorType(type);
        }
      } else {
        setCursorType("default");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [hidden, isMobile]);

  // Dynamic selector finding skills section offset for activation
  const skillsOffset = typeof window !== "undefined" ? document.getElementById("skills")?.offsetTop || 1200 : 1200;
  const hideOnHero = scrollY < skillsOffset - 50;

  if (isMobile || hidden || hideOnHero) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none z-[9999] transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2 select-none"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {cursorType === "default" && (
        <div className="w-3 h-3 rounded-full bg-rust border border-paper-warm shadow-md opacity-80" />
      )}

      {cursorType === "pencil" && (
        <div className="flex flex-col items-center justify-center -rotate-45 -translate-y-3 translate-x-3">
          {/* A simple hand-drawn graphite pencil icon */}
          <span className="text-xl filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">✏️</span>
          <span className="text-[10px] font-serif italic text-rust font-bold bg-neutral-900 px-1.5 py-0.5 rounded -mt-1 border border-rust/30">
            sketch
          </span>
        </div>
      )}

      {cursorType === "terminal" && (
        <div className="font-mono text-glow-teal font-extrabold text-lg flex items-center bg-near-black/80 px-2 py-0.5 border border-glow-teal/40 rounded shadow-lg translate-x-4 translate-y-4">
          <span>_</span>
          <span className="text-[8px] tracking-wider text-glow-teal/70 uppercase ml-1">
            RUN
          </span>
        </div>
      )}
    </div>
  );
}
