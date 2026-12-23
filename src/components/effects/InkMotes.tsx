"use client";

import { useEffect, useRef } from "react";

interface Mote {
  x: number;
  y: number;
  z: number;
  r: number;
  a: number;
  drift: number;
  phase: number;
  tone: "ink" | "clay" | "forest";
}

interface Streak {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
}

const TONES = {
  ink: [27, 24, 19],
  clay: [168, 68, 28],
  forest: [30, 75, 56],
} as const;

/**
 * Paper-and-ink replacement for the starfield: drifting ink motes with
 * pointer parallax, plus the occasional diagonal "pen stroke" that draws
 * itself across the page and fades.
 */
export function InkMotes({ density = 1 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motesRef = useRef<Mote[]>([]);
  const streaksRef = useRef<Streak[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let raf = 0;

    const initMotes = () => {
      const count = Math.floor(((width * height) / 22000) * density);
      const motes: Mote[] = [];
      for (let i = 0; i < count; i++) {
        const z = Math.random();
        const roll = Math.random();
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          r: 0.35 + z * 1.15,
          a: 0.05 + z * 0.17,
          drift: 0.05 + Math.random() * 0.12,
          phase: Math.random() * Math.PI * 2,
          tone: roll > 0.9 ? "clay" : roll > 0.82 ? "forest" : "ink",
        });
      }
      motesRef.current = motes;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initMotes();
    };

    const spawnStreak = () => {
      const fromLeft = Math.random() > 0.5;
      const startX = fromLeft ? -40 : width * (0.25 + Math.random() * 0.7);
      const startY = Math.random() * height * 0.8;
      const angle = (18 + Math.random() * 26) * (Math.PI / 180);
      const speed = 1.6 + Math.random() * 1.4;
      streaksRef.current.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
        vy: Math.sin(angle) * speed,
        len: 70 + Math.random() * 110,
        life: 0,
        maxLife: 130 + Math.random() * 70,
      });
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const m of motesRef.current) {
        const [r, g, b] = TONES[m.tone];
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${m.a})`;
        ctx.fill();
      }
    };

    resize();
    window.addEventListener("resize", resize);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      drawStatic();
      const onStaticResize = () => {
        resize();
        drawStatic();
      };
      window.addEventListener("resize", onStaticResize);
      return () => window.removeEventListener("resize", onStaticResize);
    }

    const onMouse = (e: MouseEvent) => {
      mouse.tx = (e.clientX / width - 0.5) * 2;
      mouse.ty = (e.clientY / height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    let last = performance.now();
    let streakClock = 2600 + Math.random() * 4000;
    let t = 0;

    const loop = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      t += dt * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // motes — slow drift + pointer parallax
      for (const m of motesRef.current) {
        m.y -= m.drift * dt * 0.012;
        m.x += Math.sin(t * 0.35 + m.phase) * 0.04;
        if (m.y < -4) {
          m.y = height + 4;
          m.x = Math.random() * width;
        }
        if (m.x < -4) m.x = width + 4;
        if (m.x > width + 4) m.x = -4;
        const px = m.x + mouse.x * m.z * 16;
        const py = m.y + mouse.y * m.z * 16;
        const [r, g, b] = TONES[m.tone];
        const twinkle = 0.75 + Math.sin(t * 0.9 + m.phase) * 0.25;
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${(m.a * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      // pen strokes
      streakClock -= dt;
      if (streakClock <= 0) {
        spawnStreak();
        streakClock = 5200 + Math.random() * 6800;
      }
      for (let i = streaksRef.current.length - 1; i >= 0; i--) {
        const s = streaksRef.current[i];
        s.life += dt;
        s.x += s.vx * dt * 0.14;
        s.y += s.vy * dt * 0.14;
        const p = s.life / s.maxLife;
        if (p >= 1) {
          streaksRef.current.splice(i, 1);
          continue;
        }
        const alpha = Math.sin(Math.min(1, p) * Math.PI) * 0.16;
        const tailX = s.x - s.vx * s.len;
        const tailY = s.y - s.vy * s.len;
        const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        grad.addColorStop(0, `rgba(27,24,19,${alpha})`);
        grad.addColorStop(1, "rgba(27,24,19,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[9]"
    />
  );
}
