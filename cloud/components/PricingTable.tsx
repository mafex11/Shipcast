export function PricingTable() {
  return (
    <div className="max-w-xl">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-faint)]">
        Pricing
      </p>
      <h2 className="mt-4 text-3xl font-semibold text-[var(--ink)]">
        The CLI is free forever. The hosting is free during beta.
      </h2>
      <div className="mt-8 space-y-4 text-[15px] text-[var(--ink-soft)]">
        <p>
          <span className="font-semibold text-[var(--ink)]">Shipcast CLI</span> —
          the entire build, sign, notarize, package, and cask pipeline is open
          source under MIT. It always will be. Self-host your appcast and you
          never pay a cent.
        </p>
        <p>
          <span className="font-semibold text-[var(--ink)]">Hosted feed</span> —
          the update URL and adoption dashboard are free while Shipcast is in
          beta. After that, roughly $9/month per app. You already pay Apple for
          the certificate; this is the part that puts the app in your users'
          hands.
        </p>
      </div>
    </div>
  );
}
