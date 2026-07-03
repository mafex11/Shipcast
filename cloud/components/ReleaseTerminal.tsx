// The hero artifact: a macOS terminal running `shipcast release`, cascading
// through the real pipeline stages and ending on a live appcast feed.
// Static markup (staggered CSS reveal only) so it renders as a server component.

type Line =
  | { kind: "prompt"; text: string }
  | { kind: "stage"; n: string; label: string; detail: string }
  | { kind: "note"; text: string }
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
  return (
    <div className="rounded-xl bg-[var(--term-bg)] shadow-2xl shadow-black/25 ring-1 ring-black/10 overflow-hidden">
      {/* window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--term-line)]">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-[var(--term-dim)]">
          nimbus — shipcast — 80×24
        </span>
      </div>

      <div className="p-5 sm:p-6 font-mono text-[13px] leading-relaxed">
        {lines.map((line, i) => {
          const delay = { animationDelay: `${i * 0.12}s` };
          if (line.kind === "prompt") {
            return (
              <div key={i} className="term-line flex gap-2" style={delay}>
                <span className="text-[var(--term-green)]">➜</span>
                <span className="text-[var(--term-dim)]">~/nimbus</span>
                <span className="text-[var(--term-text)]">{line.text}</span>
              </div>
            );
          }
          if (line.kind === "stage") {
            return (
              <div
                key={i}
                className="term-line flex items-baseline gap-3 pl-1"
                style={delay}
              >
                <span className="text-[var(--term-dim)]">{line.n}</span>
                <span className="text-[var(--term-green)]">✓</span>
                <span className="text-[var(--term-text)] w-20">{line.label}</span>
                <span className="text-[var(--term-dim)]">{line.detail}</span>
              </div>
            );
          }
          return (
            <div
              key={i}
              className="term-line flex items-center gap-3 pl-1 mt-3"
              style={delay}
            >
              <span className="live-dot h-2.5 w-2.5 rounded-full bg-[var(--signal)]" />
              <span className="text-[var(--term-text)]">{line.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
