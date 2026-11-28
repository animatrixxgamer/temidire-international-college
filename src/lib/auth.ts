import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "temidire_session";
/** Default session length — a week on a shared school computer. */
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;
/** "Remember me" session length on a trusted personal device. */
export const REMEMBER_MAX_AGE = 60 * 60 * 24 * 30;

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: string;
  /** Session version from the user row; changing a password bumps it and revokes old tokens. */
  sv?: number;
  /** Cookie lifetime this token was issued with, so a password change can keep it. */
  ma?: number;
};

function secret() {
  const s = process.env.AUTH_SECRET || "temidire-dev-secret-change-me";
  return new TextEncoder().encode(s);
}

export async function createSessionToken(u: SessionUser, maxAge = SESSION_MAX_AGE) {
  return new SignJWT({ name: u.name, email: u.email, role: u.role, sv: u.sv ?? 0, ma: maxAge })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(u.id)
    .setExpirationTime(`${maxAge}s`)
    .sign(secret());
}

/** Verify only the token — works in Edge middleware (no DB access). */
export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, secret());
    if (!payload.sub) return null;
    return {
      id: payload.sub,
      name: (payload.name as string) ?? "",
      email: (payload.email as string) ?? "",
      role: (payload.role as string) ?? "",
      sv: typeof payload.sv === "number" ? payload.sv : undefined,
      ma: typeof payload.ma === "number" ? payload.ma : undefined,
    };
  } catch {
    return null;
  }
}

/** The one place the session cookie is written, so login, password change and logout agree. */
export function sessionCookie(token: string, maxAge = SESSION_MAX_AGE) {
  const parts = [
    `${SESSION_COOKIE}=${token}`,
    "Path=/",
    `Max-Age=${maxAge}`,
    "SameSite=Lax",
    "HttpOnly",
  ];
  if (process.env.NODE_ENV === "production") parts.push("Secure");
  return parts.join("; ");
}

/** Roles allowed to reach the admin area (SUPER_ADMIN is checked separately). */
export const STAFF_ROLES = [
  "SUPER_ADMIN",
  "ADMINISTRATOR",
  "PRINCIPAL",
  "VICE_PRINCIPAL",
  "BURSAR",
  "CLASS_TEACHER",
  "TEACHER",
];

export const isStaff = (role: string) => STAFF_ROLES.includes(role);

/** Roles allowed to edit the public staff directory. */
export const STAFF_DIRECTORY_ROLES = ["SUPER_ADMIN", "ADMINISTRATOR", "PRINCIPAL", "VICE_PRINCIPAL"];

/** Roles allowed to bill pupils and record payments. */
export const FINANCE_ROLES = ["SUPER_ADMIN", "ADMINISTRATOR", "BURSAR"];
