import { prisma } from "@/lib/db";
import { BUILD } from "@/lib/build";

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

/**
 * The shape of DATABASE_URL, never its contents: enough to tell a file path
 * from a server URL and a quoted paste from a real one, so both the public
 * status endpoint and the login page can name the fault without leaking a
 * password into a page anyone can open.
 */
export type UrlSummary = {
  scheme: string | null;
  problem?: "unset" | "empty" | "quoted" | "whitespace";
};

export function databaseUrlSummary(): UrlSummary {
  const raw = process.env.DATABASE_URL;
  if (raw === undefined) return { scheme: null, problem: "unset" };
  const value = raw.trim();
  if (!value) return { scheme: null, problem: "empty" };
  const match = value.match(/^([a-z][a-z0-9+.-]{0,20}):/i);
  const scheme = match ? match[1].toLowerCase() : null;
  // A trailing newline or space survives every copy-paste and Prisma rejects
  // the whole URL for it, so it outranks the quote check.
  if (raw !== value) return { scheme, problem: "whitespace" };
  if (/^["'`]/.test(value) || /["'`]$/.test(value)) return { scheme, problem: "quoted" };
  return { scheme };
}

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
    const url = databaseUrlSummary();
    const client = BUILD.prismaClient || "unknown";

    if (url.problem === "unset") {
      return {
        ok: false,
        code: "database-wrong-provider",
        message: `DATABASE_URL is not set on this deployment, so there is no address for its ${client} client to open.`,
        fix: "Set DATABASE_URL in the host's environment variables to the hosted Postgres connection string, then redeploy.",
      };
    }
    if (url.problem === "empty") {
      return {
        ok: false,
        code: "database-wrong-provider",
        message: `DATABASE_URL is set but empty, so there is no address for this build's ${client} client to open.`,
        fix: "Set DATABASE_URL to the hosted database's connection string (Neon: the pooled URL ending in ?sslmode=require), then redeploy.",
      };
    }
    if (url.problem === "quoted") {
      return {
        ok: false,
        code: "database-wrong-provider",
        message: `DATABASE_URL is wrapped in quotes, so Prisma reads the quotes as part of the address and rejects it. This build's client is ${client}.`,
        fix: "Edit DATABASE_URL on the host and remove the surrounding quote marks, then redeploy.",
      };
    }
    if (url.problem === "whitespace") {
      return {
        ok: false,
        code: "database-wrong-provider",
        message: `DATABASE_URL has a leading or trailing space or line break, which Prisma treats as part of the address. This build's client is ${client}.`,
        fix: "Edit DATABASE_URL on the host and delete the whitespace around the connection string, then redeploy.",
      };
    }
    if (url.scheme === "file" && client === "postgresql") {
      return {
        ok: false,
        code: "database-wrong-provider",
        message:
          "DATABASE_URL is still a SQLite file path, but this deployment's Prisma client is the Postgres one, so it cannot open it.",
        fix: "Replace DATABASE_URL on the host with the hosted Postgres connection string — Neon's pooled URL ending in ?sslmode=require (docs/DEPLOYMENT.md, step 4) — then redeploy. Nothing else needs changing: this build's client is already Postgres.",
      };
    }
    if (url.scheme && url.scheme !== client) {
      return {
        ok: false,
        code: "database-wrong-provider",
        message: `DATABASE_URL starts with "${url.scheme}:" but this build's Prisma client is ${client}, so the two cannot work together.`,
        fix: `Point DATABASE_URL at a ${client} database, or rebuild the client for ${url.scheme}. Locally, \`npm run db:local\` writes the SQLite client; the build writes the Postgres one.`,
      };
    }
    return {
      ok: false,
      code: "database-wrong-provider",
      message: `Prisma rejected the format of DATABASE_URL even though it starts with "${url.scheme}:"; this build's client is ${client}.`,
      fix: "Copy the connection string from the database dashboard again (Neon: the pooled URL ending in ?sslmode=require) and replace DATABASE_URL with it in one paste, then redeploy.",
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
      fix: "On a new empty database, run `npx prisma db push` once with its DATABASE_URL, then reload. On a live database, take a backup first. (Admin → System health names the exact table or column.)",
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
