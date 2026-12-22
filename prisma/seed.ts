/**
 * Seed: super admin only.
 * Safe to re-run (upserts by unique key). Reads .env itself.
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

  const hash = await bcrypt.hash(password, 12);

  // ——— Super admin ———
  await prisma.user.upsert({
    where: { email },
    update: { passwordHash: hash, role: "SUPER_ADMIN", active: true },
    create: {
      email,
      passwordHash: hash,
      name: "School Owner",
      role: "SUPER_ADMIN",
    },
  });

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
