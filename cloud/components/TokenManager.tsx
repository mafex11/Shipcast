"use client";

import { useState } from "react";
import { regenerateToken } from "@/app/(auth)/dashboard/actions";

export function TokenManager({ initialToken }: { initialToken: string }) {
  const [token, setToken] = useState(initialToken);
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [regenerating, setRegenerating] = useState(false);

  const masked = `${token.slice(0, 8)}${"•".repeat(24)}`;

  async function copy() {
    await navigator.clipboard.writeText(token);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function regenerate() {
    const ok = window.confirm(
      "Regenerate your API token? The current token stops working immediately — update any CI secrets and shell exports that use it.",
    );
    if (!ok) return;
    setRegenerating(true);
    const res = await regenerateToken();
    setRegenerating(false);
    if (res?.token) {
      setToken(res.token);
      setRevealed(true);
    }
  }

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6">
      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal)]" />
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--signal)]">
          API token
        </span>
      </div>
      <h2 className="mt-3 text-lg font-bold tracking-tight text-[var(--ink)]">
        Your Shipcast token
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
        Used by{" "}
        <code className="font-mono text-[var(--ink2)]">shipcast push</code> and
        the GitHub Action to publish releases to your hosted feed. Set it as{" "}
        <code className="font-mono text-[var(--ink2)]">SHIPCAST_TOKEN</code>.
      </p>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
        <code className="flex-1 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-4 py-3 font-mono text-sm text-[var(--ink)] break-all">
          {revealed ? token : masked}
        </code>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setRevealed((v) => !v)}
            className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--faint)] hover:text-[var(--ink)] transition-colors"
          >
            {revealed ? "hide" : "reveal"}
          </button>
          <button
            onClick={copy}
            className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--faint)] hover:text-[var(--ink)] transition-colors"
          >
            {copied ? "copied ✓" : "copy"}
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-4 py-3">
        <p className="font-mono text-xs text-[var(--faint)]">
          <span className="select-none text-[var(--faint)]">$ </span>
          export SHIPCAST_TOKEN={revealed ? token : "sct_••••••••"}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-5">
        <p className="text-xs text-[var(--muted)]">
          Regenerating invalidates the current token everywhere it&rsquo;s used.
        </p>
        <button
          onClick={regenerate}
          disabled={regenerating}
          className="rounded-lg border border-[var(--line2)] px-4 py-2 text-sm font-semibold text-[var(--ink2)] hover:border-[var(--signal)] hover:text-[var(--signal)] transition-colors disabled:opacity-50"
        >
          {regenerating ? "Regenerating…" : "Regenerate"}
        </button>
      </div>
    </div>
  );
}
