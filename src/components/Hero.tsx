"use client";

import Image from "next/image";

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full flex flex-col">
      {/* ================= HERO (Daniel Lee Style Full-Bleed Grayscale Stage) ================= */}
      <section 
        id="about" 
        className="relative min-h-screen bg-[#1C1C1E] text-[#E8E4D8] flex flex-col justify-between p-6 md:p-12 overflow-hidden select-none z-10"
      >
        
        {/* Full-Bleed Profile Photo background (desaturated, contrast) */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src="/my-photo.png"
            alt="Pratibha Soni Profile"
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: "40% 30%" }}
            className="object-cover filter grayscale contrast-[1.1] brightness-[1.05] transition-all duration-500"
          />
          {/* Subtle gradient vignette overlay (no block dark overlay to preserve image visibility) */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/45 pointer-events-none" />
        </div>

        {/* Translucent Name Watermark with gradient fill effect behind header overlay */}
        <div className="absolute top-[35%] left-[5%] z-10 font-syne font-extrabold uppercase text-[12vw] leading-[0.9] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-[#E8E4D8]/20 via-[#E8E4D8]/5 to-transparent pointer-events-none select-none">
          PRATIBHA<br />SONI
        </div>

        {/* Top Header */}
        <div className="relative z-20 flex justify-between items-center w-full max-w-7xl mx-auto font-sans text-xs tracking-wider uppercase">
          <span className="font-bold text-[#E8E4D8] font-syne text-sm">PRATIBHA SONI</span>
          <div className="flex space-x-6 text-[#E8E4D8]/75">
            <button onClick={() => scrollToSection("about")} className="hover:text-white font-semibold uppercase">about</button>
            <button onClick={() => scrollToSection("skills")} className="hover:text-white font-semibold uppercase">skills</button>
            <button onClick={() => scrollToSection("projects")} className="hover:text-white font-semibold uppercase">projects</button>
            <button onClick={() => scrollToSection("guild-hall")} className="hover:text-white font-semibold uppercase">experience</button>
            <button onClick={() => scrollToSection("contact")} className="hover:text-white font-semibold uppercase">contact</button>
          </div>
        </div>

        {/* Main Content Area: Frosted glass ABOUT ME card on the right */}
        <div className="relative z-20 flex-1 w-full max-w-7xl mx-auto flex justify-end items-center my-8">
          
          <div className="w-full lg:w-[45%] bg-black/40 border border-white/10 backdrop-blur-md rounded-2xl p-6 md:p-10 shadow-2xl flex flex-col space-y-5 text-left">
            <div className="space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#FFF1B5] block font-bold">
                ABOUT ME
              </span>
              <h2 className="font-syne font-bold text-2xl md:text-3xl tracking-tight leading-none text-white pt-1">
                Software &amp; AI Engineer
              </h2>
            </div>

            <div className="font-sans text-xs md:text-sm text-[#E8E4D8]/90 leading-relaxed space-y-4 pt-2">
              <p className="font-serif italic text-base text-[#FFF1B5] border-l-2 border-[#C1DBE8] pl-3 leading-snug">
                Obsessive about new tools. Mediocre at new hobbies. Doing both anyway.
              </p>
              <p className="text-xs text-[#E8E4D8]/80 leading-relaxed">
                I build things at 3am, publish research at conferences, and once got picked from 30,000+ applicants because apparently that combination works. Spent the last few months getting paid to break production code in Elixir and Phoenix, turns out that&apos;s the fastest way to learn how to fix it.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Name, Subtitle, and Timeline Navigation Slider */}
        <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-6 pt-6 border-t border-white/10">
          
          {/* Bottom Left Details */}
          <div className="flex flex-col text-left">
            <h1 className="font-syne font-extrabold text-2xl md:text-3xl tracking-tight text-[#E8E4D8] leading-none uppercase">
              PRATIBHA SONI
            </h1>
            <span className="font-sans text-[10px] text-[#E8E4D8]/70 uppercase tracking-widest font-semibold mt-1.5">
              AI &amp; SOFTWARE ENGINEER
            </span>
          </div>

          {/* Navigation Slider deck at bottom right */}
          <div className="flex flex-col space-y-2 w-full md:w-auto">
            <div className="w-full md:w-80 h-0.5 bg-white/10 relative">
              <div className="absolute left-[0%] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#E8E4D8] border-2 border-[#1C1C1E]" />
            </div>
            <div className="flex justify-between text-[9px] font-mono text-[#E8E4D8]/60 font-bold uppercase tracking-wider">
              <button onClick={() => scrollToSection("about")} className="hover:text-white">00 ABOUT</button>
              <button onClick={() => scrollToSection("skills")} className="hover:text-white">01 SKILLS</button>
              <button onClick={() => scrollToSection("projects")} className="hover:text-white">02 PROJECTS</button>
              <button onClick={() => scrollToSection("guild-hall")} className="hover:text-white">04 EXP</button>
            </div>
          </div>

        </div>

      </section>
    </div>
  );
}
