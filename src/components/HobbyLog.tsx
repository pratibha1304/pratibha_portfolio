"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, CheckSquare, MessageSquare, ArrowRight } from "lucide-react";

interface Quest {
  title: string;
  guild: string;
  date: string;
  status: "active" | "completed";
  objectives: string[];
  notes: string;
  color: string;
}

const QUEST_BOARD: Quest[] = [
  {
    title: "Software Engineer Intern",
    guild: "Thiruvaikavur Software Solutions (WE4Shakthi)",
    date: "May 2026 – Jul 2026",
    status: "completed",
    objectives: [
      "Built full-stack user profile, real-time messaging, and media upload features using Elixir/Phoenix LiveView, and shipped an Android app wrapper using Capacitor.",
      "Migrated and normalized legacy MSSQL schema into PostgreSQL across automated daily synchronization jobs, resolving lookup-table mapping discrepancies.",
      "Hardened user onboarding and authentication flows with Google reCAPTCHA v3 and Honeypot bot-mitigation checks.",
      "Set up the company's staging and test server environment with automated seed data and connection pools to validate migrations prior to deployment."
    ],
    notes: "Full-stack Elixir/Phoenix LiveView, MSSQL→PostgreSQL syncs, staging infra & onboarding security.",
    color: "#C1DBE8" // Pastel Blue
  },
  {
    title: "AI Evaluation & Benchmark Specialist",
    guild: "Shipd by Datacurve",
    date: "Aug 2025 – Jan 2026",
    status: "completed",
    objectives: [
      "Authored 50+ SWE-bench style software engineering and DSA benchmark tasks (Projects Aurora & Mars) on public GitHub repositories to evaluate AI code-generation models.",
      "Built deterministic unit test harnesses pairing buggy base code with clean reference implementations to verify automated code repair.",
      "Debugged automated QA assertion logs and refined Chain-of-Thought (CoT) reasoning deliverables to eliminate test flakiness and evaluation ambiguity."
    ],
    notes: "50+ SWE-bench tasks · deterministic unit test harnesses · CoT reasoning & QA log debugging.",
    color: "#FFF1B5" // Buttermilk
  }
];

export default function HobbyLog() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeQuest = QUEST_BOARD[activeIndex];

  return (
    <section id="guild-hall" className="w-full bg-[#1E1E20] text-[#E8E4D8] py-20 md:py-24 px-4 sm:px-6 select-none z-10 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Level Header */}
        <div className="mb-10 md:mb-12 border-b border-neutral-800 pb-4">
          <h2 className="text-2xl md:text-4xl font-bold font-syne tracking-tight text-white">
            04 Experience
          </h2>
          <p className="text-xs text-neutral-400 font-sans mt-1">
            Professional internships, production migrations, and LLM evaluation engineering.
          </p>
        </div>

        {/* Main split interactive board */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-stretch">
          
          {/* Left Side: Experience Switcher */}
          <div className="md:col-span-5 flex flex-col space-y-4 min-w-0">
            {QUEST_BOARD.map((quest, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    backgroundColor: isActive ? quest.color : undefined,
                    borderColor: isActive ? quest.color : "rgba(255,255,255,0.05)",
                    boxShadow: isActive ? `0 8px 24px ${quest.color}25` : undefined
                  }}
                  className={`w-full min-h-[44px] text-left p-4 sm:p-5 rounded-xl border transition-all duration-500 flex flex-col justify-between space-y-4 relative overflow-hidden group select-none cursor-pointer ${
                    isActive
                      ? "text-[#161616]"
                      : "bg-neutral-900/40 text-neutral-400 hover:border-neutral-700 hover:bg-neutral-900/60"
                  }`}
                >
                  {/* Glass slide shine sweep effect */}
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1200ms] ease-out pointer-events-none" />

                  <div className="flex flex-wrap justify-between items-center gap-2 w-full relative z-10">
                    <span className={`text-[9px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                      isActive
                        ? "bg-[#161616]/10 text-[#161616] border border-[#161616]/20"
                        : quest.status === "active"
                        ? "bg-[#C1DBE8]/10 text-[#C1DBE8] border border-[#C1DBE8]/20"
                        : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    }`}>
                      {quest.status === "active" ? "Active" : "Completed"}
                    </span>
                    
                    <span className={`text-[10px] flex items-center font-mono font-medium ${isActive ? "text-[#161616]/80" : "text-neutral-400"}`}>
                      <Calendar className="w-3 h-3 mr-1 flex-shrink-0" /> {quest.date}
                    </span>
                  </div>

                  <div className="flex flex-col space-y-1 relative z-10 min-w-0">
                    <h4 className={`font-syne font-bold text-sm md:text-base leading-snug ${
                      isActive ? "text-[#161616]" : "text-neutral-300 group-hover:text-white"
                    }`}>
                      {quest.title}
                    </h4>
                    <span className={`text-[11px] font-sans font-medium ${isActive ? "text-[#161616]/80" : "text-neutral-500"}`}>
                      {quest.guild}
                    </span>
                  </div>

                  <div className={`flex justify-end items-center text-[10px] font-mono pt-2 border-t w-full transition-colors relative z-10 ${
                    isActive ? "border-[#161616]/15 text-[#161616]" : "border-neutral-800/40 text-neutral-400"
                  }`} style={{ color: isActive ? undefined : quest.color }}>
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Side: Morphing Experience Deck Detail Panel */}
          <div 
            style={{
              borderColor: activeQuest.color,
              boxShadow: `0 10px 30px ${activeQuest.color}10`,
              backgroundColor: `${activeQuest.color}0A`
            }}
            className="md:col-span-7 bg-neutral-900/40 backdrop-blur-xs border border-neutral-800 rounded-xl p-5 sm:p-6 md:p-8 flex flex-col justify-between shadow-xl min-h-[340px] relative overflow-hidden transition-all duration-500 min-w-0"
          >
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="flex-1 flex flex-col justify-between"
              >
                <div className="flex flex-col space-y-5">
                  
                  {/* Header info */}
                  <div className="flex flex-col space-y-1.5 border-b border-neutral-800/60 pb-4">
                    <span className="font-mono text-[9px] uppercase tracking-wider font-bold" style={{ color: activeQuest.color }}>
                      EXPERIENCE_JOURNAL
                    </span>
                    <h3 className="font-syne font-bold text-lg md:text-xl text-[#E8E4D8] leading-tight">
                      {activeQuest.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-xs text-neutral-400 font-medium">
                        {activeQuest.guild} &mdash; {activeQuest.date}
                      </span>
                      {activeIndex === 0 && (
                        <a
                          href="/internship-certificate.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[36px] inline-flex items-center px-2.5 py-1 rounded border border-[#C1DBE8]/40 text-[#C1DBE8] hover:text-[#FFF1B5] hover:border-[#FFF1B5]/50 font-mono text-[10px] font-bold transition-colors"
                        >
                          [View Internship Certificate]
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Key Contributions Checklist */}
                  <div className="flex flex-col space-y-2.5">
                    <span className="text-[10px] text-[#FFF1B5] font-bold uppercase tracking-wider font-mono">
                      Key Contributions:
                    </span>
                    {activeQuest.objectives.map((obj, i) => (
                      <div key={i} className="flex items-start space-x-2 text-neutral-300 font-sans text-xs">
                        <CheckSquare className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: activeQuest.color }} />
                        <span className="leading-relaxed">{obj}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Bottom notes panel */}
                <div className="mt-8 border-t border-neutral-800/60 pt-4 flex flex-col space-y-2">
                  <div className="flex items-start space-x-2 text-neutral-400 text-[10px] font-sans">
                    <MessageSquare className="w-3.5 h-3.5 mt-0.5" style={{ color: activeQuest.color }} />
                    <span>Notes: {activeQuest.notes}</span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
}
