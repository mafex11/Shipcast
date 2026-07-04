import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { FeatureGrid } from "@/components/FeatureGrid";
import { PricingTable } from "@/components/PricingTable";
import { ReleaseTerminal } from "@/components/ReleaseTerminal";
import { Reveal } from "@/components/Reveal";
import { ScrollCue } from "@/components/ScrollCue";

export default function Home() {
  const brewCommand = "brew install mafex11/tap/shipcast";

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {/* Nav */}
      <nav className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--bg)]/80 backdrop-blur">
        <div className="mx-auto max-w-[var(--max-content)] px-5 sm:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--signal)]" />
              <span className="font-mono font-medium tracking-tight">shipcast</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a
                href="https://github.com/mafex11/Shipcast"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              >
                GitHub
              </a>
              <Link
                href="/api/auth/signin"
                className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero — full screen, spacious, centered. First paint is just the
          headline + one line + CTA. Everything else is a scroll away. */}
      <section className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-5 text-center">
        {/* ambient glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,77,46,0.12),transparent_65%)] blur-3xl" />

        <Reveal className="relative flex flex-col items-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--signal)]">
            Mac app distribution
          </p>
          <h1 className="mt-7 text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-[1.0] tracking-tight">
            Push a tag.
            <br />
            Ship a <span className="text-[var(--signal)]">Mac app</span>.
          </h1>
          <p className="mt-8 max-w-xl text-lg sm:text-xl leading-relaxed text-[var(--ink2)]">
            A git tag in. A signed, notarized, auto-updating, brew-installable
            Mac app out.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/api/auth/signin"
              className="inline-flex items-center rounded-lg bg-[var(--signal)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--signal-bright)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--signal)]"
            >
              Start shipping — free during beta
            </Link>
            <div className="inline-flex items-center gap-4 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-4 py-2.5">
              <span className="font-mono text-[var(--faint)] select-none">$</span>
              <code className="font-mono text-sm text-[var(--ink)]">{brewCommand}</code>
              <CopyButton text={brewCommand} />
            </div>
          </div>
        </Reveal>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <ScrollCue />
        </div>
      </section>

      <main className="mx-auto max-w-[var(--max-content)] px-5 sm:px-8">
        {/* The release, running — its own slide */}
        <section className="min-h-screen flex flex-col justify-center py-20">
          <Reveal className="mb-10 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--signal)]">
              One command
            </p>
            <h2 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight">
              This is the whole release.
            </h2>
          </Reveal>
          <div className="mx-auto w-full max-w-3xl">
            <ReleaseTerminal />
          </div>
        </section>

        {/* Why it exists */}
        <section className="border-t border-[var(--line)] py-16 lg:py-24">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--signal)]">
                Why it exists
              </p>
              <h2 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight">
                Shipping a Mac app is the part nobody tells you about.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="space-y-5 text-[15px] leading-relaxed text-[var(--ink2)]">
              <p>
                You can build the app. Then comes code signing, hardened runtime,
                notarization, stapling, Gatekeeper, a Sparkle appcast, a Homebrew
                cask — and the dreaded{" "}
                <span className="font-mono text-[var(--signal)]">
                  &ldquo;app is damaged and can&rsquo;t be opened.&rdquo;
                </span>
              </p>
              <p>
                Microsoft App Center hosted Sparkle feeds for years, then shut it
                down with nothing to replace it. Shipcast is that missing piece:
                the CLI does the signing dance on your machine, and the hosted feed
                keeps every installed copy updating itself.
              </p>
            </Reveal>
          </div>
        </section>

        {/* What you get */}
        <section className="pb-4">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--signal)]">
              What you get
            </p>
            <h2 className="mt-4 mb-10 text-3xl md:text-4xl font-extrabold tracking-tight max-w-xl">
              Everything between “it builds” and “it&rsquo;s installed.”
            </h2>
          </Reveal>
          <FeatureGrid />
        </section>

        {/* Pricing */}
        <section className="border-t border-[var(--line)] mt-16 py-16 lg:py-24">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--signal)]">
              Pricing
            </p>
            <h2 className="mt-4 mb-10 text-3xl md:text-4xl font-extrabold tracking-tight max-w-xl">
              The CLI is free forever. The hosting is free during beta.
            </h2>
          </Reveal>
          <PricingTable />
        </section>

        {/* Closing CTA */}
        <section className="border-t border-[var(--line)] py-20 lg:py-28">
          <Reveal className="flex flex-col items-start gap-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-lg leading-[1.05]">
              Your next release could install with{" "}
              <span className="text-[var(--signal)]">brew</span>.
            </h2>
            <div className="inline-flex items-center gap-4 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-4 py-2.5">
              <span className="font-mono text-[var(--faint)] select-none">$</span>
              <code className="font-mono text-sm text-[var(--ink)]">{brewCommand}</code>
              <CopyButton text={brewCommand} />
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto max-w-[var(--max-content)] px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[var(--faint)]">
          <span className="font-mono">shipcast · MIT licensed</span>
          <span>
            Built by{" "}
            <a
              href="https://github.com/mafex11"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
            >
              mafex11
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
