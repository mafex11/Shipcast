import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// Pin the Turbopack root to this directory. A stray lockfile in a parent
// directory (e.g. ~/package-lock.json) otherwise makes Turbopack infer the
// wrong workspace root, so local `next build` type-checks in a different
// context than Vercel and misses errors Vercel catches.
const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
