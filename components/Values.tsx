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
    <section id="care" className="px-6 py-24 sm:py-32 border-t border-[var(--border)]">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
              02 / care
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text)]">
              What I care about.
            </h2>
          </div>
          <ol className="space-y-10">
            {principles.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[auto_1fr] gap-5">
                <span className="font-mono text-xs text-[var(--muted)] pt-1.5">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text)]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[var(--muted)] leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
