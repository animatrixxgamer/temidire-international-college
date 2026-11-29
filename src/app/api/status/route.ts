import { databaseUrlSummary, probeDatabase } from "@/lib/health";
import { BUILD } from "@/lib/build";

export const dynamic = "force-dynamic";

/**
 * A public, read-only answer to "why can't I sign in?".
 *
 * Admin → System health needs a session, which is exactly what a broken
 * database prevents, so this reports only a fixed cause code, a fixed sentence
 * and a fixed fix — never an error string, host name or connection detail.
 *
 * The build block is deliberately included even when the database is fine: a
 * deployment running the wrong commit is the one cause nothing else can show.
 */
export async function GET() {
  const verdict = await probeDatabase();
  return Response.json(
    {
      ...verdict,
      build: {
        commit: BUILD.commit,
        commitShort: BUILD.commitShort,
        builtAt: BUILD.builtAt,
        prismaClient: BUILD.prismaClient,
      },
      // The scheme and any obvious malformation, never the address itself.
      databaseUrl: databaseUrlSummary(),
    },
    {
      status: verdict.ok ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
