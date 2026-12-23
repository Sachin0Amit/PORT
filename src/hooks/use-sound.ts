"use client";

import { useEffect } from "react";

export type SoundType = "hover" | "click" | "success" | "open" | "close";

interface SoundConfig {
  freq: number;
  duration: number;
  type: OscillatorType;
  gain: number;
  sweep?: number;
}

const SOUNDS: Record<SoundType, SoundConfig> = {
  hover: { freq: 660, duration: 0.05, type: "sine", gain: 0.025, sweep: 880 },
  click: { freq: 392, duration: 0.07, type: "triangle", gain: 0.05, sweep: 523 },
  open: { freq: 262, duration: 0.16, type: "sine", gain: 0.06, sweep: 660 },
  close: { freq: 587, duration: 0.1, type: "sine", gain: 0.045, sweep: 233 },
  success: { freq: 523, duration: 0.28, type: "sine", gain: 0.06, sweep: 1046 },
};

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      ctx = new AC();
    } catch {
      ctx = null;
    }
  }
  return ctx;
}

/**
 * Play a UI sound. Interface sounds are a permanent part of the design:
 * there is no toggle and nothing is persisted — they are always on.
 * The AudioContext only starts after the first user gesture (browser
 * autoplay policy), so sounds naturally join on first interaction.
 */
export function playSound(type: SoundType) {
  const audio = getCtx();
  if (!audio) return;
  try {
    if (audio.state === "suspended") void audio.resume();
    const cfg = SOUNDS[type];
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = cfg.type;
    osc.frequency.setValueAtTime(cfg.freq, now);
    if (cfg.sweep) {
      osc.frequency.exponentialRampToValueAtTime(cfg.sweep, now + cfg.duration);
    }
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(cfg.gain, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + cfg.duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + cfg.duration + 0.02);
  } catch {
    // silent fail — sound must never break the UI
  }
}

/** Unlock the AudioContext on the very first gesture so hover ticks work. */
export function useSoundUnlock() {
  useEffect(() => {
    const unlock = () => {
      const audio = getCtx();
      if (audio && audio.state === "suspended") void audio.resume();
    };
    window.addEventListener("pointerdown", unlock, { passive: true, once: true });
    window.addEventListener("keydown", unlock, { passive: true, once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);
}
