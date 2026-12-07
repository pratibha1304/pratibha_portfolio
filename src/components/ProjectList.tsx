"use client";

import { useState } from "react";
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
      className="w-full bg-[#1C1C1E] text-[#E8E4D8] py-24 px-6 select-none z-10 relative"
    >
      <div className="max-w-7xl mx-auto mb-12 border-b border-neutral-800 pb-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
        <h2 className="text-2xl md:text-4xl font-bold font-syne tracking-tight text-white">
          02 Selected Projects
        </h2>
        <span className="font-mono text-[11px] text-neutral-400">
          Click any project folder to open full case study &amp; interactive demo
        </span>
      </div>

      <LayoutGroup>
        {/* Side-by-side compact horizontal folders wrapping naturally */}
        <div className="max-w-7xl mx-auto pt-6 pb-8 flex flex-wrap items-center justify-center gap-6 md:gap-5">
          {PROJECTS.map((project, idx) => (
            <ProjectFolder
              key={project.id}
              project={project}
              orderIndex={idx}
              isSelected={activeBossIndex === idx}
              onOpen={handleOpenProject}
            />
          ))}
        </div>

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
