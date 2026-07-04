export function PricingTable() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
          Shipcast CLI
        </p>
        <p className="mt-4 text-4xl font-extrabold tracking-tight text-[var(--ink)]">
          Free
        </p>
        <p className="mt-1 text-sm text-[var(--muted)]">forever · MIT licensed</p>
        <p className="mt-5 text-sm leading-relaxed text-[var(--ink2)]">
          The entire build, sign, notarize, package, and cask pipeline is open
          source. Self-host your appcast and you never pay a cent.
        </p>
      </div>

      <div className="relative rounded-2xl border border-[var(--signal)]/40 bg-[var(--card)] p-8 overflow-hidden">
        <div className="pointer-events-none absolute -inset-px bg-[radial-gradient(60%_60%_at_100%_0%,rgba(255,77,46,0.12),transparent)]" />
        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--signal)]">
            Hosted feed
          </p>
          <p className="mt-4 text-4xl font-extrabold tracking-tight text-[var(--ink)]">
            Free<span className="text-lg font-semibold text-[var(--muted)]"> during beta</span>
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">then ~$9/mo per app</p>
          <p className="mt-5 text-sm leading-relaxed text-[var(--ink2)]">
            The update URL and adoption dashboard. You already pay Apple for the
            certificate — this is the part that puts the app in your users&rsquo;
            hands and keeps it current.
          </p>
        </div>
      </div>
    </div>
  );
}
