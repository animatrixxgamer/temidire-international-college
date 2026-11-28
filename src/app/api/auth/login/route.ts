import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import {
  createSessionToken,
  sessionCookie,
  SESSION_MAX_AGE,
  REMEMBER_MAX_AGE,
  isStaff,
} from "@/lib/auth";
import { rateLimit, clientKey, tooManyRequests } from "@/lib/rateLimit";
import { audit } from "@/lib/audit";
import { classifyDbError } from "@/lib/health";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1).max(200),
  remember: z.boolean().optional().default(false),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return Response.json({ error: "Enter your email and password" }, { status: 400 });
  const email = parsed.data.email.trim().toLowerCase();
  const { password, remember } = parsed.data;

  // Two buckets: one account cannot be guessed at quickly, and a whole school
  // behind one connection cannot lock everybody out by mistyping.
  if (
    !rateLimit(`${clientKey(req, "login-account")}:${email}`, 8, 60_000) ||
    !rateLimit(clientKey(req, "login-ip"), 40, 60_000)
  ) {
    return tooManyRequests();
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    // Constant-ish response: don't reveal which part failed
    if (!user || !user.active) {
      return Response.json({ error: "Wrong email or password" }, { status: 401 });
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      await audit("login.failed", { detail: email });
      return Response.json({ error: "Wrong email or password" }, { status: 401 });
    }

    const maxAge = remember ? REMEMBER_MAX_AGE : SESSION_MAX_AGE;
    const token = await createSessionToken(
      { id: user.id, email: user.email, name: user.name, role: user.role, sv: user.sessionVersion },
      maxAge
    );
    const res = Response.json({
      ok: true,
      role: user.role,
      name: user.name,
      redirect: isStaff(user.role) ? "/admin" : "/portal",
    });
    res.headers.set("Set-Cookie", sessionCookie(token, maxAge));
    await audit("login.success", {
      detail: `${user.email} (${user.role})`,
      session: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
    return res;
  } catch (err) {
    // Never let the host answer this route with an HTML error page: the form
    // reads JSON, and a parse error hides the real cause from staff. The cause
    // itself goes back in fixed words — sign-in is the one page nobody can get
    // past in order to read Admin → System health.
    console.error("login failed", err);
    const verdict = classifyDbError(err);
    return Response.json(
      { error: verdict.message, fix: verdict.fix, code: verdict.code },
      { status: 503 }
    );
  }
}
