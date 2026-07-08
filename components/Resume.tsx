import { profile } from "@/data/profile";

const skillGroups = [
  { label: "Languages", items: "Python, TypeScript, R, SQL, Bash" },
  { label: "ML & Data", items: "PyTorch, scikit-learn, pandas, numpy, Jupyter, pgvector" },
  { label: "Biomedical", items: "Bioconductor, DESeq2, GATK, samtools, NCBI APIs" },
  { label: "Infrastructure", items: "Git, Docker, Vercel, PostgreSQL, REST" },
];

export default function Resume() {
  return (
    <section
      id="resume"
      className="px-6 py-24 sm:py-28 bg-[var(--surface)] border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="md:grid md:grid-cols-[1fr_2fr] md:gap-16 md:items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              04 — Resume
            </p>
            <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-tight text-[var(--text)]">
              What I&rsquo;ve learned.
            </h2>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-block border border-[var(--accent)] px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg)] transition-colors rounded-sm"
              >
                Download PDF →
              </a>
            )}
          </div>

          <ol className="mt-14 md:mt-0">
            {skillGroups.map((group) => (
              <li
                key={group.label}
                className="border-t border-[var(--border)] py-6 grid grid-cols-[8rem_1fr] gap-6"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] pt-0.5">
                  {group.label}
                </span>
                <p className="leading-relaxed text-[var(--text)]">{group.items}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
