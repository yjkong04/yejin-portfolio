import Link from "next/link";

const roles = [
  {
    title: "Operations Lead & Applied ML Scientist",
    org: "a healthtech company",
    period: "Apr 2026 — Present",
  },
  {
    title: "Extern, Document Intelligence",
    org: "Outamation",
    period: "Oct 2025 — Jan 2026",
  },
  {
    title: "President",
    org: "GFI Alternative Protein Project at UofT",
    period: "Sep 2024 (ended)",
  },
];

export default function ExperiencePreview() {
  return (
    <section
      id="experience"
      className="px-6 py-14 sm:py-16 bg-[var(--surface)] border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline justify-between mb-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            02 — Experience
          </p>
          <Link
            href="/about"
            className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            Full background →
          </Link>
        </div>

        <div>
          {roles.map((role, i) => (
            <div
              key={i}
              className="flex items-baseline gap-6 border-t border-[var(--border)] py-4"
            >
              <span className="font-mono text-xs tracking-widest text-[var(--accent)] shrink-0 w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 min-w-0">
                <span className="font-display text-xl text-[var(--text)]">
                  {role.title}
                </span>
                <span className="font-display italic text-lg text-[var(--muted)] ml-2">
                  — {role.org}
                </span>
              </div>
              <span className="font-mono text-xs tracking-widest text-[var(--muted)] shrink-0 hidden sm:block">
                {role.period}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
