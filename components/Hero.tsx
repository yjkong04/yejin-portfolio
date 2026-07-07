"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section id="hero" className="px-6 pt-20 pb-24">
      <div className="mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]"
        >
          Toronto, ON · Genome Biology × Sociology · UofT &rsquo;27
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display mt-6 text-7xl sm:text-8xl md:text-[9rem] leading-[0.95] tracking-tight text-[var(--text)]"
        >
          Yejin Kong
        </motion.h1>

        <motion.hr
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 border-0 h-px bg-[var(--text)] origin-left"
        />

        <div className="mt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="font-display italic text-2xl sm:text-3xl max-w-xl leading-snug text-[var(--text)]"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center gap-3 shrink-0"
          >
            <a
              href="#projects"
              className="inline-flex items-center rounded-sm bg-[var(--accent)] px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-[var(--bg)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              See my work
            </a>
            <a
              href={profile.resumeUrl}
              className="inline-flex items-center rounded-sm border border-[var(--text)] px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-[var(--text)] hover:bg-[var(--text)] hover:text-[var(--bg)] transition-colors"
            >
              Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
