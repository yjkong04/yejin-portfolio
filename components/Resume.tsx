import { profile } from "@/data/profile";

const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "TypeScript", "R", "SQL", "Bash"],
  },
  {
    label: "ML & Data",
    items: [
      "PyTorch",
      "scikit-learn",
      "pandas",
      "numpy",
      "Jupyter",
      "pgvector",
    ],
  },
  {
    label: "Biomedical",
    items: ["Bioconductor", "Nextflow", "Galaxy", "GEO / SRA"],
  },
  {
    label: "Tooling",
    items: ["Postgres", "Bun", "Next.js", "Docker", "Git"],
  },
];

export default function Resume() {
  return (
    <section id="resume" className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
              03 / resume
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text)]">
              The short version.
            </h2>
            <a
              href={profile.resumeUrl}
              className="mt-6 inline-flex items-center rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)] transition-colors"
              download
            >
              Download PDF ↓
            </a>
          </div>

          <div className="space-y-8">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] mb-3">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-sm text-[var(--text)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
