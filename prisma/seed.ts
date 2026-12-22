/**
 * Seed: super admin only.
 * Safe to re-run: an existing account is never changed. Reads .env itself.
 * Run: npm run db:seed
 *
 * No demo pupils, parents, scores, attendance, timetable, classrooms, subjects,
 * staff, routes, fees, news, events or term dates are created. Production data
 * must come from the school only.
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

/**
 * Load DATABASE_URL (and the super-admin credentials) from the project's .env
 * so `npm run db:seed` works on its own. Values already in the environment win.
 */
function loadEnv() {
  const file = resolve(process.cwd(), ".env");
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match || process.env[match[1]] !== undefined) continue;
    process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
}

loadEnv();

const prisma = new PrismaClient();

async function main() {
  const email = process.env.SUPER_ADMIN_EMAIL || "admin@temidiregroupofschool.com.ng";
  const password = process.env.SUPER_ADMIN_PASSWORD;

  // Never fall back to a hard-coded password. Skip quietly so a deploy without
  // the secret does not create an account with a known password.
  if (!password) {
    console.log("Seed skipped: SUPER_ADMIN_PASSWORD is not set. No account was created.");
    return;
  }

  // ——— Super admin ———
  // Never change an existing account. If the production admin already exists,
  // the seed leaves its password, role, name and active state untouched. It only
  // creates the account when no user with this email exists.
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log("Seed: super admin already exists and was left unchanged:", email);
  } else {
    const hash = await bcrypt.hash(password, 12);
    await prisma.user.create({
      data: {
        email,
        passwordHash: hash,
        name: "School Owner",
        role: "SUPER_ADMIN",
      },
    });
    console.log("Seed: super admin created:", email);
  }

  // Confirmed session only. Term dates and other settings stay unset until the
  // school confirms them.
  await prisma.settings.upsert({
    where: { key: "current_session" },
    update: { value: "2026/2027" },
    create: { key: "current_session", value: "2026/2027" },
  });

  console.log("✅ Seed complete. Super admin:", email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
