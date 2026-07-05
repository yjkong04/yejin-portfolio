"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, allTags, type ProjectTag } from "@/data/projects";
import ProjectCard from "./ProjectCard";

type Filter = ProjectTag | "All";

const filters: Filter[] = ["All", ...allTags];

export default function ProjectGrid() {
  const [active, setActive] = useState<Filter>("All");

  const filtered = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((p) => p.tags.includes(active));
  }, [active]);

  return (
    <section id="projects" className="px-6 py-24 sm:py-32 bg-[var(--surface)]">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-3 mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
            03 / projects
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text)]">
            What I&apos;ve been building.
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((filter) => {
            const isActive = filter === active;
            return (
              <button
                key={filter}
                onClick={() => setActive(filter)}
                className={`rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-wider transition-colors ${
                  isActive
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-5 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center text-[var(--muted)] py-10">
            No projects match this filter yet.
          </p>
        )}
      </div>
    </section>
  );
}
