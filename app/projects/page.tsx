import Link from "next/link";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <div className="px-6 py-16 mx-auto max-w-6xl">
      <Link
        href="/"
        className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
      >
        ← Home
      </Link>

      <section className="mt-14">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          Projects
        </p>
        <h1 className="font-display mt-3 text-4xl sm:text-5xl leading-tight text-[var(--text)]">
          Things I&rsquo;ve built.
        </h1>
      </section>

      <div className="mt-10">
        {projects.map((project, i) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex items-start gap-6 border-t border-[var(--border)] py-8 -mx-4 px-4 hover:bg-[var(--surface)] transition-colors"
          >
            <span className="font-mono text-xs tracking-widest text-[var(--accent)] shrink-0 w-6 pt-1">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-2xl text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                  {project.title}
                </span>
                {project.status && (
                  <span className="font-mono text-xs uppercase tracking-widest px-1.5 py-0.5 bg-[var(--accent-faint)] text-[var(--accent)]">
                    {project.status}
                  </span>
                )}
              </div>
              <p className="mt-2 text-base leading-relaxed text-[var(--muted)] max-w-2xl">
                {project.blurb}
              </p>
            </div>
            <div className="shrink-0 text-right hidden sm:flex flex-col items-end gap-2">
              <div className="flex gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs tracking-wider px-2 py-0.5 bg-[var(--accent-faint)] text-[var(--accent)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="font-mono text-xs tracking-widest text-[var(--muted)]">
                {project.year}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
