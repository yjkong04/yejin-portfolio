const papers = [
  {
    title: "Exosome-encapsulated miRNAs as Biomarkers in Huntington's Disease",
    venue: "IJHSR · Genius Olympiad",
    year: "2024",
    description:
      "Statistical analysis of cell-viability metrics at 95% CIs across 50+ neuronal samples. Silver Medal at Genius Olympiad; top 10 of 821 international projects. Published in the International Journal of Health Sciences and Research.",
  },
  {
    title: "3D Imaging and RNA-seq Analysis of IFNA2-mediated Lung Cancer Cell Death",
    venue: "IYRC Proceedings · Columbia University",
    year: "2024",
    description:
      "Bioinformatics analysis via cBioPortal with 85% concordance between computational predictions and in vitro results. Finalist at the International Youth Research Congress at Columbia University. Published in IYRC Proceedings.",
  },
];

export default function Research() {
  return (
    <section
      id="research"
      className="px-6 py-24 sm:py-28 bg-[var(--surface)] border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            03 — Research
          </p>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-tight text-[var(--text)]">
            Published work.
          </h2>
        </div>

        <div>
          {papers.map((paper, i) => (
            <div
              key={i}
              className="border-t border-[var(--text)] py-10 grid gap-6 md:grid-cols-[4rem_1fr_14rem] md:gap-10"
            >
              <span className="font-mono text-xs tracking-widest text-[var(--muted)] pt-1">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl leading-tight text-[var(--text)]">
                  {paper.title}
                </h3>
                <p className="font-display italic mt-1 text-lg text-[var(--muted)]">
                  {paper.venue}
                </p>
                <p className="mt-4 leading-relaxed text-[var(--text)] max-w-2xl">
                  {paper.description}
                </p>
              </div>

              <div className="md:pt-1 md:text-right">
                <span className="font-mono text-xs tracking-widest text-[var(--muted)]">
                  {paper.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
