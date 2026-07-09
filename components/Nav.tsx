"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled
          ? "backdrop-blur-md bg-[var(--bg)]/85 border-b border-[var(--border)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 py-4 flex items-baseline justify-between">
        <Link
          href="/"
          className="font-display text-xl italic tracking-tight text-[var(--text)] hover:text-[var(--accent)] transition-colors"
        >
          Yejin Kong
        </Link>
        <ul className="flex items-baseline gap-6 font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="hover:text-[var(--accent)] transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
