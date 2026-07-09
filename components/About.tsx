export default function About() {
  return (
    <section id="about" className="px-6 py-24 sm:py-28 border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              05 — About
            </p>
            <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-tight text-[var(--text)]">
              Two disciplines, one&nbsp;question.
            </h2>
            {/* Replace src with actual photo path when available */}
            <div className="mt-8 w-full aspect-[3/4] max-w-[180px] border border-[var(--border)] bg-[var(--surface)] flex items-end p-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
                Photo
              </span>
            </div>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-[var(--text)] max-w-prose">
            <p>
              I was raised by my grandparents, who are both eye surgeons. Growing up
              around the clinic gave me an early and specific understanding of what it
              means for a medical system to work, and what it costs when it doesn&rsquo;t.
              That&rsquo;s a long way of explaining why I&rsquo;m building an ophthalmic
              imaging data pipeline in my spare time.
            </p>
            <p className="text-[var(--muted)]">
              Studying genome biology and sociology at the same time wasn&rsquo;t an
              accident. The biology teaches you how biological systems work. The sociology
              teaches you who those systems serve and who they leave out. In medical AI,
              that combination is useful. I can build the model and ask the harder question
              about what the model is actually for.
            </p>
            <p className="text-[var(--muted)]">
              Outside of paid work I led the GFI Alternative Protein Project at UofT,
              which I built from scratch: grant applications, Canada&rsquo;s first
              alt-protein symposium across three universities, a membership that grew 35%.
              It&rsquo;s evidence of a pattern I&rsquo;ve noticed in myself. I identify
              something that should exist and then build it, without waiting for someone
              to assign it.
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] pt-4">
              Genome Biology · Sociology · UofT &rsquo;27 · Toronto, ON
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
