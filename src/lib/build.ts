/**
 * Facts about the build that is actually running.
 *
 * The commit and the Prisma client's provider are stamped in at build time
 * (next.config.ts inlines them), because that is the only moment both are
 * knowable: the provider is whatever schema the generated client was written
 * from, and hosting build caches are exactly where an old one survives. Read at
 * runtime, a cached client would report itself as current.
 */
export const BUILD = {
  /** Full commit hash the deployment was built from. */
  commit: process.env.NEXT_PUBLIC_BUILD_COMMIT ?? "",
  /** The same hash, short enough for a page. */
  commitShort: (process.env.NEXT_PUBLIC_BUILD_COMMIT ?? "").slice(0, 7),
  /** ISO timestamp of the build. */
  builtAt: process.env.NEXT_PUBLIC_BUILD_TIME ?? "",
  /** Datasource provider of the Prisma client inside this build. */
  prismaClient: process.env.NEXT_PUBLIC_PRISMA_PROVIDER ?? "",
};
