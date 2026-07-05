import type { NextAuthConfig } from "next-auth";
import GitHub from "next-auth/providers/github";

// Edge-safe auth config: providers + the `authorized` callback used by
// middleware. Contains NO Prisma/Node-only imports so it can run on the
// Edge runtime. The Prisma-backed signIn/session callbacks live in lib/auth.ts.
export const authConfig = {
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  // Use our own branded sign-in page instead of NextAuth's generic, unbranded
  // OAuth interstitial — a stock "sign in with X" form on a new domain is
  // exactly what Google Safe Browsing flags as a phishing page.
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
      if (isOnDashboard) {
        return isLoggedIn; // false → NextAuth redirects to sign-in
      }
      return true;
    },
  },
} satisfies NextAuthConfig;
