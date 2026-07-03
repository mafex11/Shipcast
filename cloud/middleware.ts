import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

// Middleware runs on the Edge runtime, so it uses only the Prisma-free
// authConfig. The `authorized` callback in authConfig gates /dashboard.
export const { auth: middleware } = NextAuth(authConfig);

export default middleware;

export const config = {
  matcher: ["/dashboard/:path*"],
};
