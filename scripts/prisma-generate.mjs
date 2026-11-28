#!/usr/bin/env node
/**
 * Generate the Prisma client from the committed (Postgres) schema, from scratch.
 *
 * The generated client lives in node_modules/.prisma, and hosting build caches
 * like to restore node_modules. That is how a deployment ends up running the
 * SQLite client against a Postgres DATABASE_URL — every query fails and sign-in
 * says so. Removing the previous output first makes that impossible for the
 * cost of one second per build.
 */
import { rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

rmSync(resolve("node_modules/.prisma"), { recursive: true, force: true });

const result = spawnSync("npx", ["prisma", "generate"], { stdio: "inherit" });
if (result.error) {
  console.error(`Could not run prisma generate: ${result.error.message}`);
  process.exit(1);
}
process.exit(result.status ?? 1);
