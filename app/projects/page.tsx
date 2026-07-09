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
            className="group flex items-baseline gap-6 border-t border-[var(--border)] py-8 hover:text-[var(--accent)] transition-colors"
          >
            <span className="font-mono text-xs tracking-widest text-[var(--muted)] shrink-0 w-6 pt-1">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex-1 min-w-0">
              <span className="font-display text-2xl text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                {project.title}
              </span>
              {project.status && (
                <span className="ml-3 font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
                  {project.status}
                </span>
              )}
              <p className="mt-2 text-base leading-relaxed text-[var(--muted)] max-w-2xl">
                {project.blurb}
              </p>
            </div>
            <div className="shrink-0 text-right hidden sm:block">
              <span className="font-mono text-xs tracking-widest text-[var(--muted)]">
                {project.tags.join(" · ")}
              </span>
              <br />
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
