"use client";

import { motion, useReducedMotion } from "framer-motion";

// Four things Shipcast does, named by what the developer gets — not internals.
const features = [
  {
    label: "Sign",
    title: "Sign & notarize",
    description:
      "Developer ID signing, hardened runtime, notarization, and stapling — or ad-hoc signing when you don't have an Apple account yet. Your certificates never leave your machine.",
  },
  {
    label: "Update",
    title: "A hosted update feed",
    description:
      "Shipcast hosts your Sparkle appcast at a stable URL. Ship a new tag and every installed copy sees the update — no server to run, no App Center to replace.",
  },
  {
    label: "Install",
    title: "Homebrew, automatically",
    description:
      "Every release generates a Homebrew cask and opens the pull request for you. Users install and update with brew, and the “app is damaged” prompt is handled.",
  },
  {
    label: "Run",
    title: "One command, or your CI",
    description:
      "Run the whole pipeline locally with shipcast release, or drop the GitHub Action into your repo and let a pushed tag do it. Same result either way.",
  },
];

export function FeatureGrid() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
  };
  const card = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="grid gap-4 sm:grid-cols-2"
    >
      {features.map((f) => (
        <motion.div
          key={f.title}
          variants={card}
          whileHover={reduce ? undefined : { y: -4 }}
          transition={{ duration: 0.2 }}
          className="group rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 hover:border-[var(--line2)] hover:bg-[#181b23] transition-colors"
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal)] transition-transform group-hover:scale-125" />
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--signal)]">
              {f.label}
            </span>
          </div>
          <h3 className="mt-3 text-lg font-bold tracking-tight text-[var(--ink)]">
            {f.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            {f.description}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}
