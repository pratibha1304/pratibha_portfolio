"use client";

import { useEffect, useState } from "react";
import { LayoutGroup } from "framer-motion";
import { PROJECTS, ProjectData } from "@/data/projects";
import ProjectFolder from "./ProjectFolder";
import ProjectDetail from "./ProjectDetail";

interface ProjectListProps {
  activeBossIndex: number;
  onSelectProject: (index: number) => void;
  onBossComplete: (index: number) => void;
  onHpDamage?: (damage: number) => void;
}

export default function ProjectList({
  activeBossIndex,
  onSelectProject,
  onBossComplete,
}: ProjectListProps) {
  const [openedProject, setOpenedProject] = useState<ProjectData | null>(null);
  const [showOtherProjects, setShowOtherProjects] = useState(false);

  // Section height changes when Other projects expands; let scroll
  // animations recalculate so the Research section moves down with it.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
    });
    return () => cancelAnimationFrame(id);
  }, [showOtherProjects]);

  const handleOpenProject = (project: ProjectData) => {
    const idx = PROJECTS.findIndex((p) => p.id === project.id);
    if (idx >= 0) {
      onSelectProject(idx);
      onBossComplete(idx);
    }
    setOpenedProject(project);
  };

  return (
    <section
      id="projects"
      className="w-full bg-[#1C1C1E] text-[#E8E4D8] py-20 md:py-24 px-4 sm:px-6 select-none z-10 relative"
    >
      <div className="max-w-7xl mx-auto mb-10 md:mb-12 border-b border-neutral-800 pb-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
        <h2 className="text-2xl md:text-4xl font-bold font-syne tracking-tight text-white">
          02 Selected Projects
        </h2>
        <span className="font-mono text-[11px] text-neutral-400">
          Tap any project folder to open full case study, evaluation &amp; links
        </span>
      </div>

      <LayoutGroup>
        {/* Mobile/Tablet: 1-col / 2-col responsive grid. Desktop (lg+): horizontal side-by-side folders */}
        <div className="max-w-6xl mx-auto w-full pt-4 pb-6 grid grid-cols-1 min-[520px]:grid-cols-2 lg:grid-cols-3 justify-items-center gap-5 sm:gap-6 lg:gap-8">
          {["debugdiary", "hindi-rag", "peerup"]
            .map((id) => PROJECTS.find((p) => p.id === id))
            .filter((p): p is ProjectData => Boolean(p))
            .map((project, idx) => (
              <ProjectFolder
                key={project.id}
                project={project}
                orderIndex={idx}
                isSelected={activeBossIndex === PROJECTS.indexOf(project)}
                onOpen={handleOpenProject}
              />
            ))}
        </div>

        <div className="max-w-7xl mx-auto mt-10 mb-4">
          <button
            type="button"
            onClick={() => setShowOtherProjects((v) => !v)}
            aria-expanded={showOtherProjects}
            className="h-9 px-4 inline-flex items-center gap-2 rounded-md border border-neutral-700 bg-[#161618] font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-300 hover:text-white hover:border-neutral-500 transition-colors cursor-pointer"
          >
            Other projects
            <span aria-hidden="true">{showOtherProjects ? "-" : "+"}</span>
          </button>
        </div>
        {showOtherProjects && (
        <div className="max-w-6xl mx-auto w-full pb-6 grid grid-cols-1 min-[520px]:grid-cols-2 lg:grid-cols-3 justify-items-center gap-5 sm:gap-6 lg:gap-8 opacity-90">
          {["sheshield", "rsa-crypt"]
            .map((id) => PROJECTS.find((p) => p.id === id))
            .filter((p): p is ProjectData => Boolean(p))
            .map((project, idx) => (
              <ProjectFolder
                key={project.id}
                project={project}
                orderIndex={idx + 3}
                isSelected={activeBossIndex === PROJECTS.indexOf(project)}
                onOpen={handleOpenProject}
              />
            ))}
        </div>
        )}

        {/* Expanded Project Case Study Window */}
        <ProjectDetail
          project={openedProject}
          allProjects={PROJECTS}
          onClose={() => setOpenedProject(null)}
          onSelectProject={handleOpenProject}
        />
      </LayoutGroup>
    </section>
  );
}
