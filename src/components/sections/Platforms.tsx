"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Code2,
  ExternalLink,
  Github,
  RefreshCw,
  Satellite,
  Swords,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { fmt, relTime } from "@/lib/utils";
import type {
  CodeforcesHistoryPoint,
  CodeforcesStats,
  DayCount,
  GitHubStats,
  LeetCodeStats,
  PlatformResponse,
} from "@/lib/platform-types";

const PLATFORM_UI = {
  leetcode: { name: "LeetCode", icon: Code2, channel: "CH·01" },
  codeforces: { name: "Codeforces", icon: Swords, channel: "CH·02" },
  github: { name: "GitHub", icon: Github, channel: "CH·03" },
} as const;

const ORDER = ["leetcode", "codeforces", "github"] as const;

const LC_TOTAL_APPROX = 3600;
const RING_R = 34;
const RING_C = 2 * Math.PI * RING_R;

/* ── Codeforces tier ─────────────────────────────────────── */
function cfTier(rank: string | null): { label: string; cls: string } {
  const r = (rank ?? "").toLowerCase();
  if (r.includes("legendary")) return { label: "Legendary GM", cls: "text-clay" };
  if (r.includes("grandmaster")) return { label: "Grandmaster", cls: "text-clay" };
  if (r.includes("master")) return { label: "Master", cls: "text-ochre" };
  if (r.includes("expert")) return { label: "Expert", cls: "text-forest" };
  if (r.includes("specialist")) return { label: "Specialist", cls: "text-forest" };
  if (r.includes("pupil")) return { label: "Pupil", cls: "text-ink-2" };
  return { label: "Newcomer", cls: "text-ink-3" };
}

/* ── heatmap ─────────────────────────────────────────────── */
const HEAT_WEEKS = 52;
const HEAT_CELL = 9;
const HEAT_GAP = 2;
const HEAT_STEP = HEAT_CELL + HEAT_GAP;

const HEAT_LEVELS = [
  "bg-ink/[0.06]",
  "bg-forest/25",
  "bg-forest/45",
  "bg-forest/70",
  "bg-forest",
] as const;

interface HeatWeek {
  cells: { date: string; count: number; future: boolean }[];
  monthLabel: string | null;
}

function dateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

function buildHeatWeeks(days: DayCount[]): HeatWeek[] {
  const map = new Map(days.map((d) => [d.date, d.count]));
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const lastSunday = new Date(today);
  lastSunday.setDate(today.getDate() - today.getDay());

  const weeks: HeatWeek[] = [];
  let prevMonth = -1;
  for (let w = HEAT_WEEKS - 1; w >= 0; w--) {
    const weekStart = new Date(lastSunday);
    weekStart.setDate(lastSunday.getDate() - w * 7);
    const cells: HeatWeek["cells"] = [];
    for (let dow = 0; dow < 7; dow++) {
      const dt = new Date(weekStart);
      dt.setDate(weekStart.getDate() + dow);
      const future = dt > today;
      cells.push({
        date: future ? "" : dateKey(dt),
        count: future ? 0 : (map.get(dateKey(dt)) ?? 0),
        future,
      });
    }
    const m = weekStart.getMonth();
    const monthLabel =
      m !== prevMonth
        ? weekStart.toLocaleDateString("en", { month: "short" })
        : null;
    if (m !== prevMonth) prevMonth = m;
    weeks.push({ cells, monthLabel });
  }
  return weeks;
}

function heatLevel(count: number, thresholds: number[]): number {
  if (count <= 0) return 0;
  if (count >= thresholds[2]) return 4;
  if (count >= thresholds[1]) return 3;
  if (count >= thresholds[0]) return 2;
  return 1;
}

function MiniHeatmap({
  days,
  thresholds,
  unit,
}: {
  days: DayCount[];
  thresholds: number[];
  unit: string;
}) {
  const weeks = useMemo(() => buildHeatWeeks(days), [days]);
  const total = days.reduce((s, d) => s + d.count, 0);

  return (
    <div>
      <div className="no-scrollbar w-fit max-w-full overflow-x-auto pb-1">
        <div className="relative mb-1.5 h-3" aria-hidden>
          {weeks.map((wk, wi) =>
            wk.monthLabel ? (
              <span
                key={wk.cells[0].date || wi}
                className="absolute font-mono text-[8px] leading-none text-ink-3"
                style={{ left: `${wi * HEAT_STEP}px` }}
              >
                {wk.monthLabel}
              </span>
            ) : null
          )}
        </div>
        <div className="flex" style={{ gap: `${HEAT_GAP}px` }}>
          {weeks.map((wk, wi) => (
            <div
              key={wk.cells[0].date || `w-${wi}`}
              className="flex flex-col"
              style={{ gap: `${HEAT_GAP}px` }}
            >
              {wk.cells.map((c, di) => (
                <span
                  key={c.date || `f-${wi}-${di}`}
                  title={
                    c.future || !c.date
                      ? undefined
                      : `${c.count} ${unit} · ${c.date}`
                  }
                  style={
                    c.future
                      ? undefined
                      : { width: `${HEAT_CELL}px`, height: `${HEAT_CELL}px` }
                  }
                  className={
                    c.future
                      ? "bg-transparent"
                      : `rounded-[1px] ${HEAT_LEVELS[heatLevel(c.count, thresholds)]}`
                  }
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.14em] text-ink-3">
        <span>
          {total.toLocaleString()} {unit} · 52 wks
        </span>
        <span className="flex items-center gap-1.5">
          Less
          {HEAT_LEVELS.map((cls, i) => (
            <span
              key={i}
              style={{ width: `${HEAT_CELL}px`, height: `${HEAT_CELL}px` }}
              className={`rounded-[1px] ${cls}`}
            />
          ))}
          More
        </span>
      </div>
    </div>
  );
}

/* ── Codeforces trajectory ───────────────────────────────── */
function RatingTrajectory({ history }: { history: CodeforcesHistoryPoint[] }) {
  if (history.length === 0) {
    return (
      <div className="flex h-20 items-center justify-center border border-dashed border-ink/25 px-4 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">
        No contests logged — trajectory armed
      </div>
    );
  }

  const W = 320;
  const H = 92;
  const PX = 10;
  const TOP = 14;
  const BOT = 80;
  const n = history.length;
  const ratings = history.map((h) => h.rating);
  let min = Math.min(...ratings);
  let max = Math.max(...ratings);
  if (min === max) {
    min -= 50;
    max += 50;
  } else {
    const pad = (max - min) * 0.08;
    min -= pad;
    max += pad;
  }

  const x = (i: number) => (n === 1 ? W / 2 : PX + (i / (n - 1)) * (W - 2 * PX));
  const y = (r: number) => BOT - ((r - min) / (max - min)) * (BOT - TOP);
  const r2 = (v: number) => v.toFixed(2);
  const line = history
    .map((h, i) => `${i === 0 ? "M" : "L"}${r2(x(i))},${r2(y(h.rating))}`)
    .join(" ");
  const area = `${line} L${r2(x(n - 1))},${BOT} L${r2(x(0))},${BOT} Z`;
  const peakIdx = ratings.indexOf(Math.max(...ratings));
  const lastIdx = n - 1;
  const peakLeft = x(peakIdx) < W / 2;
  const peakTextX = peakLeft ? x(peakIdx) + 6 : x(peakIdx) - 6;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-label={`Codeforces rating history across ${n} contests`}
    >
      <defs>
        <linearGradient id="cfArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a8441c" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#a8441c" stopOpacity="0.01" />
        </linearGradient>
      </defs>
      <line x1={PX} y1={BOT} x2={W - PX} y2={BOT} stroke="#1b1813" strokeWidth="0.7" opacity="0.2" />
      <path d={area} fill="url(#cfArea)" />
      <motion.path
        d={line}
        fill="none"
        stroke="#a8441c"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      {history.map((h, i) =>
        n <= 24 || i === peakIdx || i === lastIdx ? (
          <circle
            key={i}
            cx={r2(x(i))}
            cy={r2(y(h.rating))}
            r="1.4"
            fill="#1b1813"
            opacity="0.6"
          >
            <title>{`${h.contest} · ${h.rating} · ${h.date.slice(0, 10)}`}</title>
          </circle>
        ) : null
      )}
      <circle cx={r2(x(peakIdx))} cy={r2(y(ratings[peakIdx]))} r="2.6" fill="#96711f">
        <title>{`Peak ${ratings[peakIdx]} · ${history[peakIdx].contest}`}</title>
      </circle>
      <circle cx={r2(x(lastIdx))} cy={r2(y(ratings[lastIdx]))} r="2.6" fill="#a8441c" />
      <text
        x={r2(peakTextX)}
        y={TOP}
        textAnchor={peakLeft ? "start" : "end"}
        fontSize="8"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="1"
        fill="#96711f"
      >
        PEAK {ratings[peakIdx]}
      </text>
    </svg>
  );
}

/* ── card bodies ─────────────────────────────────────────── */
function LeetCodeBody({ stats }: { stats: LeetCodeStats }) {
  const pct = Math.min(1, stats.totalSolved / LC_TOTAL_APPROX);
  const ranked = stats.ranking != null && stats.ranking < 5000000;
  const bars = [
    { label: "Easy", count: stats.easy, cls: "bg-forest" },
    { label: "Medium", count: stats.medium, cls: "bg-ochre" },
    { label: "Hard", count: stats.hard, cls: "bg-clay" },
  ];
  const maxCount = Math.max(1, stats.easy, stats.medium, stats.hard);

  return (
    <div className="flex flex-1 flex-col gap-5">
      <div className="flex items-center gap-5">
        <div className="relative h-28 w-28 shrink-0">
          <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
            <circle cx="40" cy="40" r={RING_R} fill="none" stroke="#d8cdb4" strokeWidth="7" />
            <motion.circle
              cx="40"
              cy="40"
              r={RING_R}
              fill="none"
              stroke="#a8441c"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={RING_C}
              initial={{ strokeDashoffset: RING_C }}
              animate={{ strokeDashoffset: RING_C * (1 - pct) }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "40px 40px" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-3xl leading-none">{stats.totalSolved}</span>
            <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.18em] text-ink-3">
              Solved
            </span>
          </div>
        </div>
        <div className="flex-1 space-y-3">
          {bars.map((b) => (
            <div key={b.label}>
              <div className="mb-1 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em]">
                <span className="text-ink-2">{b.label}</span>
                <span className="text-ink">{b.count}</span>
              </div>
              <div className="h-1.5 overflow-hidden bg-ink/8">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(b.count / maxCount) * 100}%` }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  className={`h-full ${b.cls}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-ink/12 pt-3 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-3">
        <span>
          Global rank{" "}
          {ranked ? (
            <span className="text-ochre">#{fmt(stats.ranking)}</span>
          ) : (
            <span>Pending</span>
          )}
        </span>
        {stats.contestRating != null ? (
          <span>
            Contest <span className="text-ochre">{stats.contestRating}</span>
          </span>
        ) : (
          <span>Contests {stats.contestsAttended ?? 0}</span>
        )}
      </div>

      <div className="border-t border-ink/12 pt-3">
        <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-ink-3">
          <span>Solving grid · 52 wks</span>
          <span>
            Streak <span className="text-ochre">{stats.streak ?? 0}d</span> · Active{" "}
            <span className="text-ochre">{stats.totalActiveDays ?? 0}d</span>
          </span>
        </div>
        <MiniHeatmap
          days={stats.submissionDays}
          thresholds={[1, 3, 5, 8]}
          unit="solves"
        />
      </div>

      {stats.skillTags.length > 0 && (
        <div className="border-t border-ink/12 pt-3">
          <div className="mb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-3">
            Skill signals
          </div>
          <div className="flex flex-wrap gap-1.5">
            {stats.skillTags.map((tag) => (
              <span
                key={tag}
                className="border border-ink/20 bg-paper px-2.5 py-1 font-mono text-[10px] text-ink-2"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {stats.recentSolves.length > 0 && (
        <div className="border-t border-ink/12 pt-3">
          <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-3">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-clay" />
            Recent solves
          </div>
          <ul>
            {stats.recentSolves.map((solve) => (
              <li key={solve.titleSlug}>
                <a
                  href={`https://leetcode.com/problems/${solve.titleSlug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-1 py-1.5 transition-colors hover:bg-ink/5"
                >
                  <span aria-hidden className="font-mono text-[10px] text-clay">
                    ▸
                  </span>
                  <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-ink/80 group-hover:text-ink">
                    {solve.title}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-ink-3">
                    {relTime(solve.timestamp)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function CodeforcesBody({ stats }: { stats: CodeforcesStats }) {
  const tier = cfTier(stats.rank);
  const bestRank = stats.ratingHistory.length
    ? Math.min(
        ...stats.ratingHistory
          .map((h) => h.rank)
          .filter((r): r is number => r != null)
      )
    : null;

  return (
    <div className="flex flex-1 flex-col gap-1.5 text-center">
      <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink-3">
        Current rating
      </div>
      <div className={`font-display text-5xl leading-none ${tier.cls}`}>
        {stats.rating ?? "—"}
      </div>
      <div
        className={`mt-2 inline-flex self-center border border-ink/20 bg-paper px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] ${tier.cls}`}
      >
        {tier.label}
      </div>

      <div className="mt-5 w-full">
        <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-ink-3">
          <span>Rating trajectory</span>
          <span>{stats.contestsCount ?? stats.ratingHistory.length} contests</span>
        </div>
        <RatingTrajectory history={stats.ratingHistory} />
      </div>

      <div className="mt-auto flex w-full flex-wrap justify-center gap-x-4 gap-y-1 border-t border-ink/12 pt-3 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-3">
        <span>
          Solved <span className="text-clay">{stats.problemsSolved ?? "—"}</span>
        </span>
        <span>
          Peak <span className="text-ochre">{stats.maxRating ?? "—"}</span>
        </span>
        {bestRank != null && (
          <span>
            Best rank <span className="text-forest">#{bestRank}</span>
          </span>
        )}
        <span>
          Contribution{" "}
          <span className={stats.contribution >= 0 ? "text-forest" : "text-clay"}>
            {stats.contribution >= 0 ? "+" : ""}
            {stats.contribution}
          </span>
        </span>
      </div>
    </div>
  );
}

function GitHubBody({ stats }: { stats: GitHubStats }) {
  const cells = [
    { label: "Repos", value: stats.repos },
    { label: "Stars", value: stats.stars },
    { label: "Followers", value: stats.followers },
    { label: "Following", value: stats.following },
  ];
  const since = stats.memberSince
    ? new Date(stats.memberSince).getFullYear()
    : null;

  return (
    <div className="flex flex-1 flex-col gap-5">
      <div className="grid grid-cols-2 gap-3">
        {cells.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.06 }}
            className="border border-ink/15 bg-paper p-3.5"
          >
            <div className="font-display text-2xl leading-none">{c.value}</div>
            <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-ink-3">
              {c.label}
            </div>
          </motion.div>
        ))}
      </div>

      {stats.contributions != null && (
        <div className="border-t border-ink/12 pt-3">
          <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-ink-3">
            <span>Contribution grid · 1 yr</span>
            <span>
              <span className="text-forest">{fmt(stats.totalContributions)}</span> events
            </span>
          </div>
          <MiniHeatmap
            days={stats.contributions}
            thresholds={[1, 3, 6, 10]}
            unit="contributions"
          />
        </div>
      )}

      {stats.topLanguages.length > 0 && (
        <div>
          <div className="mb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-3">
            Top languages
          </div>
          <div className="flex flex-wrap gap-1.5">
            {stats.topLanguages.map((lang) => (
              <span
                key={lang}
                className="border border-ink/20 bg-paper px-2.5 py-1 font-mono text-[10px] text-ink-2"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      )}

      {since && (
        <div className="mt-auto border-t border-ink/12 pt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-3">
          Transmitting since <span className="text-forest">{since}</span>
        </div>
      )}
    </div>
  );
}

/* ── card shell ──────────────────────────────────────────── */
function StatusBadge({ status }: { status: string }) {
  if (status === "live") {
    return (
      <span className="flex items-center gap-1.5 border border-forest/40 bg-forest/8 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-forest">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-70" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-forest" />
        </span>
        Live
      </span>
    );
  }
  if (status === "degraded") {
    return (
      <span className="flex items-center gap-1.5 border border-clay/40 bg-clay/8 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-clay">
        <AlertTriangle className="h-2.5 w-2.5" />
        Signal lost
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1.5 border border-ink/25 bg-paper px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-ink-3">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink-3" />
      Standby
    </span>
  );
}

function CardSkeleton() {
  return (
    <div className="flex flex-col gap-3 py-2" aria-hidden>
      <div className="h-10 w-2/3 animate-pulse bg-ink/8" />
      <div className="h-3 w-full animate-pulse bg-ink/6" />
      <div className="h-3 w-4/5 animate-pulse bg-ink/6" />
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-12 animate-pulse bg-ink/6"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function StandbyBody() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 py-8 text-center">
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-ink/30">
        <span className="absolute inset-0 animate-ping rounded-full border border-ink/10" />
        <Satellite className="h-6 w-6 animate-pulse text-ochre" />
      </div>
      <div className="font-display text-base font-semibold tracking-tight text-ochre">
        Awaiting uplink
      </div>
      <p className="max-w-[260px] font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-ink-3">
        Profile link not configured — transmit a handle to activate this feed
      </p>
    </div>
  );
}

function DegradedBody({ error }: { error: string | null }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 py-8 text-center">
      <AlertTriangle className="h-7 w-7 text-clay" />
      <div className="font-display text-base font-semibold text-clay">Signal lost</div>
      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
        {error ?? "Upstream unavailable"} — auto-retry active
      </p>
    </div>
  );
}

function PlatformCard({
  index,
  data,
  loading,
}: {
  index: number;
  data: PlatformResponse | null;
  loading: boolean;
}) {
  const id = data?.platform ?? ORDER[index];
  const ui = PLATFORM_UI[id];
  const status = data?.status ?? "standby";

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article className="relative flex h-full min-w-0 flex-col overflow-hidden border border-ink/20 bg-paper-2">
        <div className="flex items-center gap-2.5 border-b border-ink/15 bg-paper px-5 py-3">
          <span className="flex h-8 w-8 items-center justify-center border border-ink/25 bg-paper-2 text-ink">
            <ui.icon className="h-4 w-4" />
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
            {ui.name}
          </span>
          <span className="font-mono text-[9px] tracking-[0.12em] text-ink-3">
            {ui.channel}
          </span>
          <span className="ml-auto">
            <StatusBadge status={status} />
          </span>
        </div>

        <div className="relative flex min-w-0 flex-1 flex-col p-5">
          {loading && <CardSkeleton />}
          {!loading && data?.status === "standby" && <StandbyBody />}
          {!loading && data?.status === "degraded" && (
            <DegradedBody error={data.error} />
          )}
          {!loading && data?.status === "live" && data.stats && (
            <>
              {id === "leetcode" && <LeetCodeBody stats={data.stats as LeetCodeStats} />}
              {id === "codeforces" && (
                <CodeforcesBody stats={data.stats as CodeforcesStats} />
              )}
              {id === "github" && <GitHubBody stats={data.stats as GitHubStats} />}
            </>
          )}
          {!loading && !data && <StandbyBody />}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-ink/12 px-5 py-3">
          <span className="flex min-w-0 items-center gap-2 font-mono text-[10px] tracking-[0.06em] text-ink-2">
            {data?.stats && "avatarUrl" in data.stats && data.stats.avatarUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={data.stats.avatarUrl}
                alt={`${data.label} avatar`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-5 w-5 shrink-0 rounded-full border border-ink/20 object-cover"
              />
            )}
            <span className="truncate">
              {data?.handle ? `@${data.handle}` : "No handle linked"}
            </span>
          </span>
          {data?.profileUrl ? (
            <a
              href={data.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-clay transition-opacity hover:opacity-70"
            >
              Profile
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : (
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink-3/70">
              Offline
            </span>
          )}
        </div>
      </article>
    </Reveal>
  );
}

/** Chapter 08 — live coding uplinks. */
export function Platforms() {
  const [data, setData] = useState<PlatformResponse[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);

  const load = useCallback(async (manual = false) => {
    if (manual) setRefreshing(true);
    try {
      const res = await fetch("/api/platforms", { cache: "no-store" });
      const json = (await res.json()) as {
        ok: boolean;
        platforms: PlatformResponse[];
      };
      if (json.ok) {
        setData(json.platforms);
        setLastSync(new Date());
      }
    } catch {
      // keep previous data on transient failure
    } finally {
      setLoading(false);
      if (manual) setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(() => load(), 10 * 60 * 1000);
    return () => clearInterval(id);
  }, [load]);

  const byPlatform = new Map((data ?? []).map((p) => [p.platform, p]));
  const degraded = (data ?? []).filter(
    (p) => p.status === "degraded" || p.status === "disabled"
  ).length;
  const connected = (data ?? []).filter((p) => p.connected).length;
  const syncTime = lastSync
    ? lastSync.toLocaleTimeString("en-GB", { hour12: false })
    : "--:--:--";

  return (
    <section id="platforms" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="09"
          title="Coding uplink"
          subtitle="Live signals from LeetCode, Codeforces and GitHub, read from each platform's public API and cached for ten minutes."
          accent="forest"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {ORDER.map((id, i) => (
            <PlatformCard
              key={id}
              index={i}
              data={byPlatform.get(id) ?? null}
              loading={loading}
            />
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-ink/20 bg-paper-2 px-5 py-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-3">
              <Satellite className="h-3.5 w-3.5 text-clay" />
              <span>
                Uplinks {connected}/3 active · Last sync {syncTime} · Auto 10m
              </span>
              {degraded > 0 && (
                <span className="text-clay">
                  · {degraded} channel{degraded > 1 ? "s" : ""} degraded
                </span>
              )}
            </div>
            <button
              onClick={() => load(true)}
              disabled={refreshing}
              className="flex items-center gap-2 border border-ink/25 bg-paper px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink/50 hover:bg-ink/5 disabled:opacity-50"
              aria-label="Refresh platform stats"
            >
              <RefreshCw className={`h-3 w-3 ${refreshing ? "animate-spin" : ""}`} />
              Resync
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
