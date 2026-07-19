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
    { id: "trophy", label: "05 achievements", target: "#trophies", locked: !levelProgress.lvl4 },
    { id: "contact", label: "06 contact", target: "#contact" }
  ];

  const handleSmoothScroll = (targetId: string, locked?: boolean) => {
    if (locked) return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Only display the dashboard when we are past the About section (so we keep the light hero clean!)
  const showHeaderHUD = activeItem !== "about";

  if (!showHeaderHUD) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#1C1C1E]/95 border-b border-neutral-800/80 shadow-lg backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left side Brand wordmark */}
        <div className="flex items-center space-x-2.5 font-sans text-xs select-none">
          <span className="font-bold text-[#E8E4D8] flex items-center">
            <Navigation className="w-3.5 h-3.5 mr-1.5 animate-pulse text-[#C1DBE8]" />
            pratibha soni
          </span>
        </div>

        {/* Horizontal Navigation HUD links */}
        <div className="flex flex-wrap gap-2 font-sans text-[10px] font-medium tracking-wide uppercase select-none pointer-events-auto">
          {navItems.map((item) => {
            const isCompleted = levelProgress[item.id] || false;
            const isActive = activeItem === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleSmoothScroll(item.target, item.locked)}
                disabled={item.locked}
                className={`flex items-center space-x-1.5 px-3 py-1.5 border transition-all rounded active:scale-95 disabled:opacity-40 disabled:pointer-events-none ${
                  isActive
                    ? "bg-[#C1DBE8]/10 border-[#C1DBE8] text-[#C1DBE8] font-bold shadow-[0_0_8px_rgba(193,219,232,0.15)]"
                    : isCompleted
                    ? "border-emerald-500/40 text-emerald-500/80 bg-emerald-500/5 hover:border-emerald-500"
                    : "border-neutral-800/80 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200"
                }`}
              >
                <span>
                  {item.locked ? "🔒" : isActive ? "●" : ""}
                </span>
                <span>{item.label}</span>
                
                {isCompleted && !item.locked && (
                  <Trophy className="w-2.5 h-2.5 text-emerald-500/80 flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}
