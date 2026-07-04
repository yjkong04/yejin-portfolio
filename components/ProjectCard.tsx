"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
      className="group flex flex-col rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 transition-all hover:border-[var(--accent)] hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
          {project.title}
        </h3>
        <span className="font-mono text-xs text-[var(--muted)] shrink-0">
          {project.year}
        </span>
      </div>

      <p className="mt-2 text-sm text-[var(--muted)]">{project.blurb}</p>

      <p className="mt-4 text-sm text-[var(--text)] leading-relaxed flex-1">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-sm bg-[var(--bg)] border border-[var(--border)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]"
          >
            {tag}
          </span>
        ))}
      </div>

      {(project.githubUrl || project.liveUrl || project.writeupUrl) && (
        <div className="mt-5 flex items-center gap-4 text-sm">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
            >
              GitHub →
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
            >
              Live →
            </a>
          )}
          {project.writeupUrl && (
            <a
              href={project.writeupUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
            >
              Writeup →
            </a>
          )}
        </div>
      )}
    </motion.article>
  );
}
