"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ProjectData } from "@/data/projects";
import { ProjectThumbnail } from "./ProjectVisuals";

interface ProjectFolderProps {
  project: ProjectData;
  orderIndex: number;
  isSelected: boolean;
  onOpen: (project: ProjectData) => void;
}

export default function ProjectFolder({
  project,
  orderIndex,
  isSelected,
  onOpen,
}: ProjectFolderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const tabAlignClass =
    project.layout.tabAlign === "center"
      ? "ml-6"
      : project.layout.tabAlign === "right"
      ? "ml-auto mr-4"
      : "ml-3";

  const baseRotate = shouldReduceMotion || !isDesktop ? 0 : project.layout.rotate;
  const baseOffsetY = shouldReduceMotion || !isDesktop ? 0 : project.layout.offsetY;

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              x: isDesktop ? project.layout.entranceOffset.x : 0,
              y: isDesktop ? project.layout.entranceOffset.y + baseOffsetY : 20,
              rotate: baseRotate * 1.2,
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: isHovered ? baseOffsetY - 8 : baseOffsetY,
        rotate: isHovered ? 0 : baseRotate,
        scale: isHovered ? 1.03 : 1,
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 22,
        delay: isHovered ? 0 : orderIndex * 0.06,
      }}
      style={{
        zIndex: isHovered ? 40 : 10 + (orderIndex % 3),
      }}
      className="relative w-full max-w-[320px] min-[520px]:max-w-none mx-auto lg:mx-0 lg:w-[224px] lg:flex-none min-w-0"
    >
      {/* Subtle handwritten annotation (desktop) */}
      {project.layout.annotation && (
        <div
          className={`hidden lg:block absolute -top-5 right-2 font-serif italic text-[11px] text-[#E8E4D8]/60 pointer-events-none select-none transition-colors duration-200 ${
            isHovered ? "text-[#FFF1B5]" : ""
          }`}
        >
          ↳ {project.layout.annotation}
        </div>
      )}

      <motion.button
        type="button"
        layoutId={shouldReduceMotion ? undefined : `project-folder-${project.id}`}
        onClick={() => onOpen(project)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        aria-label={`Open project ${project.index}: ${project.title}`}
        className="w-full lg:w-[224px] text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF1B5] rounded-2xl cursor-pointer block"
      >
        {/* Physical Folder Tab */}
        <div className={`flex items-end ${tabAlignClass} w-fit relative z-10 translate-y-[2px]`}>
          <div
            style={{ backgroundColor: project.color }}
            className="px-3 py-1 rounded-t-xl border-2 border-b-0 border-[#161616] flex items-center gap-1.5 shadow-sm"
          >
            <span className="font-mono text-[10px] font-bold tracking-wider text-[#161616]">
              {project.index}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#161616]/35" />
          </div>
        </div>

        {/* Compact Rectangular Folder Body */}
        <div
          style={{
            backgroundColor: project.color,
            boxShadow: isHovered
              ? "0 22px 44px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.12)"
              : isSelected
              ? "0 14px 28px rgba(0, 0, 0, 0.38)"
              : "0 10px 22px rgba(0, 0, 0, 0.3)",
          }}
          className="relative w-full min-h-[268px] lg:w-[224px] lg:h-[286px] rounded-2xl rounded-tl-xl border-2 border-[#161616] p-3.5 flex flex-col justify-between text-[#161616] transition-shadow duration-300"
        >
          {/* Category + Open Pill */}
          <div className="flex items-center justify-between gap-1.5 pb-1.5 border-b border-black/10">
            <span className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-[#161616]/75 truncate">
              {project.category}
            </span>
            <motion.span
              initial={false}
              animate={{
                opacity: isHovered || !isDesktop ? 1 : 0,
                x: isHovered || !isDesktop ? 0 : -4,
              }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center gap-0.5 font-mono text-[8.5px] font-bold uppercase px-1.5 py-0.5 rounded bg-[#161616] text-white flex-shrink-0"
            >
              Open
              <ArrowUpRight className="w-2.5 h-2.5" />
            </motion.span>
          </div>

          {/* Miniature Visual Illustration */}
          <div className="my-2 h-[80px] w-full rounded-xl bg-white/45 border border-black/10 p-1.5 overflow-hidden flex items-center justify-center">
            <ProjectThumbnail
              projectId={project.id}
              accentColor={project.color}
              isHovered={isHovered}
            />
          </div>

          {/* Project Title & Concise Blurb */}
          <div className="space-y-1 min-w-0">
            <h3 className="font-syne font-extrabold text-[15px] leading-tight tracking-tight text-[#161616] truncate">
              {project.title}
            </h3>
            <p className="font-sans text-[11px] leading-snug text-[#161616]/80 line-clamp-2">
              {project.shortDesc}
            </p>
            <p className="font-mono text-[10px] font-bold leading-snug text-[#161616]">
              {project.headline}
            </p>
          </div>

          {/* Compact Tech Tags */}
          <div className="pt-2 border-t border-black/10 flex flex-wrap gap-1">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="font-mono text-[8.5px] font-semibold px-1.5 py-0.5 rounded bg-white/55 border border-black/10 text-[#161616]/85"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}
