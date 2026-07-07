import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="px-6 py-24 sm:py-28 border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              01 — About
            </p>
            <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-tight text-[var(--text)]">
              Two disciplines, one&nbsp;question.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-[var(--text)] max-w-prose">
            {profile.bio.map((paragraph, i) => (
              <p key={i} className={i === 0 ? "" : "text-[var(--muted)]"}>
                {paragraph}
              </p>
            ))}
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] pt-4">
              Genome Biology · Sociology · UofT &rsquo;27 · {profile.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
