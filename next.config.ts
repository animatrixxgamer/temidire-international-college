import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

/**
 * The commit this build comes from. Hosts pass it in the environment; fall back
 * to git so a local build reports something too.
 */
function buildCommit() {
  const fromHost =
    process.env.VERCEL_GIT_COMMIT_SHA ??
    process.env.GIT_COMMIT ??
    process.env.SOURCE_VERSION ??
    process.env.CF_PAGES_COMMIT_SHA;
  if (fromHost) return fromHost.trim();
  try {
    return execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  } catch {
    return "unknown";
  }
}

/**
 * The provider the generated Prisma client was actually written for.
 *
 * Read from the generated client's own copy of the schema — not from
 * prisma/schema.prisma — so a build that reused a cached client reports the old
 * provider and the mismatch is visible instead of silent.
 */
function prismaClientProvider() {
  const sources = ["node_modules/.prisma/client/schema.prisma", "prisma/schema.prisma"];
  for (const source of sources) {
    try {
      const match = readFileSync(source, "utf8").match(/datasource\s+db\s*\{[^}]*?provider\s*=\s*"([^"]+)"/s);
      if (match) return match[1];
    } catch {
      // Missing file just means trying the next source.
    }
  }
  return "unknown";
}

const nextConfig: NextConfig = {
  // Inlined wherever they are read, so pages and routes can show them without a
  // runtime lookup that a cached server bundle would get wrong.
  env: {
    NEXT_PUBLIC_BUILD_COMMIT: buildCommit(),
    NEXT_PUBLIC_BUILD_TIME: new Date().toISOString(),
    NEXT_PUBLIC_PRISMA_PROVIDER: prismaClientProvider(),
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  async headers() {
    return [
      {
        // Photos never change in place — let browsers keep them for a year.
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
