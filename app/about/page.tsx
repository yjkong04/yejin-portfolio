import Link from "next/link";
import Resume from "@/components/Resume";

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

const papers = [
  {
    title: "Exosome-encapsulated miRNAs as Biomarkers in Huntington's Disease",
    venue: "International Journal of Health Sciences and Research",
    year: "2024",
    description:
      "Statistical analysis of cell-viability metrics at 95% CIs across 50+ neuronal samples. Published in IJHSR. Silver Medal at an international science competition (top 10 of 821 projects across 70 countries).",
  },
  {
    title: "3D Imaging and RNA-seq Analysis of IFNA2-mediated Lung Cancer Cell Death",
    venue: "IYRC Proceedings · Columbia University",
    year: "2024",
    description:
      "Bioinformatics analysis via cBioPortal with 85% concordance between computational predictions and in vitro results. Finalist at the International Youth Research Congress at Columbia University. Published in IYRC Proceedings.",
  },
];

export default function AboutPage() {
  return (
    <div className="px-6 py-16 mx-auto max-w-6xl">
      <Link
        href="/"
        className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
      >
        ← Home
      </Link>

      {/* Bio */}
      <section className="mt-14">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          About
        </p>
        <h1 className="font-display mt-3 text-4xl sm:text-5xl leading-tight text-[var(--text)]">
          Two disciplines, one question.
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-[180px_1fr] md:gap-16 items-start">
          <div className="w-full aspect-[3/4] border border-[var(--border)] bg-[var(--surface)] flex items-end p-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
              Photo
            </span>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-[var(--text)] max-w-prose">
            <p>
              I build ML systems for medical devices and the regulatory infrastructure
              that gets them cleared. Right now that&rsquo;s at a healthtech company,
              where I prototype ML pipelines on biomedical image and signal data and
              lead pre-submission meetings with Health Canada and the FDA. Those two
              things&mdash;the modeling and the regulatory work&mdash;aren&rsquo;t as
              separate as they look.
            </p>
            <p className="text-[var(--muted)]">
              I was raised by my grandparents, who are both eye surgeons. Growing up
              around the clinic gave me an early and specific understanding of what it
              means for a medical system to work, and what it costs when it
              doesn&rsquo;t. That&rsquo;s the context behind the ophthalmic imaging
              pipeline I&rsquo;m building in my spare time.
            </p>
            <p className="text-[var(--muted)]">
              Studying genome biology and sociology at the same time wasn&rsquo;t an
              accident. The biology teaches you how biological systems work. The
              sociology teaches you who those systems serve and who they leave out.
              In medical AI, that combination matters. I can build the model and ask
              the harder question about what the model is actually for.
            </p>
            <p className="text-[var(--muted)]">
              Outside of paid work I led the GFI Alternative Protein Project at UofT,
              which I built from scratch: grant applications, Canada&rsquo;s first
              alt-protein symposium across three universities, a membership that grew
              35%. I notice things that should exist and build them without waiting
              for someone to assign it.
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] pt-2">
              Genome Biology · Sociology · UofT &rsquo;27 · Toronto, ON
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="mt-20 border-t border-[var(--border)] pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          Experience
        </p>
        <h2 className="font-display mt-3 text-3xl sm:text-4xl leading-tight text-[var(--text)]">
          Where I&rsquo;ve worked.
        </h2>
        <div className="mt-10">
          {roles.map((role, i) => (
            <div
              key={i}
              className="border-t border-[var(--text)] py-8 grid gap-4 md:grid-cols-[4rem_1fr_14rem] md:gap-10"
            >
              <span className="font-mono text-xs tracking-widest text-[var(--accent)] pt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-2xl leading-tight text-[var(--text)]">
                  {role.title}
                </h3>
                <p className="font-display italic mt-1 text-lg text-[var(--muted)]">
                  {role.org}
                </p>
                <p className="mt-3 leading-relaxed text-[var(--text)] max-w-2xl">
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
      </section>

      {/* Research */}
      <section className="mt-20 border-t border-[var(--border)] pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          Research
        </p>
        <h2 className="font-display mt-3 text-3xl sm:text-4xl leading-tight text-[var(--text)]">
          Published work.
        </h2>
        <div className="mt-10">
          {papers.map((paper, i) => (
            <div
              key={i}
              className="border-t border-[var(--text)] py-8 grid gap-4 md:grid-cols-[4rem_1fr_14rem] md:gap-10"
            >
              <span className="font-mono text-xs tracking-widest text-[var(--accent)] pt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-2xl leading-tight text-[var(--text)]">
                  {paper.title}
                </h3>
                <p className="font-display italic mt-1 text-lg text-[var(--muted)]">
                  {paper.venue}
                </p>
                <p className="mt-3 leading-relaxed text-[var(--text)] max-w-2xl">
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
      </section>

      {/* Skills */}
      <div className="-mx-6">
        <Resume />
      </div>
    </div>
  );
}
