import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireStaff } from "@/lib/guards";
import { SESSION_MAX_AGE, REMEMBER_MAX_AGE } from "@/lib/auth";

export const dynamic = "force-dynamic";

type Status = "ok" | "warn" | "fail";
type Check = { name: string; status: Status; detail: string; fix?: string };

const FIX_SCHEMA = "Run `npx prisma db push` with this database's DATABASE_URL, then reload this page.";

/** One tidy line of an error, so a Prisma message can be shown without the stack. */
function brief(err: unknown) {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.split("\n").filter(Boolean).join(" ").slice(0, 320);
}

async function check(name: string, run: () => Promise<Omit<Check, "name">>): Promise<Check> {
  try {
    return { name, ...(await run()) };
  } catch (err) {
    return {
      name,
      status: "fail",
      detail: brief(err),
      fix: FIX_SCHEMA,
    };
  }
}

export default async function HealthPage() {
  const session = await requireStaff();
  // Diagnosis touches error text and account counts, so only the two admin roles.
  if (!["SUPER_ADMIN", "ADMINISTRATOR"].includes(session.role)) redirect("/admin");

  const started = Date.now();
  const connection = await check("Database connection", async () => {
    await prisma.$queryRawUnsafe("SELECT 1");
    return { status: "ok", detail: `Reachable — answered in ${Date.now() - started} ms.` };
  });

  const checks: Check[] = [
    connection,
    await check("Sign-in table and columns", async () => {
      const row = await prisma.user.findFirst({
        select: {
          id: true,
          email: true,
          passwordHash: true,
          role: true,
          active: true,
          sessionVersion: true,
        },
      });
      return {
        status: "ok",
        detail: row
          ? "User table readable: id, email, passwordHash, role, active, sessionVersion."
          : "User table readable, but it is empty — seed the database.",
      };
    }),
    await check("Owner account", async () => {
      const owners = await prisma.user.count({ where: { role: "SUPER_ADMIN", active: true } });
      return owners > 0
        ? { status: "ok", detail: `${owners} active super admin account${owners === 1 ? "" : "s"}.` }
        : {
            status: "fail",
            detail: "No active super admin, so nobody can reach this area.",
            fix: "Seed the database (`npm run db:seed`) or promote an account in Admin → Users.",
          };
    }),
    await check("Password hashes", async () => {
      const owner = await prisma.user.findFirst({
        where: { role: "SUPER_ADMIN" },
        select: { passwordHash: true, email: true },
      });
      if (!owner) return { status: "warn", detail: "No super admin to test." };
      return owner.passwordHash.startsWith("$2")
        ? { status: "ok", detail: `Owner password stored as a bcrypt hash (${owner.email}).` }
        : {
            status: "fail",
            detail: "The owner's password is not a bcrypt hash, so sign-in cannot succeed.",
            fix: "Reset the password in Admin → Users, or reseed the database.",
          };
    }),
    await check("Fees and payments", async () => {
      await prisma.feeInvoice.findFirst({
        select: { id: true, studentId: true, amount: true, paidAmount: true, status: true },
      });
      await prisma.payment.findFirst({
        select: { id: true, status: true, reference: true, checkoutUrl: true },
      });
      return {
        status: "ok",
        detail: "FeeInvoice and Payment readable, including Payment.checkoutUrl.",
      };
    }),
    await check("Audit log and settings", async () => {
      await prisma.auditLog.findFirst({ select: { id: true, action: true } });
      await prisma.settings.findFirst({ select: { key: true, value: true } });
      return { status: "ok", detail: "AuditLog and Settings readable." };
    }),
    await check("Sign-in secret", async () => {
      const secret = process.env.AUTH_SECRET;
      return secret && secret.length >= 32
        ? { status: "ok", detail: "AUTH_SECRET is set." }
        : {
            status: "warn",
            detail: secret
              ? "AUTH_SECRET is set but short; use at least 32 random characters."
              : "AUTH_SECRET is missing, so the built-in development secret is signing sessions.",
            fix: "Set AUTH_SECRET in the host's environment variables, then redeploy.",
          };
    }),
    await check("Database address", async () => {
      const url = process.env.DATABASE_URL;
      if (!url) {
        return {
          status: "fail",
          detail: "DATABASE_URL is not set, so nothing can be read or written.",
          fix: "Add DATABASE_URL in the host's environment variables, then redeploy.",
        };
      }
      const scheme = url.split(":")[0];
      if (scheme === "file") {
        return process.env.NODE_ENV === "production"
          ? {
              status: "fail",
              detail: "DATABASE_URL is a SQLite file, which a hosted deployment cannot keep.",
              fix: "Point DATABASE_URL at a Postgres database and set provider = \"postgresql\" in prisma/schema.prisma (docs/DEPLOYMENT.md, step 4), then redeploy.",
            }
          : { status: "ok", detail: "SQLite file — fine for local development." };
      }
      return { status: "ok", detail: `Using ${scheme} at ${new URL(url).hostname}.` };
    }),
  ];

  const counts = await Promise.allSettled([
    prisma.user.count(),
    prisma.studentProfile.count(),
    prisma.feeInvoice.count(),
    prisma.payment.count(),
  ]);
  const labels = ["Accounts", "Students", "Invoices", "Payments"];

  const failed = checks.filter((c) => c.status === "fail").length;
  const warned = checks.filter((c) => c.status === "warn").length;
  const tone = failed ? "border-ember-500/40 bg-ember-500/10 text-ember-500" : warned ? "border-gold-500/40 bg-gold-500/10 text-gold-300" : "border-gold-500/30 bg-gold-500/10 text-gold-300";

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-3xl">System health</h1>
        <p className="mt-1 text-ivory-100/60">
          What the app can actually reach right now. If sign-in fails, start here — a missing table or
          column shows up below with the error the database returned.
        </p>
      </header>

      <div className={`rounded-2xl border px-4 py-3 text-sm ${tone}`}>
        {failed
          ? `${failed} check${failed === 1 ? "" : "s"} failed${warned ? `, ${warned} warning${warned === 1 ? "" : "s"}` : ""}. Fix the failures below before relying on sign-in or fees.`
          : warned
            ? `Everything works, with ${warned} warning${warned === 1 ? "" : "s"} worth reading.`
            : "Everything checked here works."}
      </div>

      <ul className="space-y-3">
        {checks.map((c) => (
          <li key={c.name} className="rounded-2xl border border-ivory-100/10 bg-navy-800/60 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <p className="font-semibold">{c.name}</p>
              <span
                className={`rounded-full px-2 py-0.5 text-xs uppercase tracking-wider ${
                  c.status === "fail" ? "bg-ember-500/15 text-ember-500" : "bg-gold-500/15 text-gold-300"
                }`}
              >
                {c.status === "ok" ? "OK" : c.status === "warn" ? "Warning" : "Failed"}
              </span>
            </div>
            <p className="mt-2 break-words text-sm text-ivory-100/70">{c.detail}</p>
            {c.fix && <p className="mt-2 text-sm text-ivory-100/50">{c.fix}</p>}
          </li>
        ))}
      </ul>

      <section className="rounded-2xl border border-ivory-100/10 bg-navy-800/60 p-4">
        <h2 className="font-semibold">Rows in the database</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {labels.map((label, i) => {
            const result = counts[i];
            return (
              <div key={label}>
                <p className="text-xs uppercase tracking-wider text-ivory-100/40">{label}</p>
                <p className="font-serif text-2xl">
                  {result.status === "fulfilled" ? result.value : "—"}
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-ivory-100/40">
          Sessions last {Math.round(SESSION_MAX_AGE / 86400)} days, or{" "}
          {Math.round(REMEMBER_MAX_AGE / 86400)} with &ldquo;keep me signed in&rdquo;.
        </p>
      </section>

      <p className="text-sm text-ivory-100/40">
        <Link href="/admin/health" className="text-gold-500 hover:underline">
          Check again
        </Link>{" "}
        after changing anything on the server.
      </p>
    </div>
  );
}
