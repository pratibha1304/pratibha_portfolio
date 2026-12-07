"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  X,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Layers,
  Cpu,
  CheckCircle2,
  Lightbulb,
  FolderOpen,
} from "lucide-react";
import { ProjectData } from "@/data/projects";
import { ProjectInteractiveDemo, ProjectThumbnail } from "./ProjectVisuals";

interface ProjectDetailProps {
  project: ProjectData | null;
  allProjects: ProjectData[];
  onClose: () => void;
  onSelectProject: (project: ProjectData) => void;
}

export default function ProjectDetail({
  project,
  allProjects,
  onClose,
  onSelectProject,
}: ProjectDetailProps) {
  const shouldReduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock background scroll & pause Lenis while detail panel is open
  useEffect(() => {
    if (!project) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("portfolio-modal-open"));

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.dispatchEvent(new CustomEvent("portfolio-modal-close"));
    };
  }, [project]);

  // Reset scroll position inside detail panel when switching projects
  useEffect(() => {
    if (project && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [project]);

  const currentIndex = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIndex >= 0
      ? allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    currentIndex >= 0 ? allProjects[(currentIndex + 1) % allProjects.length] : null;

  // Keyboard navigation: Escape to close, Left/Right arrows to switch projects
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft" && prevProject) {
        e.preventDefault();
        onSelectProject(prevProject);
      } else if (e.key === "ArrowRight" && nextProject) {
        e.preventDefault();
        onSelectProject(nextProject);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, prevProject, nextProject, onClose, onSelectProject]);

  if (!mounted || !project) return null;

  return createPortal(
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[80] flex items-center justify-center p-2 sm:p-6 md:p-10"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} project details`}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        {/* Expanded Physical Folder Window */}
        <motion.div
          layoutId={shouldReduceMotion ? undefined : `project-folder-${project.id}`}
          transition={{ type: "spring", stiffness: 250, damping: 28 }}
          className="relative z-10 w-full max-w-5xl max-h-[94vh] sm:max-h-[90vh] flex flex-col min-w-0"
        >
          {/* Top Folder Tab */}
          <div className="flex items-end justify-between gap-2 px-2 sm:px-4 translate-y-[2px] relative z-10">
            <div
              style={{ backgroundColor: project.color }}
              className="px-3 sm:px-4 py-1.5 rounded-t-xl border-2 border-b-0 border-[#161616] flex items-center gap-2 text-[#161616] min-w-0"
            >
              <FolderOpen className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="font-mono text-[10px] sm:text-xs font-bold truncate">
                FILE {project.index} {"//"} {project.category.toUpperCase()}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="mb-1.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-lg bg-[#1C1C1E] hover:bg-[#2A2A2E] border border-white/15 text-[#E8E4D8] font-mono text-[11px] font-bold shadow-lg transition-colors cursor-pointer flex-shrink-0"
            >
              <span className="hidden sm:inline">ESC</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Folder Main Shell */}
          <div
            ref={scrollContainerRef}
            data-lenis-prevent
            className="w-full flex-1 overflow-y-auto rounded-2xl rounded-tl-xl border-2 border-[#161616] bg-[#1C1C1E] text-[#E8E4D8] shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {/* A. Project Introduction Banner (Preserves Folder Color Identity) */}
                <div
                  style={{ backgroundColor: project.color }}
                  className="p-6 md:p-8 text-[#161616] border-b-2 border-[#161616]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-8 space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase px-2.5 py-0.5 rounded bg-[#161616] text-white">
                          Project {project.index}
                        </span>
                        <span className="font-mono text-[10px] font-bold uppercase px-2.5 py-0.5 rounded border border-[#161616]/25 bg-white/45">
                          {project.category}
                        </span>
                        {project.status && (
                          <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded bg-white/70 border border-[#161616]/15">
                            {project.status}
                          </span>
                        )}
                        {project.timeline && (
                          <span className="font-mono text-[10px] text-[#161616]/75 font-semibold">
                            {project.timeline}
                          </span>
                        )}
                      </div>

                      <h2 className="font-syne font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight leading-tight">
                        {project.title}
                      </h2>

                      <p className="font-sans text-sm md:text-base text-[#161616]/85 leading-relaxed max-w-2xl">
                        {project.tagline}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-md bg-white/60 border border-[#161616]/15 text-[#161616]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Main Visual Preview Card */}
                    <div className="lg:col-span-4 h-36 sm:h-40 rounded-xl bg-white/55 border-2 border-[#161616]/20 p-3 flex items-center justify-center shadow-inner">
                      <ProjectThumbnail
                        projectId={project.id}
                        accentColor={project.color}
                        isHovered
                      />
                    </div>
                  </div>
                </div>

                {/* Case Study Body (Sections B - I) */}
                <div className="p-6 md:p-8 space-y-8">
                  {/* B. Overview & C. Problem Statement */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-7 rounded-xl border border-neutral-800 bg-[#161618] p-5 space-y-3">
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-widest block"
                        style={{ color: project.color }}
                      >
                        B {"//"} Overview
                      </span>
                      <p className="font-sans text-xs sm:text-sm text-neutral-200 leading-relaxed">
                        {project.overview.what}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-neutral-800/80 text-xs">
                        <div>
                          <span className="font-mono text-[10px] uppercase text-neutral-400 block mb-1">
                            Why it was built
                          </span>
                          <p className="text-neutral-300 leading-relaxed">{project.overview.why}</p>
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase text-neutral-400 block mb-1">
                            Intended for
                          </span>
                          <p className="text-neutral-300 leading-relaxed">{project.overview.audience}</p>
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-5 rounded-xl border border-neutral-800 bg-[#161618] p-5 space-y-3">
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-widest block"
                        style={{ color: project.color }}
                      >
                        C {"//"} Problem Statement
                      </span>
                      <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                        {project.problemStatement}
                      </p>
                    </div>
                  </div>

                  {/* D. My Approach & Solution */}
                  <div className="rounded-xl border border-neutral-800 bg-[#161618] p-5 space-y-3">
                    <span
                      className="font-mono text-[10px] font-bold uppercase tracking-widest block"
                      style={{ color: project.color }}
                    >
                      D {"//"} Approach &amp; Solution
                    </span>
                    <ul className="space-y-2.5">
                      {project.approachAndSolution.map((step, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200 leading-relaxed">
                          <CheckCircle2
                            className="w-4 h-4 mt-0.5 flex-shrink-0"
                            style={{ color: project.color }}
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* E. Technical Implementation */}
                  <div className="rounded-xl border border-neutral-800 bg-[#161618] p-5 space-y-5">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4" style={{ color: project.color }} />
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-widest"
                        style={{ color: project.color }}
                      >
                        E {"//"} Technical Implementation
                      </span>
                    </div>

                    {/* Architecture & Workflow */}
                    <div className="space-y-2">
                      <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                        Architecture &amp; End-to-End Workflow
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {project.technicalImplementation.workflow.map((w, i) => (
                          <div
                            key={i}
                            className="px-3 py-2 rounded-lg bg-[#1C1C1E] border border-neutral-800/90 font-mono text-[11px] text-neutral-300 leading-snug"
                          >
                            {w}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Breakdown Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-neutral-800/80 text-xs">
                      <div>
                        <span className="font-mono text-[10px] uppercase text-neutral-400 block mb-1.5">
                          Languages
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technicalImplementation.languages.map((item) => (
                            <span
                              key={item}
                              className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-700 font-mono text-[10px] text-neutral-200"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="font-mono text-[10px] uppercase text-neutral-400 block mb-1.5">
                          Frameworks &amp; Libraries
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technicalImplementation.frameworks.map((item) => (
                            <span
                              key={item}
                              className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-700 font-mono text-[10px] text-neutral-200"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="font-mono text-[10px] uppercase text-neutral-400 block mb-1.5">
                          APIs &amp; Databases
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technicalImplementation.apisAndDatabases.map((item) => (
                            <span
                              key={item}
                              className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-700 font-mono text-[10px] text-neutral-200"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {project.technicalImplementation.aiModels &&
                      project.technicalImplementation.aiModels.length > 0 && (
                        <div className="pt-2 border-t border-neutral-800/80">
                          <span className="font-mono text-[10px] uppercase text-neutral-400 block mb-1.5">
                            AI / ML &amp; Retrieval Components
                          </span>
                          <ul className="space-y-1 text-xs text-neutral-300">
                            {project.technicalImplementation.aiModels.map((m, i) => (
                              <li key={i} className="font-mono text-[11px]">
                                • {m}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                    <div className="pt-2 border-t border-neutral-800/80">
                      <span className="font-mono text-[10px] uppercase text-neutral-400 block mb-1.5">
                        My Individual Contributions
                      </span>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-200">
                        {project.technicalImplementation.myContributions.map((c, i) => (
                          <li key={i} className="leading-relaxed">
                            — {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* F. Evaluation & Results */}
                  <div className="rounded-xl border border-neutral-800 bg-[#161618] p-5 space-y-3">
                    <span
                      className="font-mono text-[10px] font-bold uppercase tracking-widest block"
                      style={{ color: project.color }}
                    >
                      F {"//"} Evaluation, Methodology &amp; Results
                    </span>
                    <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      <span className="font-mono text-[10px] uppercase text-neutral-400 mr-2">
                        Setup:
                      </span>
                      {project.evaluationAndResults.methodology}
                    </p>
                    <ul className="space-y-2 pt-1">
                      {project.evaluationAndResults.outcomes.map((outcome, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 mt-0.5 flex-shrink-0"
                            style={{ color: project.color }}
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* G. Key Features */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4" style={{ color: project.color }} />
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-widest"
                        style={{ color: project.color }}
                      >
                        G {"//"} Key Features
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {project.keyFeatures.map((feat) => (
                        <div
                          key={feat.title}
                          className="rounded-xl border border-neutral-800 bg-[#161618] p-4 space-y-1"
                        >
                          <h4 className="font-syne font-bold text-sm text-white">
                            {feat.title}
                          </h4>
                          <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                            {feat.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* H. Interactive Demonstration */}
                  <div className="space-y-3">
                    <span
                      className="font-mono text-[10px] font-bold uppercase tracking-widest block"
                      style={{ color: project.color }}
                    >
                      H {"//"} Interactive Demonstration
                    </span>
                    <ProjectInteractiveDemo
                      projectId={project.id}
                      accentColor={project.color}
                    />
                  </div>

                  {/* I. Challenges & Learnings */}
                  <div className="rounded-xl border border-neutral-800 bg-[#161618] p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <Lightbulb className="w-4 h-4" style={{ color: project.color }} />
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-widest"
                        style={{ color: project.color }}
                      >
                        I {"//"} Challenges &amp; Learnings
                      </span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      {project.challengesAndLearnings.map((item, i) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* J. Project Links (Only display provided links) */}
                  {project.links.length > 0 && (
                    <div className="rounded-xl border border-neutral-800 bg-[#161618] p-5 space-y-3">
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-widest block"
                        style={{ color: project.color }}
                      >
                        J {"//"} Project Links
                      </span>
                      <div className="flex flex-wrap gap-3">
                        {project.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ backgroundColor: project.color }}
                            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-bold text-[#161616] hover:opacity-90 transition-opacity"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bottom In-Panel Navigation */}
                  <div className="pt-5 border-t border-neutral-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    {prevProject ? (
                      <button
                        type="button"
                        onClick={() => onSelectProject(prevProject)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#161618] hover:border-neutral-600 text-left transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4 text-neutral-400" />
                        <div>
                          <span className="font-mono text-[9px] uppercase text-neutral-500 block">
                            Previous Project
                          </span>
                          <span className="font-syne font-bold text-xs text-white">
                            {prevProject.index}. {prevProject.title}
                          </span>
                        </div>
                      </button>
                    ) : (
                      <div />
                    )}

                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2.5 rounded-xl border border-neutral-700 hover:bg-neutral-800 font-mono text-xs font-bold text-[#E8E4D8] transition-colors cursor-pointer"
                    >
                      Back to Projects
                    </button>

                    {nextProject ? (
                      <button
                        type="button"
                        onClick={() => onSelectProject(nextProject)}
                        className="flex items-center justify-end gap-2 px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#161618] hover:border-neutral-600 text-right transition-colors cursor-pointer"
                      >
                        <div>
                          <span className="font-mono text-[9px] uppercase text-neutral-500 block">
                            Next Project
                          </span>
                          <span className="font-syne font-bold text-xs text-white">
                            {nextProject.index}. {nextProject.title}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-neutral-400" />
                      </button>
                    ) : (
                      <div />
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}
