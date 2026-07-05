import { profile } from "@/data/profile";

const links = [
  { label: "Email", href: `mailto:${profile.email}`, value: profile.email },
  { label: "GitHub", href: profile.githubUrl, value: "@yjkong04" },
  { label: "LinkedIn", href: profile.linkedinUrl, value: "yejin-kong" },
];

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

        <ul className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="group flex items-center justify-between py-5 hover:text-[var(--accent)] transition-colors"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] group-hover:text-[var(--accent)]">
                  {link.label}
                </span>
                <span className="text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                  {link.value} →
                </span>
              </a>
            </li>
          ))}
        </ul>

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
