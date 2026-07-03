// Four things Shipcast does, named by what the developer gets — not internals.
export function FeatureGrid() {
  const features = [
    {
      title: "Sign & notarize",
      description:
        "Developer ID signing, hardened runtime, notarization, and stapling — or ad-hoc signing when you don't have an Apple account yet. Your certificates never leave your machine.",
    },
    {
      title: "A hosted update feed",
      description:
        "Shipcast hosts your Sparkle appcast at a stable URL. Ship a new tag and every installed copy of your app sees the update — no server to run, no App Center to replace.",
    },
    {
      title: "Homebrew, automatically",
      description:
        "Every release generates a Homebrew cask and opens the pull request for you. Your users install and update with brew, and the \"app is damaged\" gatekeeper prompt is handled.",
    },
    {
      title: "One command, or your CI",
      description:
        "Run the whole pipeline locally with shipcast release, or drop the GitHub Action into your repo and let a pushed tag do it. Same result either way.",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      {features.map((feature, idx) => (
        <div
          key={idx}
          className="border-t border-[var(--paper-edge)] py-8 md:py-10 md:px-8 md:[&:nth-child(odd)]:pl-0 md:[&:nth-child(even)]:border-l"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[var(--ink-faint)]">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <h3 className="text-xl font-semibold text-[var(--ink)]">
              {feature.title}
            </h3>
          </div>
          <p className="mt-3 pl-8 text-[15px] leading-relaxed text-[var(--ink-soft)]">
            {feature.description}
          </p>
        </div>
      ))}
    </div>
  );
}
