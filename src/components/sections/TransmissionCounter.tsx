"use client";

import { useEffect, useState } from "react";
import { Activity } from "lucide-react";

interface CounterData {
  total: number;
  unread: number;
  buffered: number;
  degraded?: boolean;
}

/** Live count of transmissions received, polled from the contact API. */
export function TransmissionCounter() {
  const [data, setData] = useState<CounterData | null>(null);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let pulseTimer: ReturnType<typeof setTimeout> | undefined;
    let lastTotal = 0;
    const fetchCount = async () => {
      try {
        const res = await fetch("/api/contact", { cache: "no-store" });
        if (!res.ok) return;
        const json = (await res.json()) as CounterData;
        if (cancelled) return;
        if (json.total > lastTotal) {
          lastTotal = json.total;
          setPulse(true);
          if (pulseTimer) clearTimeout(pulseTimer);
          pulseTimer = setTimeout(() => {
            if (!cancelled) setPulse(false);
          }, 1600);
        }
        setData(json);
      } catch {
        // decorative counter — silent
      }
    };
    fetchCount();
    const id = setInterval(fetchCount, 15000);
    return () => {
      cancelled = true;
      clearInterval(id);
      if (pulseTimer) clearTimeout(pulseTimer);
    };
  }, []);

  const total = data?.total ?? 0;

  return (
    <div
      className={`flex items-center gap-3 border px-3.5 py-2.5 transition-colors ${
        pulse
          ? "border-clay bg-clay/10"
          : "border-ink/20 bg-paper"
      }`}
    >
      <span className="relative flex h-2 w-2">
        <span
          className={`absolute inline-flex h-full w-full rounded-full bg-clay opacity-70 ${
            pulse ? "animate-ping" : ""
          }`}
        />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-clay" />
      </span>
      <div className="flex flex-col leading-none">
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink-3">
          Transmissions received
        </span>
        <span className="mt-1 font-display text-xl leading-none">
          {String(total).padStart(3, "0")}
        </span>
      </div>
      <Activity className="ml-1 h-3.5 w-3.5 text-forest" />
    </div>
  );
}
