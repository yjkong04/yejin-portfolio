import Link from "next/link";
import { projects } from "@/data/projects";

export default function ProjectsPreview() {
  return (
    <section
      id="projects"
      className="px-6 py-14 sm:py-16 border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline justify-between mb-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            01 — Projects
          </p>
          <Link
            href="/projects"
            className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            All projects →
          </Link>
        </div>

        <div>
          {projects.map((project, i) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex items-baseline gap-6 border-t border-[var(--border)] py-5 hover:text-[var(--accent)] transition-colors"
            >
              <span className="font-mono text-xs tracking-widest text-[var(--muted)] shrink-0 w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 min-w-0">
                <span className="font-display text-xl text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                  {project.title}
                </span>
                {project.status && (
                  <span className="ml-3 font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
                    {project.status}
                  </span>
                )}
                <p className="mt-0.5 text-sm text-[var(--muted)] truncate">
                  {project.blurb}
                </p>
              </div>
              <span className="font-mono text-xs tracking-widest text-[var(--muted)] shrink-0">
                {project.tags.join(" · ")}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
