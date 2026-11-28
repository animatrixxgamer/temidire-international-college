import { sessionCookie } from "@/lib/auth";

export async function POST() {
  const res = Response.json({ ok: true });
  res.headers.set("Set-Cookie", sessionCookie("", 0));
  return res;
}
