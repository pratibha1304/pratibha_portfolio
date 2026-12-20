"use client";

import { motion } from "framer-motion";
import { Lock, ShieldAlert, Sparkles, Trophy } from "lucide-react";

// Helper component to render 12x12 retro pixel grid sprites
interface PixelSpriteProps {
  type: "medal" | "data" | "trophy" | "lock";
}

function PixelSprite({ type }: PixelSpriteProps) {
  // 12x12 grid patterns
  // Colors: '.' = transparent, 'R' = rust (#c1583a), 'T' = pastel blue (#C1DBE8), 'Y' = buttermilk (#FFF1B5), 'K' = black/dark (#1e1e20), 'P' = pastel lavender (#DBC1E8)
  const sprites = {
    // Star Medal (Accepted Researcher)
    medal: [
      "....YYYY....",
      "...YYYYYY...",
      "..YTYKKTYY..",
      ".YTYKKKTYTY.",
      "YYYYKKKKYYYY",
      "YYYYKKKKYYYY",
      ".YTYKKKTYTY.",
      "..YTYKKTYY..",
      "...YYYYYY...",
      "....RRRR....",
      "...RRRRRR...",
      "...R....R..."
    ],
    // Database Disk (Startup Finalist)
    data: [
      "....TTTT....",
      "..TTKKKKTT..",
      ".TKKKKKKKKT.",
      "TTTTTTTTTTTT",
      "T..........T",
      "TTTTTTTTTTTT",
      "T..........T",
      "TTTTTTTTTTTT",
      "T..........T",
      "TTTTTTTTTTTT",
      "..TTKKKKTT..",
      "....TTTT...."
    ],
    // Giant Gold Trophy (Google Scholar)
    trophy: [
      "...YYYYYY...",
      "..YYYYYYYY..",
      ".YYYYYYYYYY.",
      "YYY.KKKK.YYY",
      "YYY.KKKK.YYY",
      ".YYYYYYYYYY.",
      "..YYYYYYYY..",
      "...PPPPPP...",
      "....YYYY....",
      "....YYYY....",
      "...YYYYYY...",
      ".YYYYYYYYYY."
    ],
    // Lock (Gated Room Icon)
    lock: [
      "....KKKK....",
      "...KK..KK...",
      "..KK....KK..",
      "..KK....KK..",
      "KKKKKKKKKKKK",
      "KKKKKKKKKKKK",
      "KKKKK..KKKKK",
      "KKKKK..KKKKK",
      "KKKKKKKKKKKK",
      "KKKKKKKKKKKK",
      "KKKKKKKKKKKK",
      "KKKKKKKKKKKK"
    ]
  };

  const currentPattern = sprites[type];
  const colorMap: Record<string, string> = {
    ".": "transparent",
    "R": "#C1583A", // rust
    "T": "#C1DBE8", // pastel blue
    "Y": "#FFF1B5", // buttermilk
    "K": "#1e1e20", // dark slate
    "P": "#DBC1E8"  // pastel lavender
  };

  return (
    <svg viewBox="0 0 12 12" className="w-12 h-12 shape-rendering-crispEdges flex-shrink-0">
      {currentPattern.map((row, y) =>
        row.split("").map((char, x) => {
          const color = colorMap[char];
          if (color === "transparent") return null;
          return (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={color}
            />
          );
        })
      )}
    </svg>
  );
}

interface AchievementBadgeProps {
  locked: boolean;
}

export default function AchievementBadge({ locked }: AchievementBadgeProps) {
  return (
    <section id="trophies" className="w-full bg-[#222225] text-[#E8E4D8] py-20 md:py-24 px-4 sm:px-6 select-none z-10 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Level Header */}
        <div className="mb-10 md:mb-12 border-b border-neutral-800 pb-4">
          <h2 className="text-2xl md:text-4xl font-bold font-syne tracking-tight text-white">
            05 Achievements
          </h2>
          <p className="text-xs text-neutral-400 font-sans mt-1">
            {locked ? "Locked: Scroll past preceding sections to reveal achievements." : "Verified scholarships, peer-reviewed research, and national startup milestones"}
          </p>
        </div>

        {locked ? (
          /* GATED LOCK VIEW */
          <div className="bg-neutral-900/60 border-2 border-dashed border-neutral-800 rounded-lg p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-4 backdrop-blur-xs min-h-[320px]">
            <div className="p-4 bg-[#FFF1B5]/10 rounded-full border border-[#FFF1B5]/25 animate-pulse text-[#FFF1B5]">
              <Lock className="w-8 h-8" />
            </div>
            <div className="flex flex-col space-y-2 max-w-sm font-sans">
              <h3 className="font-bold text-base text-neutral-100 flex items-center justify-center font-syne">
                <ShieldAlert className="w-4 h-4 mr-1 text-[#C1583A]" /> Access Restricted
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Achievements are locked. Complete preceding experience levels to unlock.
              </p>
            </div>
            <div className="opacity-45 scale-[0.8] mt-2">
              <PixelSprite type="lock" />
            </div>
          </div>
        ) : (
          /* UNLOCKED VIEW */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-stretch">
            
            {/* Giant Centerpiece Trophy (Google Scholar) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="md:col-span-6 bg-neutral-900 border border-neutral-800 rounded-lg p-5 sm:p-6 flex flex-col justify-between shadow-[4px_4px_0px_#121214] sm:shadow-[8px_8px_0px_#121214] relative overflow-hidden group animate-fade-in min-w-0"
              data-cursor="pencil"
            >
              {/* Ambient Background sparkle rays */}
              <div className="absolute -top-12 -right-12 opacity-10 text-neutral-700 animate-pulse pointer-events-none">
                <Trophy className="w-48 h-48" />
              </div>

              <div className="flex flex-col space-y-5 relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <PixelSprite type="trophy" />
                  <span className="font-sans text-[10px] text-[#C1DBE8] bg-neutral-800 px-2.5 py-0.5 rounded border border-neutral-700 font-bold flex items-center uppercase tracking-wider">
                    <Sparkles className="w-3 h-3 mr-1" /> Scholarship
                  </span>
                </div>

                <div className="flex flex-col space-y-2.5">
                  <h3 className="font-sans font-bold text-xl sm:text-2xl text-neutral-100 group-hover:text-[#FFF1B5] transition-colors leading-tight">
                    Google TalentSprint WE Scholar
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    Selected among 200 scholars from 30,000+ applicants nationwide. Awarded a full educational scholarship sponsored by Google, including INR 1,00,000 stipend and structured software systems mentorship.
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-neutral-800 pt-4 font-sans text-[10px] text-neutral-400 flex flex-wrap items-center justify-between gap-2 relative z-10">
                <span>Google TalentSprint Program</span>
                <a
                  href="https://drive.google.com/file/d/1UZ01_YPL9f8J069o-10mNt9XwOssyATM/view?usp=drivesdk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] inline-flex items-center text-[#FFF1B5] hover:underline font-mono font-bold"
                >
                  [Scholar Certificate ↗]
                </a>
              </div>
            </motion.div>

            {/* Adjacent Trophy Cases (ICICV 2026 & IIT Madras E-Summit) */}
            <div className="md:col-span-6 flex flex-col space-y-5 sm:space-y-6 min-w-0">
              
              {/* Accepted Researcher */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="bg-neutral-900 border border-neutral-800 rounded-lg p-5 flex flex-col justify-between shadow-[4px_4px_0px_#121214] sm:shadow-[6px_6px_0px_#121214] hover:border-[#C1DBE8]/40 transition-colors group animate-fade-in min-w-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col space-y-2 min-w-0 flex-1">
                    <span className="font-sans text-[10px] text-[#C1DBE8] font-semibold uppercase tracking-wider">Research</span>
                    <h4 className="font-sans font-bold text-base text-neutral-100 group-hover:text-[#C1DBE8] transition-colors leading-tight font-syne">
                      Accepted Co-Author, ICICV 2026
                    </h4>
                    <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                      EEG seizure detection framework evaluated via Stratified 10-Fold CV: 99.67% on Bonn &amp; 100% on NSC-ND (150 segments, 10 subjects), benchmarked on Raspberry Pi 4 vs. x86.
                    </p>
                    <a
                      href="https://drive.google.com/file/d/1PQ5DRaTLfVTYiJvv-dXg6E9aCJaRsJSo/view?usp=drivesdk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] inline-flex items-center text-[#C1DBE8] hover:text-[#FFF1B5] font-mono text-[10px] font-bold w-fit"
                    >
                      [Presentation Certificate ↗]
                    </a>
                  </div>
                  <PixelSprite type="medal" />
                </div>
              </motion.div>

              {/* IIT Madras E-Summit */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-neutral-900 border border-neutral-800 rounded-lg p-5 flex flex-col justify-between shadow-[4px_4px_0px_#121214] sm:shadow-[6px_6px_0px_#121214] hover:border-[#DBC1E8]/40 transition-colors group animate-fade-in min-w-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col space-y-2 min-w-0 flex-1 font-sans">
                    <span className="font-sans text-[10px] text-[#DBC1E8] font-semibold uppercase tracking-wider">Startup Finalist</span>
                    <h4 className="font-sans font-bold text-base text-neutral-100 group-hover:text-[#DBC1E8] transition-colors leading-tight font-syne">
                      Top-40 Finalist, IIT Madras E-Summit
                    </h4>
                    <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                      Built and pitched the PeerUp matching &amp; real-time WebRTC collaboration platform at the IIT Madras E-Summit Grand Finale, placing in the top 40 nationally.
                    </p>
                    <a
                      href="https://drive.google.com/file/d/1R72uE91G_kL7wZ5rThWUiXpoBwIcaqPm/view?usp=drivesdk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] inline-flex items-center text-[#DBC1E8] hover:text-[#FFF1B5] font-mono text-[10px] font-bold w-fit"
                    >
                      [IIT-M Certificate ↗]
                    </a>
                  </div>
                  <PixelSprite type="data" />
                </div>
              </motion.div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
