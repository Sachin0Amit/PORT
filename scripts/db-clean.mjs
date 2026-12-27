#!/usr/bin/env node
/**
 * Field Notes — demo-data cleanup.
 *
 * The SQLite snapshot served by the asset mirrors was seeded with a few
 * pre-written rows (two demo testimonials and a hidden probe entry) used
 * to check the layout while the section was being built. This step
 * removes them right after the snapshot is fetched, so the deployed
 * "Letters received" section only ever shows real notes from visitors.
 *
 * Runs as part of `postinstall`, after `prisma generate`. Safe to re-run
 * and safe when the database is missing (a skipped asset fetch must not
 * break `npm install`) — it always exits 0.
 */
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DB_PATH = join(ROOT, "db", "custom.db");

/** Rows that came with the mirrored snapshot — demo content, not real letters. */
const PREWRITTEN_TESTIMONIAL_IDS = [
  "cmti6qrbx0000nly19huwsfhv", // "Test Visitor" — Classmate, College Friend
  "cmti6ui5c0002nly1f5gnyfw4", // "Ananya Singh" — Project Teammate
  "cmtvszb940000dcd9uxdcpq9m", // "Probe" — hidden test entry
];

if (!existsSync(DB_PATH)) {
  console.log("db-clean: no database present — nothing to do.");
  process.exit(0);
}

// Resolve DATABASE_URL exactly like src/lib/db.ts: pin the absolute path
// so the CLI's relative `file:` URLs can never point somewhere else.
process.env.DATABASE_URL = `file:${DB_PATH}`;

const require = createRequire(import.meta.url);
const { PrismaClient } = require("@prisma/client");

const db = new PrismaClient();
try {
  const removed = await db.testimonial.deleteMany({
    where: { id: { in: PREWRITTEN_TESTIMONIAL_IDS } },
  });
  console.log(
    `db-clean: removed ${removed.count} pre-written testimonial row(s).`
  );
} catch (err) {
  // Never fail the install: the worst case is the demo rows survive
  // until the next successful build.
  console.warn("db-clean: skipped —", err?.message ?? err);
} finally {
  await db.$disconnect();
}
