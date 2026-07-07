"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[60vh] items-center px-6 pt-16 pb-24"
    >
      <div className="mx-auto w-full max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-mono text-sm text-[var(--accent)]"
        >
          hi, i&apos;m
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-3 text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[var(--text)]"
        >
          {profile.name}.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 max-w-2xl text-lg sm:text-xl text-[var(--muted)] leading-relaxed"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projects"
            className="inline-flex items-center rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)] transition-colors"
          >
            See my work
          </a>
          <a
            href={profile.resumeUrl}
            className="inline-flex items-center rounded-md border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            Resume
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center rounded-md px-5 py-2.5 text-sm font-medium text-[var(--muted)] hover:text-[var(--text)] transition-colors"
          >
            {profile.email} →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
