import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
              01 / about
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text)]">
              Two disciplines,
              <br />
              one question.
            </h2>
          </div>
          <div className="space-y-5 text-lg text-[var(--muted)] leading-relaxed">
            {profile.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--text)]">
                Genome Biology
              </span>
              <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--text)]">
                Sociology
              </span>
              <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--text)]">
                UofT &apos;27
              </span>
              <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--text)]">
                {profile.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
