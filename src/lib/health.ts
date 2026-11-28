import { prisma } from "@/lib/db";

/**
 * Turn a database error into something a person can act on.
 *
 * Sign-in is the one page nobody can get past when the database is wrong, so
 * the cause has to travel to that page instead of a stack trace in the host's
 * logs. The message and fix here are deliberately fixed strings: they are
 * shown to whoever signs in, so they never quote the connection string.
 */

export type Code =
  | "ok"
  | "database-url-missing"
  | "database-wrong-provider"
  | "database-schema-missing"
  | "database-file-in-production"
  | "database-unreachable"
  | "unknown";

export type Verdict = {
  ok: boolean;
  code: Code;
  /** One sentence naming what is wrong. */
  message: string;
  /** What to do about it. */
  fix?: string;
};

const UNKNOWN: Verdict = {
  ok: false,
  code: "unknown",
  message: "The database could not be read, and the error did not match a known cause.",
  fix: "Open Admin → System health as an admin for the database's own error message.",
};

export function classifyDbError(err: unknown): Verdict {
  const raw = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
  const text = raw.toLowerCase();

  if (text.includes("environment variable not found: database_url") || text.includes("datasource.url") && text.includes("not found")) {
    return {
      ok: false,
      code: "database-url-missing",
      message: "DATABASE_URL is not set on the server, so there is no database to sign in to.",
      fix: "Add DATABASE_URL to the host's environment variables (Vercel: Project → Settings → Environment Variables), then redeploy.",
    };
  }

  // A SQLite-generated client refuses a postgres:// URL and vice versa. This is
  // the one failure that `prisma db push` cannot fix, so name it clearly.
  if (
    text.includes("must start with the protocol") ||
    text.includes("scheme is not supported") ||
    (text.includes("sqlite") && text.includes("postgres"))
  ) {
    return {
      ok: false,
      code: "database-wrong-provider",
      message:
        "The generated Prisma client and DATABASE_URL disagree: the client is the SQLite one and DATABASE_URL is not a SQLite file (or the other way round).",
      fix: "Run `npm run db:local` to regenerate the SQLite client for local development, or `npx prisma generate` (Postgres, what the build uses) before pointing DATABASE_URL at a hosted database. Then redeploy.",
    };
  }

  if (
    text.includes("does not exist in the current database") ||
    text.includes("no such table") ||
    text.includes("no such column") ||
    text.includes("p2021") ||
    text.includes("p2022") ||
    text.includes("table `main") && text.includes("does not exist")
  ) {
    return {
      ok: false,
      code: "database-schema-missing",
      message: "The database is reachable but is missing a table or column this version of the app needs.",
      fix: "Run `npx prisma db push` once with the production DATABASE_URL, then reload. (Admin → System health names the exact table or column.)",
    };
  }

  if (
    text.includes("unable to open the database file") ||
    text.includes("sqlite_cantopen") ||
    text.includes("readonly database") ||
    text.includes("read-only file system") ||
    text.includes("erofs")
  ) {
    return {
      ok: false,
      code: "database-file-in-production",
      message: "DATABASE_URL points at a SQLite file, and this host will not keep or write a file database.",
      fix: "Move to a hosted Postgres database (docs/DEPLOYMENT.md, step 1) and set DATABASE_URL to its connection string.",
    };
  }

  if (
    text.includes("can't reach database server") ||
    text.includes("p1001") ||
    text.includes("p1000") ||
    text.includes("p1002") ||
    text.includes("timed out") ||
    text.includes("econnrefused") ||
    text.includes("enotfound")
  ) {
    return {
      ok: false,
      code: "database-unreachable",
      message: "The database server could not be reached from the app.",
      fix: "Check the database is running and that DATABASE_URL's host and password are current (Neon: copy the pooled connection string again), then redeploy.",
    };
  }

  return UNKNOWN;
}

/**
 * Read the columns sign-in itself depends on. A cheap query that still fails
 * for every cause above, so one probe covers connection, schema and config.
 */
export async function probeDatabase(): Promise<Verdict> {
  try {
    await prisma.user.findFirst({ select: { id: true, email: true, passwordHash: true, sessionVersion: true } });
    return { ok: true, code: "ok", message: "The database answered and the sign-in table is readable." };
  } catch (err) {
    return classifyDbError(err);
  }
}
