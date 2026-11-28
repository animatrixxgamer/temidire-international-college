import { NextResponse, type NextRequest } from "next/server";
import { verifySessionToken, SESSION_COOKIE } from "@/lib/auth";

/**
 * Edge guard: only a signed-in session reaches /admin, /portal and /account.
 *
 * Deliberately no role routing here. The token carries the role from sign-in,
 * which goes stale the moment an admin changes it, while the pages read the
 * database. Routing on both can bounce someone between /admin and /portal
 * forever, so roles are decided in one place: the page guards.
 */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (!session) return expiredRedirect(req, pathname, Boolean(token));

  return NextResponse.next();
}

/** Remember which page they wanted, and whether an old session just ran out. */
function expiredRedirect(req: NextRequest, pathname: string, hadToken: boolean) {
  const url = new URL("/login", req.url);
  url.searchParams.set("next", pathname);
  if (hadToken) url.searchParams.set("expired", "1");
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*", "/portal/:path*", "/account/:path*"],
};
