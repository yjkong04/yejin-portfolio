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
    <section
      id="projects"
      className="px-6 py-24 sm:py-28 border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              03 — Projects
            </p>
            <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-tight text-[var(--text)]">
              What I&rsquo;ve been building.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const isActive = filter === active;
              return (
                <button
                  key={filter}
                  onClick={() => setActive(filter)}
                  className={`rounded-sm border px-3 py-1 font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer ${
                    isActive
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)]"
                      : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout>
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="border-t border-[var(--text)] pt-10 font-display italic text-lg text-[var(--muted)]">
            Nothing under this tag yet — more coming.
          </p>
        )}
      </div>
    </section>
  );
}
