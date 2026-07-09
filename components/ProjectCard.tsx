"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: Props) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
      className="group border-t border-[var(--text)] py-10 grid gap-6 md:grid-cols-[4rem_1fr_14rem] md:gap-10"
    >
      <span className="font-mono text-xs tracking-widest text-[var(--muted)] pt-2">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div>
        <h3 className="font-display text-3xl sm:text-4xl leading-tight text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
          {project.title}
        </h3>
        <p className="font-display italic mt-3 text-lg text-[var(--muted)]">
          {project.blurb}
        </p>
        <p className="mt-4 leading-relaxed text-[var(--text)] max-w-2xl">
          {project.description}
        </p>
        {/* Image slot: replace placeholder with imageUrl once screenshots are ready */}
        <div className="mt-6 max-w-2xl aspect-video border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center">
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
              Screenshot
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-row md:flex-col items-start gap-4 md:gap-5 md:pt-2 md:text-right md:items-end">
        <span className="font-mono text-xs tracking-widest text-[var(--muted)]">
          {project.year}
        </span>
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
          {project.tags.join(" · ")}
        </span>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            GitHub →
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            Live →
          </a>
        )}
        {project.writeupUrl && (
          <a
            href={project.writeupUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            Writeup →
          </a>
        )}
      </div>
    </motion.article>
  );
}
