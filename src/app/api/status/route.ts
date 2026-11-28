import { probeDatabase } from "@/lib/health";

export const dynamic = "force-dynamic";

/**
 * A public, read-only answer to "why can't I sign in?".
 *
 * Admin → System health needs a session, which is exactly what a broken
 * database prevents, so this reports only a fixed cause code, a fixed sentence
 * and a fixed fix — never an error string, host name or connection detail.
 */
export async function GET() {
  const verdict = await probeDatabase();
  return Response.json(verdict, {
    status: verdict.ok ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
