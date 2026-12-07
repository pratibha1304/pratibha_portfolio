"use client";

import { useEffect, useState } from "react";
import { Trophy, Navigation, Menu, X, FileText, ArrowUpRight } from "lucide-react";

interface GameHUDProps {
  currentLevel: string; // "about" | "lvl1" | "lvl2" | "lvl3" | "lvl4" | "trophy" | "contact"
  levelProgress: Record<string, boolean>;
}

export default function GameHUD({ currentLevel, levelProgress }: GameHUDProps) {
  const [activeItem, setActiveItem] = useState("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setActiveItem(currentLevel);
  }, [currentLevel]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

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
    setMobileMenuOpen(false);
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
          ? "bg-[#FAF9F6]/92 border-black/10 text-[#1C1C1E] shadow-[0_2px_12px_rgba(28,28,30,0.04)]"
          : "bg-[#1C1C1E]/95 border-neutral-800/80 text-[#E8E4D8] shadow-lg"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Left side Brand wordmark */}
        <button
          type="button"
          onClick={() => handleSmoothScroll("#about")}
          className="flex items-center space-x-2 select-none cursor-pointer hover:opacity-80 transition-opacity text-left min-w-0 flex-1 xl:flex-none"
        >
          <Navigation
            className={`w-4 h-4 flex-shrink-0 ${
              isLightZone ? "text-[#DF6B41]" : "animate-pulse text-[#C1DBE8]"
            }`}
          />
          <span className="font-syne font-bold text-base sm:text-lg tracking-tight leading-tight truncate">
            Pratibha Soni
          </span>
        </button>

        {/* Desktop Full Navigation (xl+, prevents clipping at 1024px) */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-1.5 font-sans text-[10px] font-medium tracking-wide uppercase select-none pointer-events-auto flex-shrink-0"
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
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 border transition-all rounded active:scale-95 cursor-pointer whitespace-nowrap ${btnStyle}`}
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

          <a
            href="/Pratibha_Soni_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`ml-1 inline-flex items-center gap-1 px-2.5 py-1.5 rounded border font-mono text-[10px] font-bold transition-colors whitespace-nowrap ${
              isLightZone
                ? "bg-[#DF6B41] border-[#DF6B41] text-white hover:bg-[#c85831]"
                : "bg-[#FFF1B5] border-[#FFF1B5] text-[#161616] hover:bg-[#f5e18b]"
            }`}
          >
            <FileText className="w-3 h-3" />
            <span>Resume</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </nav>

        {/* Mobile / Tablet / Small-Laptop Compact Controls (< xl) */}
        <div className="flex xl:hidden items-center gap-2 flex-shrink-0">
          <a
            href="/Pratibha_Soni_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`min-h-[40px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-mono text-[10px] font-bold transition-colors ${
              isLightZone
                ? "bg-[#DF6B41] border-[#DF6B41] text-white"
                : "bg-[#FFF1B5] border-[#FFF1B5] text-[#161616]"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              isLightZone
                ? "border-black/15 bg-white/80 text-[#1C1C1E] hover:bg-white"
                : "border-neutral-700 bg-neutral-900 text-[#E8E4D8] hover:bg-neutral-800"
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact Dropdown Drawer (< xl) */}
      {mobileMenuOpen && (
        <div
          className={`xl:hidden border-t px-4 py-3 space-y-1.5 shadow-xl max-h-[75vh] overflow-y-auto ${
            isLightZone
              ? "bg-[#FAF9F6] border-black/10 text-[#1C1C1E]"
              : "bg-[#1C1C1E] border-neutral-800 text-[#E8E4D8]"
          }`}
        >
          {navItems.map((item) => {
            const isActive = activeItem === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSmoothScroll(item.target)}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg flex items-center justify-between font-mono text-xs uppercase tracking-wider text-left transition-colors cursor-pointer ${
                  isActive
                    ? isLightZone
                      ? "bg-[#1C1C1E] text-white font-bold"
                      : "bg-[#C1DBE8]/15 text-[#C1DBE8] font-bold border border-[#C1DBE8]/40"
                    : isLightZone
                    ? "hover:bg-black/5 text-[#1C1C1E]/85"
                    : "hover:bg-white/5 text-neutral-300"
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="text-[10px]">●</span>}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
