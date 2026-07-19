"use client";

import { useState } from "react";
import { Activity, Cpu, ShieldCheck } from "lucide-react";

// Pixel art style SVG for Raspberry Pi 4 Edge Device
const PixelRaspberryPi = () => (
  <svg viewBox="0 0 100 70" className="w-24 h-16 shape-rendering-crispEdges flex-shrink-0">
    {/* Board Green base */}
    <rect x="5" y="5" width="90" height="60" rx="3" fill="#1b5e20" />
    <rect x="8" y="8" width="84" height="54" rx="2" fill="#2e7d32" />
    
    {/* GPIO Pins Header */}
    <rect x="15" y="10" width="70" height="4" fill="#000000" />
    {Array.from({ length: 15 }).map((_, i) => (
      <rect key={i} x={16 + i * 4.6} y={8} width={2} height={2} fill="#ffb300" />
    ))}

    {/* Broadcom SoC (CPU) Chip */}
    <rect x="42" y="24" width="16" height="16" fill="#212121" stroke="#37474f" strokeWidth="1" />
    <rect x="45" y="27" width="10" height="10" fill="#1565c0" />
    <text x="50" y="34" className="font-mono text-[4px] fill-white text-center font-bold" textAnchor="middle">CPU</text>

    {/* RAM Chip */}
    <rect x="68" y="24" width="14" height="14" fill="#424242" />
    <text x="75" y="32" className="font-mono text-[3px] fill-white/80 text-center" textAnchor="middle">RAM</text>

    {/* USB & Ethernet Ports */}
    <rect x="88" y="14" width="8" height="12" fill="#e0e0e0" />
    <rect x="88" y="30" width="8" height="12" fill="#e0e0e0" stroke="#757575" strokeWidth="0.5" />
    <rect x="88" y="46" width="8" height="12" fill="#e0e0e0" />

    {/* Audio & HDMI Jacks */}
    <rect x="30" y="58" width="6" height="8" fill="#e0e0e0" />
    <rect x="15" y="58" width="8" height="8" fill="#e0e0e0" />

    {/* Power USB-C Port */}
    <rect x="8" y="20" width="4" height="8" fill="#e0e0e0" />
  </svg>
);

export default function TerminalDemo() {
  const [activeInstrument, setActiveInstrument] = useState<"vmd" | "efd" | "fdm" | null>(null);

  const instruments = {
    vmd: {
      name: "Variational Mode Decomposition (VMD)",
      frequency: "Recursive decomposition into quasi-orthogonal intrinsic mode functions.",
      wave: (
        <path
          d="M 0 30 Q 15 5, 30 55 T 60 5 T 90 55 T 120 5 T 150 55 T 180 5 T 210 55 T 240 30"
          className="stroke-[#C1DBE8] fill-none"
          strokeWidth="2"
          strokeDasharray="4,4"
        />
      )
    },
    efd: {
      name: "Empirical Fourier Decomposition (EFD)",
      frequency: "Fourier-boundary adaptation for non-stationary EEG micro-traces.",
      wave: (
        <path
          d="M 0 30 Q 8 10, 16 50 T 32 10 T 48 50 T 64 10 T 80 50 T 96 10 T 112 50 T 128 30"
          className="stroke-[#DBC1E8] fill-none"
          strokeWidth="2"
        />
      )
    },
    fdm: {
      name: "Fourier Decomposition Method (FDM)",
      frequency: "Lattice segmentation filters extracting high-frequency seizure spikes.",
      wave: (
        <path
          d="M 0 30 Q 4 15, 8 45 T 16 15 T 24 45 T 32 15 T 40 45 T 48 15 T 56 45 T 64 30"
          className="stroke-[#FFF1B5] fill-none"
          strokeWidth="2.5"
        />
      )
    }
  };

  return (
    <section id="the-lab" className="w-full bg-[#252528] text-[#E8E4D8] py-24 px-6 select-none z-10 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Level Header without dashes */}
        <div className="mb-12 border-b border-neutral-800 pb-4">
          <h2 className="text-2xl md:text-4xl font-bold font-syne tracking-tight text-white">
            03 Research
          </h2>
          <p className="text-xs text-neutral-400 font-sans mt-1 flex flex-wrap gap-2.5 items-center">
            <span>Signal decomposition and analysis pipeline. Research paper accepted at ICICV 2026.</span>
            <a
              href="/research-certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C1DBE8] hover:text-[#FFF1B5] underline font-mono text-[10px] font-bold"
            >
              [View Research Certificate]
            </a>
          </p>
        </div>

        <div 
          className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 md:p-8 shadow-[8px_8px_0px_#121214] font-mono text-xs text-neutral-100 select-none relative"
          data-cursor="terminal"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Bench Instruments */}
            <div className="lg:col-span-6 flex flex-col space-y-6">
              <div className="flex items-center space-x-2 border-b border-neutral-800 pb-2">
                <Activity className="w-4 h-4 text-[#C1DBE8] animate-pulse" />
                <span className="font-bold text-[#C1DBE8] font-sans">Signal Diagnostics</span>
              </div>

              <p className="text-[11px] text-neutral-300 leading-relaxed font-sans">
                Select decomposition steps below to run diagnostics and visualize signal bands.
              </p>

              {/* Bench Instruments Grid */}
              <div className="grid grid-cols-3 gap-3">
                {(Object.keys(instruments) as Array<keyof typeof instruments>).map((key) => {
                  const isActive = activeInstrument === key;
                  return (
                    <button
                      key={key}
                      onMouseEnter={() => setActiveInstrument(key)}
                      onMouseLeave={() => setActiveInstrument(null)}
                      className={`p-3 border rounded text-center transition-all flex flex-col items-center justify-center space-y-2 active:scale-95 ${
                        isActive
                          ? "bg-[#C1DBE8]/10 border-[#C1DBE8] text-[#C1DBE8] font-bold shadow-[0_0_10px_rgba(193,219,232,0.15)]"
                          : "border-neutral-800 hover:border-[#C1DBE8]/40"
                      }`}
                    >
                      <span className="font-bold text-xs uppercase">{key}</span>
                      <span className="text-[8px] text-paper-warm/50">INSTRUMENT</span>
                    </button>
                  );
                })}
              </div>

              {/* Diagnostic readout box */}
              <div className="border border-neutral-800 bg-near-black/50 p-4 rounded min-h-[90px] flex items-center justify-center text-[10px]">
                {activeInstrument ? (
                  <div className="flex flex-col space-y-1 w-full">
                    <span className="text-[#C1DBE8] font-bold">{instruments[activeInstrument].name}</span>
                    <span className="text-paper-warm/85">{instruments[activeInstrument].frequency}</span>
                  </div>
                ) : (
                  <span className="text-paper-warm/35 italic">[readout_idle: hover decomposition instruments to extract wave traces]</span>
                )}
              </div>
            </div>

            {/* Right Column: Oscilloscope display & RPi payout */}
            <div className="lg:col-span-6 flex flex-col space-y-6">
              
              {/* Oscilloscope Screen */}
              <div className="border border-neutral-800 bg-near-black rounded p-4 h-48 flex flex-col justify-between relative overflow-hidden">
                {/* Grid gridlines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(193,219,232,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(193,219,232,0.02)_1px,transparent_1px)] bg-[size:15px_15px] pointer-events-none" />

                <div className="flex justify-between items-center text-[8px] text-[#C1DBE8]/60 z-10">
                  <span>OSCILLOSCOPE_GRID</span>
                  <span>SWEEP: AUTO</span>
                </div>

                {/* Dynamic Waveforms */}
                <div className="flex-1 flex items-center justify-center z-10 w-full overflow-hidden">
                  <svg viewBox="0 0 240 60" className="w-full h-12">
                    {activeInstrument ? (
                      instruments[activeInstrument].wave
                    ) : (
                      <path
                        d="M 0 30 L 240 30"
                        className="stroke-[#C1DBE8]/30 fill-none"
                        strokeWidth="1.5"
                      />
                    )}
                  </svg>
                </div>

                {/* Diagnostic accuracy displays */}
                <div className="grid grid-cols-2 gap-4 border-t border-neutral-800 pt-2 z-10 text-[10px] font-sans">
                  <div className="flex flex-col">
                    <span className="text-neutral-400 text-[9px] uppercase font-semibold">NSC-ND accuracy</span>
                    <span className="text-emerald-400 font-bold text-base flex items-center">
                      100% <ShieldCheck className="w-3.5 h-3.5 ml-1 animate-bounce" />
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-neutral-400 text-[9px] uppercase font-semibold">Bonn accuracy</span>
                    <span className="text-emerald-400 font-bold text-base flex items-center">
                      99.67% <ShieldCheck className="w-3.5 h-3.5 ml-1 animate-bounce" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Edge hardware device connection */}
              <div className="flex items-center space-x-4 border border-neutral-800 rounded-lg p-3 bg-near-black/35 font-sans">
                <PixelRaspberryPi />
                <div className="flex flex-col space-y-1 text-xs">
                  <span className="text-[#FFF1B5] font-bold flex items-center font-syne text-[11px] uppercase tracking-wide">
                    <Cpu className="w-3 h-3 mr-1" /> Edge hardware deployment
                  </span>
                  <p className="text-neutral-300 text-[10px] leading-normal font-sans">
                    Classifiers compiled and deployed to Raspberry Pi 4 edge device for portable real-time diagnostic applications.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

    </section>
  );
}
