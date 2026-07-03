import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { FeatureGrid } from "@/components/FeatureGrid";
import { PricingTable } from "@/components/PricingTable";
import { ReleaseTerminal } from "@/components/ReleaseTerminal";

export default function Home() {
  const brewCommand = "brew install mafex11/tap/shipcast";

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      {/* Nav */}
      <nav className="border-b border-[var(--paper-edge)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="live-dot h-2.5 w-2.5 rounded-full bg-[var(--signal)]" />
              <span className="font-mono font-medium tracking-tight text-[var(--ink)]">
                shipcast
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a
                href="https://github.com/mafex11/Shipcast"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors"
              >
                GitHub
              </a>
              <Link
                href="/api/auth/signin"
                className="text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Hero */}
        <section className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-faint)]">
              Mac app distribution
            </p>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight">
              Push a tag.
              <br />
              Ship a Mac app.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--ink-soft)] max-w-md">
              Shipcast turns a git tag into a signed, notarized,
              auto-updating, brew-installable Mac app — then hosts the update
              feed so every copy stays current. Your certificates never leave
              your machine.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href="/api/auth/signin"
                className="inline-flex items-center rounded-lg bg-[var(--signal)] px-5 py-3 text-sm font-medium text-white hover:brightness-95 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--signal)]"
              >
                Start shipping — free during beta
              </Link>
            </div>

            <div className="mt-5 inline-flex items-center gap-4 rounded-lg border border-[var(--paper-edge)] bg-white px-4 py-2.5">
              <span className="font-mono text-[var(--ink-faint)] select-none">$</span>
              <code className="font-mono text-sm text-[var(--ink)]">
                {brewCommand}
              </code>
              <CopyButton text={brewCommand} />
            </div>
          </div>

          {/* Signature: the release terminal */}
          <ReleaseTerminal />
        </section>

        {/* The problem, stated plainly */}
        <section className="border-t border-[var(--paper-edge)] py-16 lg:py-20">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-faint)]">
                Why it exists
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                Shipping a Mac app is the part nobody tells you about.
              </h2>
            </div>
            <div className="space-y-5 text-[15px] leading-relaxed text-[var(--ink-soft)]">
              <p>
                You can build the app. Then comes code signing, hardened
                runtime, notarization, stapling, Gatekeeper, a Sparkle appcast,
                a Homebrew cask — and the dreaded{" "}
                <span className="font-mono text-[var(--ink)]">
                  &ldquo;app is damaged and can&rsquo;t be opened.&rdquo;
                </span>
              </p>
              <p>
                Microsoft App Center hosted Sparkle feeds for years, then shut
                it down with nothing to replace it. Shipcast is that missing
                piece: the CLI does the signing dance on your machine, and the
                hosted feed keeps every installed copy updating itself.
              </p>
            </div>
          </div>
        </section>

        {/* What it does */}
        <section className="pb-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-faint)]">
            What you get
          </p>
          <div className="mt-4">
            <FeatureGrid />
          </div>
        </section>

        {/* Pricing */}
        <section className="border-t border-[var(--paper-edge)] py-16 lg:py-20">
          <PricingTable />
        </section>

        {/* Closing CTA */}
        <section className="border-t border-[var(--paper-edge)] py-16 lg:py-20">
          <div className="flex flex-col items-start gap-6">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight max-w-lg">
              Your next release could install with brew.
            </h2>
            <div className="inline-flex items-center gap-4 rounded-lg border border-[var(--paper-edge)] bg-white px-4 py-2.5">
              <span className="font-mono text-[var(--ink-faint)] select-none">$</span>
              <code className="font-mono text-sm text-[var(--ink)]">
                {brewCommand}
              </code>
              <CopyButton text={brewCommand} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--paper-edge)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[var(--ink-faint)]">
          <span className="font-mono">shipcast · MIT licensed</span>
          <span>
            Built by{" "}
            <a
              href="https://github.com/mafex11"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors"
            >
              mafex11
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
