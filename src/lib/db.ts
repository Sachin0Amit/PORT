import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

/**
 * SQLite lives at <project>/db/custom.db.
 *
 * Prisma resolves relative `file:` URLs against its own base directory, which
 * differs between the CLI and the generated client — so a relative value can
 * silently point outside the project. Pin the absolute path at runtime, but
 * keep an explicit DATABASE_URL that actually resolves to a readable file
 * (e.g. one set by the production environment).
 */
const LOCAL_DB = path.join(process.cwd(), "db", "custom.db");

function envPointsToFile(url: string | undefined): boolean {
  if (!url) return false;
  const raw = url.replace(/^file:/, "").replace(/^\+/, "");
  return path.isAbsolute(raw) && fs.existsSync(raw);
}

if (!envPointsToFile(process.env.DATABASE_URL)) {
  process.env.DATABASE_URL = `file:${LOCAL_DB}`;
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
