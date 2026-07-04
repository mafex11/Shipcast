import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TokenManager } from "@/components/TokenManager";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/api/auth/signin");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { apiToken: true },
  });

  if (!user) {
    redirect("/api/auth/signin");
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <nav className="border-b border-[var(--line)]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--signal)]" />
                <span className="font-mono font-medium tracking-tight">
                  shipcast
                </span>
              </Link>
              <Link
                href="/dashboard"
                className="text-sm text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              >
                Apps
              </Link>
              <span className="text-sm text-[var(--ink)]">Settings</span>
            </div>
            <form action="/api/auth/signout" method="post">
              <button className="text-sm text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-5 sm:px-8 py-12">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--signal)]">
          Settings
        </p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
          Token &amp; access
        </h1>

        <div className="mt-8">
          <TokenManager initialToken={user.apiToken} />
        </div>

        {/* Quickstart */}
        <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6">
          <h2 className="text-lg font-bold tracking-tight">Publish a release</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Once your token is set, ship to your hosted feed:
          </p>
          <div className="mt-4 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-4 py-3 font-mono text-xs leading-relaxed text-[var(--ink2)]">
            <div>
              <span className="text-[var(--faint)] select-none">$ </span>
              export SHIPCAST_TOKEN=sct_…
            </div>
            <div>
              <span className="text-[var(--faint)] select-none">$ </span>
              shipcast release
            </div>
          </div>
          <p className="mt-4 text-xs text-[var(--muted)]">
            In CI, add the token as a{" "}
            <code className="font-mono text-[var(--ink2)]">SHIPCAST_TOKEN</code>{" "}
            secret and pass it to the Shipcast GitHub Action.
          </p>
        </div>
      </main>
    </div>
  );
}
