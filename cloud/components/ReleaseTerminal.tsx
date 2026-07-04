"use client";

import { motion, useReducedMotion } from "framer-motion";

// The signature: a macOS terminal running `shipcast release`, with the
// pipeline stages typing themselves in one after another, ending on a live
// appcast feed. Motion is orchestrated (staggered children) so it reads as a
// single run, not scattered effects.

type Line =
  | { kind: "prompt"; text: string }
  | { kind: "stage"; n: string; label: string; detail: string }
  | { kind: "live"; text: string };

const lines: Line[] = [
  { kind: "prompt", text: "shipcast release" },
  { kind: "stage", n: "01", label: "resolve", detail: "v1.4.0 from git tag" },
  { kind: "stage", n: "02", label: "build", detail: "Nimbus.app · arm64" },
  { kind: "stage", n: "03", label: "sign", detail: "Developer ID · hardened runtime" },
  { kind: "stage", n: "04", label: "notarize", detail: "stapled by Apple" },
  { kind: "stage", n: "05", label: "package", detail: "Nimbus-1.4.0.dmg · zip" },
  { kind: "stage", n: "06", label: "release", detail: "GitHub · cask PR opened" },
  { kind: "stage", n: "07", label: "appcast", detail: "signed + published" },
  { kind: "live", text: "appcast live · updates.shipcast.devmafex.com/you/nimbus" },
];

export function ReleaseTerminal() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.13, delayChildren: 0.2 },
    },
  };
  const line = {
    hidden: { opacity: 0, y: reduce ? 0 : 6 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" as const } },
  };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.98, y: 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative rounded-xl bg-[#0e1014] ring-1 ring-white/10 shadow-2xl shadow-black/60 overflow-hidden"
    >
      {/* ambient signal glow */}
      <div className="pointer-events-none absolute -inset-px rounded-xl bg-[radial-gradient(60%_50%_at_80%_100%,rgba(255,77,46,0.10),transparent)]" />

      <div className="relative flex items-center gap-2 px-4 py-3 border-b border-white/8">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-[var(--faint)]">
          nimbus — shipcast — 80×24
        </span>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="relative p-5 sm:p-6 font-mono text-[13px] leading-relaxed"
      >
        {lines.map((l, i) => {
          if (l.kind === "prompt") {
            return (
              <motion.div key={i} variants={line} className="flex gap-2">
                <span className="text-[var(--green)]">➜</span>
                <span className="text-[var(--faint)]">~/nimbus</span>
                <span className="text-[var(--ink)]">{l.text}</span>
              </motion.div>
            );
          }
          if (l.kind === "stage") {
            return (
              <motion.div
                key={i}
                variants={line}
                className="flex items-baseline gap-3 pl-1"
              >
                <span className="text-[var(--faint)]">{l.n}</span>
                <span className="text-[var(--green)]">✓</span>
                <span className="text-[var(--ink2)] w-20">{l.label}</span>
                <span className="text-[var(--faint)]">{l.detail}</span>
              </motion.div>
            );
          }
          return (
            <motion.div
              key={i}
              variants={line}
              className="flex items-center gap-3 pl-1 mt-3"
            >
              <span className="live-dot h-2.5 w-2.5 rounded-full bg-[var(--signal)]" />
              <span className="text-[var(--ink)]">{l.text}</span>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
