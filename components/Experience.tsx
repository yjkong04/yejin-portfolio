const roles = [
  {
    title: "Operations Lead & Applied ML Scientist",
    org: "a healthtech company",
    period: "Apr 2026 — Present",
    description:
      "Applied ML and operations at a healthtech company. I prototype models when the team needs them and keep the technical work lined up with how the company runs.",
  },
  {
    title: "Extern, Document Intelligence",
    org: "Outamation",
    period: "Oct 2025 — Jan 2026",
    description:
      "Built an end-to-end document intelligence pipeline extracting structured data from mortgage PDFs: OCR, NLP, and a RAG pipeline with LlamaIndex and open-source LLMs. Also built a computer-vision + regex document classification interface using PyMuPDF.",
  },
  {
    title: "President",
    org: "GFI Alternative Protein Project at UofT",
    period: "Sep 2024 (ended)",
    description:
      "Built this from scratch. Raised $10k+ in grants and sponsorships, organized Canada's first alt-protein symposium across three universities, grew member engagement 35%. Evidence that I'll build something that should exist, even when no one asked me to.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="px-6 py-24 sm:py-28 border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              02 — Experience
            </p>
            <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-tight text-[var(--text)]">
              Where I&rsquo;ve worked.
            </h2>
          </div>
        </div>

        <div>
          {roles.map((role, i) => (
            <div
              key={i}
              className="border-t border-[var(--text)] py-10 grid gap-6 md:grid-cols-[4rem_1fr_14rem] md:gap-10"
            >
              <span className="font-mono text-xs tracking-widest text-[var(--muted)] pt-1">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl leading-tight text-[var(--text)]">
                  {role.title}
                </h3>
                <p className="font-display italic mt-1 text-lg text-[var(--muted)]">
                  {role.org}
                </p>
                <p className="mt-4 leading-relaxed text-[var(--text)] max-w-2xl">
                  {role.description}
                </p>
              </div>

              <div className="md:pt-1 md:text-right">
                <span className="font-mono text-xs tracking-widest text-[var(--muted)]">
                  {role.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
