import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="px-6 py-16 mx-auto max-w-3xl">
      <Link
        href="/#projects"
        className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
      >
        ← Projects
      </Link>

      <div className="mt-10">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs tracking-wider px-2 py-0.5 bg-[var(--accent-faint)] text-[var(--accent)]"
            >
              {tag}
            </span>
          ))}
          <span className="font-mono text-xs tracking-wider px-2 py-0.5 text-[var(--muted)]">
            {project.year}
          </span>
          {project.status && (
            <span className="font-mono text-xs tracking-wider px-2 py-0.5 bg-[var(--accent-faint)] text-[var(--accent)]">
              {project.status}
            </span>
          )}
        </div>
        <h1 className="font-display mt-3 text-4xl sm:text-5xl leading-tight text-[var(--text)]">
          {project.title}
        </h1>
        <p className="font-display italic mt-3 text-xl text-[var(--muted)] border-l-2 border-[var(--accent)] pl-4">
          {project.blurb}
        </p>
      </div>

      {project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={project.title}
          className="mt-10 w-full aspect-video object-cover border border-[var(--border)]"
        />
      ) : (
        <div className="mt-10 w-full aspect-video border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
            Screenshot
          </span>
        </div>
      )}

      {project.caseStudy ? (
        <div className="mt-12 space-y-10">
          <div>
            <h2 className="font-display text-2xl text-[var(--text)]">
              The problem
            </h2>
            <p className="mt-4 leading-relaxed text-[var(--text)]">
              {project.caseStudy.problem}
            </p>
          </div>

          {project.caseStudy.sections.map((section, i) => (
            <div key={i} className="border-t border-[var(--border)] pt-8">
              <h3 className="font-display text-xl text-[var(--text)] border-l-2 border-[var(--accent)] pl-4">
                {section.heading}
              </h3>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">
                {section.body}
              </p>
            </div>
          ))}

          {project.caseStudy.reflection && (
            <div className="mt-10 bg-[var(--accent)] px-8 py-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--bg)] opacity-60 mb-4">
                Reflection
              </p>
              <p className="font-display italic text-xl leading-snug text-[var(--bg)]">
                {project.caseStudy.reflection}
              </p>
            </div>
          )}
        </div>
      ) : (
        <p className="mt-12 leading-relaxed text-[var(--text)]">
          {project.description}
        </p>
      )}

      <div className="mt-12 flex gap-4 border-t border-[var(--border)] pt-8">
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
    </div>
  );
}
