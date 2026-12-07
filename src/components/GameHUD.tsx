"use client";

import { useEffect, useState } from "react";
import { Trophy, Navigation } from "lucide-react";

interface GameHUDProps {
  currentLevel: string; // "about" | "lvl1" | "lvl2" | "lvl3" | "lvl4" | "trophy" | "contact"
  levelProgress: Record<string, boolean>; // map indicating if a level is completed
}

export default function GameHUD({ currentLevel, levelProgress }: GameHUDProps) {
  const [activeItem, setActiveItem] = useState("about");

  useEffect(() => {
    setActiveItem(currentLevel);
  }, [currentLevel]);

  const navItems = [
    { id: "about", label: "00 about", target: "#about" },
    { id: "lvl1", label: "01 skills", target: "#skills" },
    { id: "lvl2", label: "02 projects", target: "#projects" },
    { id: "lvl3", label: "03 research", target: "#the-lab" },
    { id: "lvl4", label: "04 experience", target: "#guild-hall" },
    { id: "trophy", label: "05 achievements", target: "#trophies" },
    { id: "contact", label: "06 contact", target: "#contact" },
  ];

  const handleSmoothScroll = (targetId: string) => {
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isLightZone = activeItem === "about";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${
        isLightZone
          ? "bg-[#FAF9F6]/90 border-black/10 text-[#1C1C1E] shadow-[0_2px_12px_rgba(28,28,30,0.04)]"
          : "bg-[#1C1C1E]/95 border-neutral-800/80 text-[#E8E4D8] shadow-lg"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-2.5">
        {/* Left side Brand wordmark & subheading */}
        <button
          type="button"
          onClick={() => handleSmoothScroll("#about")}
          className="flex items-start space-x-2.5 select-none cursor-pointer hover:opacity-80 transition-opacity text-left"
        >
          <Navigation
            className={`w-4 h-4 mt-1 flex-shrink-0 ${
              isLightZone ? "text-[#DF6B41]" : "animate-pulse text-[#C1DBE8]"
            }`}
          />
          <div className="flex flex-col">
            <span className="font-syne font-bold text-base sm:text-lg tracking-tight leading-tight">
              Pratibha Soni
            </span>
            <span
              className={`font-mono text-[9.5px] sm:text-[10px] tracking-tight leading-snug ${
                isLightZone ? "text-[#1C1C1E]/65" : "text-[#E8E4D8]/65"
              }`}
            >
              B.Tech CSE&apos;27 @BIT Mesra | AI &amp; Software Engineer | Google WE Scholar
            </span>
          </div>
        </button>

        {/* Horizontal Navigation links for all sections */}
        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap justify-center gap-1.5 sm:gap-2 font-sans text-[10px] font-medium tracking-wide uppercase select-none pointer-events-auto"
        >
          {navItems.map((item) => {
            const isCompleted = levelProgress[item.id] || false;
            const isActive = activeItem === item.id;

            let btnStyle = "";
            if (isLightZone) {
              btnStyle = isActive
                ? "bg-[#1C1C1E] border-[#1C1C1E] text-white font-bold shadow-sm"
                : isCompleted
                ? "border-emerald-600/30 text-emerald-700 bg-emerald-500/10 hover:border-emerald-600"
                : "border-black/10 text-[#1C1C1E]/70 hover:border-black/30 hover:text-[#1C1C1E]";
            } else {
              btnStyle = isActive
                ? "bg-[#C1DBE8]/10 border-[#C1DBE8] text-[#C1DBE8] font-bold shadow-[0_0_8px_rgba(193,219,232,0.15)]"
                : isCompleted
                ? "border-emerald-500/40 text-emerald-500/80 bg-emerald-500/5 hover:border-emerald-500"
                : "border-neutral-800/80 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200";
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSmoothScroll(item.target)}
                className={`flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 border transition-all rounded active:scale-95 cursor-pointer ${btnStyle}`}
              >
                {isActive && <span>●</span>}
                <span>{item.label}</span>

                {isCompleted && (
                  <Trophy
                    className={`w-2.5 h-2.5 flex-shrink-0 ${
                      isLightZone ? "text-emerald-600" : "text-emerald-500/80"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
