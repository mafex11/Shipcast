import Link from "next/link";
import { GitHubSignIn } from "@/components/GitHubSignIn";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  const dest = callbackUrl && callbackUrl.startsWith("/") ? callbackUrl : "/dashboard";

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <nav className="border-b border-[var(--line)]">
        <div className="mx-auto max-w-[var(--max-content)] px-5 sm:px-8">
          <div className="flex items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--signal)]" />
              <span className="font-mono font-medium tracking-tight">shipcast</span>
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex flex-1 items-center justify-center px-5">
        <div className="w-full max-w-sm">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--signal)]">
            Sign in
          </p>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
            Ship to your feed.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            Shipcast uses your GitHub account to host your app&rsquo;s update feed
            and issue your API token. We only read your public profile — your
            code and certificates stay on your machine.
          </p>

          <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6">
            <GitHubSignIn callbackUrl={dest} />
            <p className="mt-4 text-center text-xs text-[var(--faint)]">
              You&rsquo;ll be redirected to github.com to authorize.
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-[var(--muted)]">
            <Link href="/" className="hover:text-[var(--ink)] transition-colors">
              ← Back to shipcast.devmafex.com
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
