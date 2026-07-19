"use client";

import { useState, useEffect } from "react";
import useScrollChoreography from "@/hooks/useScrollChoreography";
import CustomCursor from "@/components/CustomCursor";
import VoiceSearch from "@/components/VoiceSearch";
import Hero from "@/components/Hero";
import SkillEmbeddingSpace from "@/components/SkillEmbeddingSpace";
import ProjectList from "@/components/ProjectList";
import TerminalDemo from "@/components/TerminalDemo";
import HobbyLog from "@/components/HobbyLog";
import AchievementBadge from "@/components/AchievementBadge";
import GameHUD from "@/components/GameHUD";

export default function Home() {
  // Initialize Lenis + GSAP scroll animations
  useScrollChoreography();

  // Unified Game State
  const [currentLevel, setCurrentLevel] = useState<string>("about");
  const [levelProgress, setLevelProgress] = useState<Record<string, boolean>>({
    about: true,
    lvl1: false,
    lvl2: false,
    lvl3: false,
    lvl4: false,
    trophy: false,
    contact: false,
  });

  // Boss selection index (0: RSA, 1: SheShield, 2: PeerUp, 3: RAG, 4: DebugDiary)
  const [activeBossIndex, setActiveBossIndex] = useState<number>(0);

  // Complete Boss battles
  const handleBossComplete = (index: number) => {
    // If we completed DebugDiary (the final boss), level 2 is complete!
    if (index === 4) {
      setLevelProgress((prev) => ({ ...prev, lvl2: true }));
    }
  };

  // Setup Intersection Observer to detect scroll position and update HUD currentLevel
  useEffect(() => {
    const sections = [
      { id: "about", lvl: "about" },
      { id: "skills", lvl: "lvl1" },
      { id: "projects", lvl: "lvl2" },
      { id: "the-lab", lvl: "lvl3" },
      { id: "guild-hall", lvl: "lvl4" },
      { id: "trophies", lvl: "trophy" },
      { id: "contact", lvl: "contact" }
    ];

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -25% 0px", // Trigger when section occupies center 50% of viewport
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const match = sections.find((s) => s.id === entry.target.id);
          if (match) {
            setCurrentLevel(match.lvl);
            
            // Mark scrolled levels as completed in progress minimap
            setLevelProgress((prev) => {
              const updated = { ...prev };
              updated[match.lvl] = true;
              
              // Level 1 scroll completes it
              if (match.lvl === "lvl1") updated.lvl1 = true;
              // Level 3 scroll completes it
              if (match.lvl === "lvl3") updated.lvl3 = true;
              // Level 4 scroll completes it and unlocks Trophy Room
              if (match.lvl === "lvl4") updated.lvl4 = true;
              
              return updated;
            });
          }
        }
      });
    }, observerOptions);

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen pb-24 bg-[#1C1C1E] text-[#E8E4D8] overflow-x-hidden selection:bg-neutral-800 selection:text-[#E8E4D8]">
      
      {/* 1. Trailing cursor & voice recognitionHUD */}
      <CustomCursor />
      <VoiceSearch />

      {/* 2. Floating Persistent HUD header navigation */}
      <GameHUD currentLevel={currentLevel} levelProgress={levelProgress} />

      {/* --- LEVEL SECTIONS --- */}

      {/* 0. ABOUT ZONE */}
      <Hero />

      {/* 1. LEVEL 1: SKILL FORGE */}
      <div className="border-t border-paper-warm/5">
        <SkillEmbeddingSpace />
      </div>

      {/* 2. LEVEL 2: BOSS ARENA */}
      <div className="border-t border-paper-warm/5 relative">
        
        {/* Project List / Arena Encounters */}
        <ProjectList 
          activeBossIndex={activeBossIndex} 
          onSelectProject={setActiveBossIndex}
          onBossComplete={handleBossComplete} 
          onHpDamage={() => {}} 
        />
      </div>

      {/* 3. LEVEL 3: THE LAB */}
      <div className="border-t border-paper-warm/5">
        <TerminalDemo />
      </div>

      {/* 4. LEVEL 4: GUILD HALL */}
      <div className="border-t border-paper-warm/5">
        <HobbyLog />
      </div>

      {/* 5. TROPHY ROOM */}
      <div className="border-t border-paper-warm/5 bg-neutral-950/20">
        <AchievementBadge locked={!levelProgress.lvl4} />
      </div>

      {/* 6. CONTACT ME FOOTER */}
      <section id="contact" className="border-t border-neutral-800 bg-neutral-950/40 mt-16 py-16 px-6 font-sans text-xs">
        <div className="max-w-4xl mx-auto flex flex-col items-center space-y-8 text-center">
          
          <div className="flex flex-col space-y-2">
            <h3 className="text-xl md:text-3xl font-bold font-syne tracking-tight text-paper-warm">
              Let&apos;s Connect
            </h3>
            <p className="text-neutral-400 text-xs leading-relaxed max-w-md">
              Thank you for visiting. Let&apos;s build something high-performing and beautiful together.
            </p>
          </div>

          {/* Contact Details board */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-2xl border border-neutral-800 bg-[#121214]/50 p-6 rounded-lg text-left text-xs leading-relaxed text-neutral-200">
            <div className="flex flex-col space-y-1">
              <span className="text-[#FFF1B5] font-bold uppercase text-[9px] tracking-wide font-mono">Email</span>
              <a href="mailto:pratibhasoni757@gmail.com" className="hover:text-[#C1DBE8] transition-colors truncate font-medium">
                pratibhasoni757@gmail.com
              </a>
            </div>
            <div className="flex flex-col space-y-1">
              <span className="text-[#FFF1B5] font-bold uppercase text-[9px] tracking-wide font-mono">Phone</span>
              <a href="tel:+919829088642" className="hover:text-[#C1DBE8] transition-colors font-medium">
                +91 98290 88642
              </a>
            </div>
            <div className="flex flex-col space-y-1">
              <span className="text-[#FFF1B5] font-bold uppercase text-[9px] tracking-wide font-mono">Socials</span>
              <div className="flex space-x-3">
                <a href="https://github.com/pratibha1304" target="_blank" rel="noopener noreferrer" className="hover:text-[#C1DBE8] transition-colors font-medium">
                  GitHub
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#C1DBE8] transition-colors font-medium">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <p className="text-[10px] text-neutral-500 border-t border-neutral-800/50 pt-4 w-full font-mono">
            © {new Date().getFullYear()} Pratibha Soni. Built using Next.js &amp; TypeScript.
          </p>

        </div>
      </section>

    </div>
  );
}
