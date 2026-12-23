# Field Notes — Sachin Kumar

An editorial redesign of [Sachin0Amit/PORTFOLIO](https://github.com/Sachin0Amit/PORTFOLIO).
Every fact, section and feature of the original is preserved; the visual language is
new: warm paper, ink, ruled ledgers and engineering plates instead of the neon
space theme.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Prisma + SQLite (`db/custom.db`)
- Framer Motion, Lucide icons, Sonner toasts, Zod

## Pages

| Route | Contents |
| --- | --- |
| `/` | Cover page + page-turn to About |
| `/about` | Biography · Education journey · Goals |
| `/record` | Academic telemetry · Certificate vault · Achievements |
| `/skills` | Stack · Live platform uplinks |
| `/projects` | Project archive |
| `/contact` | Testimonials · Contact form |

## Features

- Live coding uplinks (LeetCode, Codeforces, GitHub) with 10-minute caching and
  manual resync
- Contact letters persisted to SQLite with rate limiting and an admin inbox
- Public testimonials with submission form, polling and soft moderation
- Command palette (Ctrl/Cmd+K), keybinding card (?), Konami-code paper-plane fleet
- Drifting ink-mote canvas, scroll progress, back-to-top stamp
- WebAudio UI sounds — always on, no toggle
- 3D tilt cards, parallax interludes, animated gauges and heatmaps
- Multi-page routing (Home / About / Record / Skills / Projects / Contact) with a
  fixed top navbar and active-page highlight

## Develop

```bash
npm install          # also downloads the binary assets (see below) + prisma generate
npm run dev          # http://localhost:3000
```

## Binary assets (certificates, screenshots, database)

The four certificate scans, the four project screenshots and `db/custom.db`
are binaries, so they are not committed as source. `npm install` fetches them
automatically from public mirrors and verifies each file byte-for-byte with
SHA-256 (`scripts/fetch-assets.mjs`):

| Mirror | Hosts |
| --- | --- |
| `raw.githubusercontent.com/Sachin0Amit/PORTFOLIO` | project screenshots, full-stack certificate |
| `sachin-field-notes-so4z.zai-ai.site` (live preview) | EduPyramids certificates, SQLite snapshot |

Manual control:

```bash
npm run assets:fetch              # download anything missing or corrupted
node scripts/fetch-assets.mjs --force   # re-download everything
ASSET_MIRRORS="https://my-host" npm run assets:fetch   # add a mirror
```

If every mirror is unreachable the site still runs — pages render normally,
certificate images 404, and `npx prisma db push` creates a fresh empty database.

## Build & run (production)

```bash
npm run build      # Next.js production build (standalone output in .next/standalone)
npm start          # or: node .next/standalone/server.js
```

## Environment

```bash
DATABASE_URL="file:../db/custom.db"   # optional — an absolute path is pinned at runtime
# UPLINK_ADMIN_KEY="..."              # optional — protects admin API writes
# GITHUB_TOKEN="..."                  # optional — lifts GitHub API rate limits
```
