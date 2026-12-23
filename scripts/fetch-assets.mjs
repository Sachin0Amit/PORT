#!/usr/bin/env node
/**
 * Field Notes — binary asset bootstrap.
 *
 * The certificate scans, project screenshots and the SQLite database are
 * binary files, so they are not committed to this repository as source.
 * Instead they are downloaded on first install from public mirrors and
 * verified byte-for-byte with SHA-256.
 *
 *   node scripts/fetch-assets.mjs           download whatever is missing/invalid
 *   node scripts/fetch-assets.mjs --force   re-download everything
 *
 * Extra or private mirrors can be supplied with
 *   ASSET_MIRRORS="https://host1,https://host2" node scripts/fetch-assets.mjs
 * (a mirror must serve the files under the same `/public/...` and `/db/...` paths).
 *
 * Runs automatically after `npm install` — see "postinstall" in package.json.
 * Requires Node 18+ (global fetch).
 */
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const FORCE = process.argv.includes("--force");

const GH_MIRROR =
  "https://raw.githubusercontent.com/Sachin0Amit/PORTFOLIO/main";
const PREVIEW_MIRROR = "https://sachin-field-notes-so4z.zai-ai.site";
const EXTRA_MIRRORS = (process.env.ASSET_MIRRORS ?? "")
  .split(",")
  .map((s) => s.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const FILES = [
  {
    path: "public/assets/cert-techbairn-fullstack.jpg",
    size: 687537,
    sha256:
      "65226d007291c66a05a45cc628914f4def6b387049e1d81ac050a691176bd4b2",
  },
  {
    path: "public/assets/cert-java-edupyramids.jpg",
    size: 131728,
    sha256:
      "456a9ee4c7c97719323097201718016b7c81719c17e3bf81bff5a7f59ce1e00a",
  },
  {
    path: "public/assets/cert-html-edupyramids.jpg",
    size: 132025,
    sha256:
      "3061d8d9f749961a71baac89c680e4d490ec94186e4016f125fb6a89d85af03c",
  },
  {
    path: "public/assets/cert-css-edupyramids.jpg",
    size: 132095,
    sha256:
      "113c37bb7abb603ee2edca2ebc8361b7259a773e84517c1a7f6f17ea7949c2ad",
  },
  {
    path: "public/assets/proj-atlas.png",
    size: 163178,
    sha256:
      "517e81583cb786edc5dbb46ce139d1ee648a15467c846c78d9c98281f1d47b1b",
  },
  {
    path: "public/assets/proj-chat.png",
    size: 100921,
    sha256:
      "148d4536a194a93dcc76b3234587e30fd2a103951144f083b9eaca3c00ff8c04",
  },
  {
    path: "public/assets/proj-cipher.png",
    size: 190666,
    sha256:
      "5daf5de09c785c357544708c4d4240f49e9ef28c86ee7a8f287f2b613c3296fd",
  },
  {
    path: "public/assets/proj-weather.png",
    size: 204021,
    sha256:
      "913142a9e5c5df2d6a71b5b25647308ac02f5947e3170cfbd1aa9f3082a86802",
  },
  {
    path: "db/custom.db",
    size: 69632,
    sha256:
      "158f4efb8bece83cd77f4a4d93eb9d606f84cec69860af978d226c52816d4fc0",
  },
];

/** Full URL list for a file: explicit mirrors first, then any extras. */
function urlsFor(file) {
  // Deployed sites serve the contents of `public/` at the web root.
  const webPath = file.path.replace(/^public\//, "");
  const list = [`${GH_MIRROR}/${file.path}`, `${PREVIEW_MIRROR}/${webPath}`];
  for (const m of EXTRA_MIRRORS) list.push(`${m}/${webPath}`);
  // The SQLite snapshot is served from the preview site under /bootstrap/.
  list.push(`${PREVIEW_MIRROR}/bootstrap/db-custom.db`);
  return [...new Set(list)];
}

const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

async function isValid(file) {
  try {
    const buf = await readFile(join(ROOT, file.path));
    return buf.length === file.size && sha256(buf) === file.sha256;
  } catch {
    return false;
  }
}

console.log("Field Notes — asset bootstrap");

let missing = 0;
for (const file of FILES) {
  const dest = join(ROOT, file.path);

  if (!FORCE && (await isValid(file))) {
    console.log(`  ok      ${file.path}`);
    continue;
  }

  let done = false;
  for (const url of urlsFor(file)) {
    try {
      const res = await fetch(url, { redirect: "follow" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length !== file.size || sha256(buf) !== file.sha256) {
        throw new Error("checksum mismatch");
      }
      await mkdir(dirname(dest), { recursive: true });
      await writeFile(dest, buf);
      console.log(`  fetched ${file.path}  (${buf.length} bytes)`);
      done = true;
      break;
    } catch {
      // try the next mirror quietly
    }
  }

  if (!done) {
    missing++;
    console.warn(`  MISSING ${file.path} — no mirror could provide it`);
  }
}

if (missing === 0) {
  console.log("All assets present and verified.");
} else {
  console.warn(
    `\n${missing} file(s) could not be fetched (offline or mirrors down).` +
      `\nThe site still runs without them: pages render, but certificate images` +
      `\nwill 404 and the database needs creating with  npx prisma db push .` +
      `\nRe-run any time with:  npm run assets:fetch`,
  );
  // Exit 0 on purpose: a missing image must not break `npm install`.
}
