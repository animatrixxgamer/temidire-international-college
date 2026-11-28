import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth-server";
import { createSessionToken, sessionCookie, SESSION_MAX_AGE } from "@/lib/auth";
import { rateLimit, clientKey, tooManyRequests } from "@/lib/rateLimit";
import { audit } from "@/lib/audit";

const schema = z.object({
  currentPassword: z.string().min(1).max(200),
  newPassword: z.string().min(8).max(200),
});

/** Let any signed-in user change their own password with their old one. */
export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return Response.json({ error: "Sign in first" }, { status: 401 });
  if (!rateLimit(clientKey(req, `password:${session.id}`), 6, 60_000)) return tooManyRequests();

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "New password must be at least 8 characters" }, { status: 400 });
  }

  try {
    const user = await prisma.user.findUnique({ where: { id: session.id } });
    if (!user) return Response.json({ error: "Sign in first" }, { status: 401 });
    const currentOk = await bcrypt.compare(parsed.data.currentPassword, user.passwordHash);
    if (!currentOk) return Response.json({ error: "Your current password is wrong" }, { status: 401 });

    if (await bcrypt.compare(parsed.data.newPassword, user.passwordHash)) {
      return Response.json({ error: "Choose a password you have not used here before" }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);
    // Bumping the version is what really signs out other devices: their tokens
    // no longer match the account, so getSession() rejects them on the next request.
    const updated = await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash, sessionVersion: { increment: 1 } },
      select: { sessionVersion: true },
    });
    await audit("user.changeOwnPassword", {
      entity: "User",
      entityId: user.id,
      detail: `${user.email} — signed out all other devices`,
      session,
    });

    // This device gets a token carrying the new version, so it stays signed in,
    // for the same length it asked for at sign-in ("keep me signed in" is not
    // silently shortened to a week by changing a password).
    const maxAge = session.ma ?? SESSION_MAX_AGE;
    const token = await createSessionToken(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        sv: updated.sessionVersion,
      },
      maxAge
    );
    const res = Response.json({ ok: true, otherSessionsSignedOut: true, maxAge });
    res.headers.set("Set-Cookie", sessionCookie(token, maxAge));
    return res;
  } catch (err) {
    console.error("password change failed", err);
    return Response.json(
      { error: "Could not change the password right now. Please try again in a minute." },
      { status: 503 }
    );
  }
}
