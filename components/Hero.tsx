"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="px-6 pt-16 pb-20">
      <div className="mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ y: 8 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]"
        >
          Toronto, ON · Genome Biology × Sociology · UofT &rsquo;27
        </motion.p>

        <motion.h1
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display mt-4 text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight text-[var(--text)]"
        >
          Yejin Kong
        </motion.h1>

        <motion.hr
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-7 border-0 h-px bg-[var(--text)] origin-left"
        />

        <motion.div
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-6 max-w-xl space-y-4"
        >
          <p className="font-display italic text-xl sm:text-2xl leading-snug text-[var(--text)] border-l-2 border-[var(--accent)] pl-4">
            Applied ML and operations at a healthtech company. The modeling
            and the work of shipping it are the same job.
          </p>
          <p className="text-sm leading-relaxed text-[var(--muted)] pl-4">
            Looking for data engineering and AI engineering roles in health-tech
            and medical AI.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2 pl-4">
            <a
              href="#projects"
              className="inline-flex items-center rounded-sm bg-[var(--accent)] px-4 py-2 font-mono text-xs uppercase tracking-widest text-[var(--bg)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              See my work
            </a>
            {/* Resume link will be re-added when an updated PDF is ready. */}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
