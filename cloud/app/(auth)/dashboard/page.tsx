import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { CreateAppForm } from "@/components/CreateAppForm";

export const dynamic = "force-dynamic";

async function getAppsWithStats(userId: string) {
  const apps = await prisma.app.findMany({
    where: { userId },
    include: {
      releases: {
        orderBy: { publishedAt: "desc" },
        take: 1,
      },
      fetchDailies: {
        where: {
          date: {
            gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          },
        },
      },
    },
  });

  return apps.map((app) => {
    const latestVersion = app.releases[0]?.version || "N/A";
    const totalFetches = app.fetchDailies.reduce((sum, fd) => sum + fd.fetchCount, 0);
    const avgDaily = app.fetchDailies.length > 0 ? Math.round(totalFetches / 7) : 0;

    return {
      id: app.id,
      slug: app.slug,
      name: app.name,
      latestVersion,
      installEstimate: avgDaily,
    };
  });
}

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/api/auth/signin");
  }

  const apps = await getAppsWithStats(session.user.id);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <nav className="border-b border-[var(--line)]">
        <div className="mx-auto max-w-[var(--max-content)] px-5 sm:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--signal)]" />
                <span className="font-mono font-medium tracking-tight">
                  shipcast
                </span>
              </Link>
              <span className="text-sm text-[var(--ink)]">Apps</span>
              <Link
                href="/dashboard/settings"
                className="text-sm text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              >
                Settings
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-[var(--muted)]">
                {session.user.githubLogin}
              </span>
              <form action="/api/auth/signout" method="post">
                <button
                  type="submit"
                  className="text-sm text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-[var(--max-content)] px-5 sm:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight">Your apps</h1>
        </div>

        <div className="mb-10">
          <CreateAppForm />
        </div>

        {apps.length === 0 ? (
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-10 text-center">
            <p className="text-[var(--muted)]">
              No apps yet. Create your first app, then run{" "}
              <code className="font-mono text-[var(--ink2)]">shipcast release</code>{" "}
              to publish to it.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {apps.map((app) => (
              <Link
                key={app.id}
                href={`/dashboard/${app.slug}`}
                className="group rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 hover:border-[var(--line2)] hover:bg-[#181b23] transition-colors"
              >
                <h2 className="text-lg font-bold tracking-tight text-[var(--ink)] mb-3">
                  {app.name}
                </h2>
                <div className="space-y-1 font-mono text-xs text-[var(--muted)]">
                  <p>latest · {app.latestVersion}</p>
                  <p>installs · ~{app.installEstimate}/day</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
