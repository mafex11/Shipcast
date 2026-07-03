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
