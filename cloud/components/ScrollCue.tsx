"use client";

import { motion, useReducedMotion } from "framer-motion";

// A quiet "keep scrolling" hint at the bottom of the hero: a mouse outline
// with a dot that drifts down, plus a gentle bob on the whole cue.
export function ScrollCue() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.6 }}
      className="flex flex-col items-center gap-3 text-[var(--faint)]"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
        Scroll
      </span>
      <motion.span
        animate={reduce ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="flex h-8 w-5 items-start justify-center rounded-full border border-[var(--line2)] p-1"
      >
        <motion.span
          animate={reduce ? undefined : { y: [0, 8, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-1.5 w-1 rounded-full bg-[var(--signal)]"
        />
      </motion.span>
    </motion.div>
  );
}
