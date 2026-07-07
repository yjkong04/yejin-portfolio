import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section
      id="contact"
      className="px-6 py-24 sm:py-32 bg-[var(--surface)] border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
          05 / contact
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text)]">
          Let&apos;s talk.
        </h2>
        <p className="mt-4 max-w-xl text-lg text-[var(--muted)] leading-relaxed">
          Open to summer internships and research collaborations. The fastest
          way to reach me is email.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-flex items-center rounded-md bg-[var(--accent)] px-6 py-3 text-base font-medium text-white hover:bg-[var(--accent-hover)] transition-colors"
        >
          Email me →
        </a>

        <a
          href={`mailto:${profile.email}`}
          className="group mt-6 flex items-baseline gap-4 border-y border-[var(--border)] py-5 hover:text-[var(--accent)] transition-colors"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] group-hover:text-[var(--accent)]">
            Or copy
          </span>
          <span className="text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
            {profile.email}
          </span>
        </a>

        <div className="mt-16 flex flex-col gap-2 font-mono text-xs text-[var(--muted)]">
          <p>Elsewhere: tennis, mostly.</p>
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js.
          </p>
        </div>
      </div>
    </section>
  );
}
