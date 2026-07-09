const principles = [
  {
    title: "Who models serve, and who they miss.",
    body: "Fairness audits by default. Concept-bottleneck outputs over black boxes, especially in clinical contexts.",
  },
  {
    title: "Regulatory craft, treated as design.",
    body: "510(k), ISO 13485, IEC 62304 aren't paperwork — they're constraints that make better clinical systems.",
  },
  {
    title: "Shipping over credentialing.",
    body: "I taught myself production ML by building things that had to work, not by waiting for a course.",
  },
];

export default function Values() {
  return (
    <section
      id="care"
      className="px-6 py-24 sm:py-28 bg-[var(--surface)] border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            07 — Care
          </p>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-tight text-[var(--text)]">
            What I care about.
          </h2>
        </div>

        <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {principles.map((p, i) => (
            <li key={p.title} className="border-t border-[var(--text)] pt-6">
              <span className="font-mono text-xs tracking-widest text-[var(--muted)]">
                0{i + 1}
              </span>
              <h3 className="font-display mt-4 text-2xl leading-snug text-[var(--text)]">
                {p.title}
              </h3>
              <p className="mt-4 leading-relaxed text-[var(--muted)]">
                {p.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
