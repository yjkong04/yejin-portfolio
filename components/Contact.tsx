import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <footer
      id="contact"
      className="px-6 py-24 sm:py-28 border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          08 — Contact
        </p>
        <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-tight text-[var(--text)]">
          Let&rsquo;s talk.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
          Open to internships and research roles in health-tech and medical AI.
          Email is fastest.
        </p>

        <div className="mt-12">
          <a
            href={`mailto:${profile.email}`}
            className="group flex items-baseline gap-8 border-t border-[var(--text)] py-6 hover:text-[var(--accent)] transition-colors"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors">
              Email
            </span>
            <span className="font-display text-lg sm:text-2xl text-[var(--text)] group-hover:text-[var(--accent)] transition-colors break-all">
              {profile.email} →
            </span>
          </a>

          <div className="border-t border-[var(--border)] pt-10 mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="font-mono text-xs text-[var(--muted)]">
              Elsewhere: tennis, and learning to read ophthalmoscopes.
            </p>
            <div className="flex gap-6 font-mono text-xs text-[var(--muted)]">
              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="uppercase tracking-widest hover:text-[var(--accent)] transition-colors"
                >
                  GitHub
                </a>
              )}
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="uppercase tracking-widest hover:text-[var(--accent)] transition-colors"
                >
                  LinkedIn
                </a>
              )}
              <span>© {new Date().getFullYear()} {profile.name}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
