"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section id="hero" className="px-6 pt-20 pb-24">
      <div className="mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]"
        >
          Toronto, ON · Genome Biology × Sociology · UofT &rsquo;27
        </motion.p>

        <motion.h1
          initial={{ y: 20 }}
          animate={{ y: 0 }}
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
          <motion.div
            initial={{ y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="max-w-xl space-y-3"
          >
            <p className="font-display italic text-xl sm:text-2xl leading-snug text-[var(--text)]">
              Fourth-year at UofT, studying genome biology and sociology.
            </p>
            <p className="text-base leading-relaxed text-[var(--muted)]">
              I do applied ML and operations at a healthtech company, where I split my time between
              prototyping ML pipelines and building the regulatory infrastructure we need
              to reach FDA clearance. Looking for data engineering and AI engineering roles
              at later-stage health-tech companies.
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            animate={{ y: 0 }}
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
