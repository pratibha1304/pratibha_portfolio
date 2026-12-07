"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUp, Zap, X, Sparkles } from "lucide-react";
import { queryPratibhaRag, RagResult } from "@/lib/ragEngine";
import {
  LaptopCharacter,
  PaperPlane,
  SwayingPlant,
  BlinkingStar,
  FloatingFolderCharacter,
  AnimatedBook,
} from "./HeadIllustrations";

const PRESET_PROMPTS = [
  { text: "How does DebugDiary 2.0 work?", dot: "#DF6B41" },
  { text: "Tell me about Voice-Enabled Hindi RAG", dot: "#DFAA2A" },
  { text: "Summarize her internships & research", dot: "#6EA88F" },
];

export default function InsideMyHead() {
  const shouldReduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<RagResult | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const rafRef = useRef<number | null>(null);

  const runSearch = useCallback((rawText: string) => {
    const clean = rawText.trim();
    if (!clean) return;
    const res = queryPratibhaRag(clean);
    setResult(res);
  }, []);

  const handleIllustrationAsk = useCallback(
    (q: string) => {
      setQuery(q);
      runSearch(q);
    },
    [runSearch]
  );

  const handleClear = useCallback(() => {
    setQuery("");
    setResult(null);
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      handleClear();
    }
  };

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    const onExternalInput = () => {
      setQuery(el.value);
    };
    el.addEventListener("input", onExternalInput);
    return () => el.removeEventListener("input", onExternalInput);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const x = e.clientX;
    const y = e.clientY;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setCursorPos({ x, y });
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setCursorPos(null);
  };

  return (
    <section
      id="about"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full bg-[#FAF9F6] text-[#1C1C1E] flex flex-col justify-center px-5 sm:px-8 md:px-12 pt-28 sm:pt-32 pb-12 overflow-hidden select-none z-10"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(28, 28, 30, 0.042) 1px, transparent 1px), linear-gradient(to bottom, rgba(28, 28, 30, 0.042) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      {/* Main Centered Interactive Pixel-Art World */}
      <div className="relative z-20 flex-1 w-full max-w-[1040px] mx-auto flex flex-col items-center justify-center py-10 md:py-14">
        {/* Balanced Radial Pixel Vignettes (contained cleanly within max-w-[1040px], clear of text) */}
        <div className="hidden lg:block absolute left-4 xl:left-6 top-10 pointer-events-auto">
          <PaperPlane cursorPos={cursorPos} onTriggerQuery={handleIllustrationAsk} />
        </div>

        <div className="hidden lg:block absolute right-8 xl:right-10 top-8 pointer-events-auto">
          <BlinkingStar cursorPos={cursorPos} onTriggerQuery={handleIllustrationAsk} />
        </div>

        <div className="hidden lg:block absolute left-2 xl:left-4 bottom-8 pointer-events-auto">
          <SwayingPlant cursorPos={cursorPos} onTriggerQuery={handleIllustrationAsk} />
        </div>

        <div className="hidden lg:block absolute right-0 xl:right-2 top-[44%] -translate-y-1/2 pointer-events-auto">
          <FloatingFolderCharacter cursorPos={cursorPos} onTriggerQuery={handleIllustrationAsk} />
        </div>

        <div className="hidden lg:block absolute right-10 xl:right-14 bottom-4 pointer-events-auto">
          <AnimatedBook cursorPos={cursorPos} onTriggerQuery={handleIllustrationAsk} />
        </div>

        {/* Center Focal Stack */}
        <div className="relative z-20 w-full max-w-2xl mx-auto flex flex-col items-center">
          {/* Upper Center Pixel Builder at Desk */}
          <div className="mb-3 flex items-center justify-center">
            <LaptopCharacter cursorPos={cursorPos} onTriggerQuery={handleIllustrationAsk} />
          </div>

          {/* Primary Focal Heading */}
          <h1 className="font-sans font-light text-4xl sm:text-5xl md:text-[3.5rem] tracking-[-0.025em] leading-[1.08] text-[#1C1C1E] text-center mb-7">
            Inside my head.
          </h1>

          {/* Central RAG Chatbot Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runSearch(inputRef.current?.value ?? query);
            }}
            className="w-full bg-white rounded-2xl border border-[#1C1C1E]/12 shadow-[0_12px_36px_rgba(28,28,30,0.06)] px-5 pt-4 pb-3.5 transition-all duration-200 hover:border-[#1C1C1E]/20 focus-within:border-[#1C1C1E]/30 focus-within:shadow-[0_16px_44px_rgba(28,28,30,0.09)]"
          >
            <div className="flex items-center gap-3">
              <input
                ref={inputRef}
                id="rag_input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about DebugDiary 2.0, Hindi RAG, internships, or 3am hobbies..."
                aria-label="Search Pratibha's portfolio knowledge base"
                className="w-full bg-transparent outline-none font-sans font-normal text-[15px] md:text-[16px] text-[#1C1C1E] placeholder:text-[#1C1C1E]/38"
              />
              <button
                type="submit"
                disabled={!query.trim()}
                aria-label="Ask question"
                className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                  query.trim()
                    ? "bg-[#1C1C1E] text-white hover:bg-[#DF6B41] active:scale-95 shadow-sm cursor-pointer"
                    : "bg-[#EFEFEF] text-[#1C1C1E]/30 cursor-default"
                }`}
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3.5 pt-2.5 border-t border-[#1C1C1E]/[0.05] flex items-center justify-between text-[11px] font-mono text-[#1C1C1E]/45">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleClear}
                  className="hover:text-[#1C1C1E] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="px-1.5 py-0.5 rounded bg-[#F5F4F0] border border-black/8 text-[10px]">
                    esc
                  </span>
                  <span>clear</span>
                </button>
                <span className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-[#F5F4F0] border border-black/8 text-[10px]">
                    ↵
                  </span>
                  <span>ask</span>
                </span>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] text-[#1C1C1E]/45">
                <Zap className="w-3 h-3 text-[#DFAA2A]" />
                cached hybrid RRF
              </span>
            </div>
          </form>

          {/* Suggested Prompt Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {PRESET_PROMPTS.map((prompt) => (
              <button
                key={prompt.text}
                type="button"
                onClick={() => {
                  setQuery(prompt.text);
                  runSearch(prompt.text);
                }}
                className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/85 hover:bg-white border border-[#1C1C1E]/10 hover:border-[#1C1C1E]/25 text-xs font-sans text-[#1C1C1E]/75 hover:text-[#1C1C1E] shadow-[0_2px_8px_rgba(28,28,30,0.03)] hover:shadow-[0_6px_16px_rgba(28,28,30,0.06)] transition-all duration-150 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <span
                  className="w-1.5 h-1.5 rounded-[1px] transition-transform duration-150 group-hover:scale-125"
                  style={{ backgroundColor: prompt.dot }}
                />
                <span>{prompt.text}</span>
              </button>
            ))}
          </div>

          {/* Zero-Lag Cached RAG Answer Drawer */}
          <AnimatePresence mode="wait">
            {result && (
              <motion.div
                key={result.query + result.cacheMode}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="mt-5 w-full bg-white rounded-2xl border border-[#1C1C1E]/12 shadow-[0_14px_40px_rgba(28,28,30,0.07)] p-5 md:p-6 text-left"
              >
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-black/5">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-[#1C1C1E]/60">
                    <Sparkles className="w-3.5 h-3.5 text-[#DF6B41]" />
                    <span className="font-semibold text-[#1C1C1E]">RAG Answer</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#F5F3EC] border border-black/5 text-[10px] text-[#1C1C1E]/70">
                      {result.cached ? `⚡ cached (${result.cacheMode})` : "⚡ RRF hybrid"} · {result.latencyMs}ms
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    aria-label="Close answer"
                    className="p-1 rounded-full hover:bg-black/5 text-[#1C1C1E]/50 hover:text-[#1C1C1E] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="font-sans text-sm leading-relaxed text-[#1C1C1E]/90 whitespace-pre-line">
                  {result.answer}
                </p>

                {result.highlights.length > 0 && (
                  <ul className="mt-3.5 space-y-1.5 border-l-2 border-[#DF6B41]/60 pl-3">
                    {result.highlights.map((hl, i) => (
                      <li key={i} className="font-sans text-xs text-[#1C1C1E]/75 leading-snug">
                        {hl}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 pt-3 border-t border-black/5 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#1C1C1E]/45">
                    Sources:
                  </span>
                  {result.citations.map((c) => (
                    <span
                      key={c.id}
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#FAF9F6] border border-black/10 font-mono text-[10px] text-[#1C1C1E]/75"
                    >
                      <span>{c.source}</span>
                      <span className="text-[#DF6B41] font-bold">{c.score}%</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact Tablet/Mobile Row (unobtrusive, below chatbot) */}
          <div className="mt-8 flex lg:hidden flex-wrap items-center justify-center gap-6 opacity-90">
            <div className="scale-[0.82] origin-center">
              <SwayingPlant cursorPos={cursorPos} onTriggerQuery={handleIllustrationAsk} />
            </div>
            <div className="scale-[0.82] origin-center">
              <FloatingFolderCharacter cursorPos={cursorPos} onTriggerQuery={handleIllustrationAsk} />
            </div>
            <div className="hidden sm:block scale-[0.82] origin-center">
              <AnimatedBook cursorPos={cursorPos} onTriggerQuery={handleIllustrationAsk} />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Spacer */}
      <div className="h-3" />
    </section>
  );
}
