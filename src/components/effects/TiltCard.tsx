"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  max?: number;
  scale?: number;
  /** Tint of the paper sheen that follows the pointer. */
  glare?: "clay" | "forest" | "ochre" | "ink";
}

const GLARE: Record<string, string> = {
  clay: "rgba(168, 68, 28, 0.10)",
  forest: "rgba(30, 75, 56, 0.10)",
  ochre: "rgba(150, 113, 31, 0.10)",
  ink: "rgba(27, 24, 19, 0.07)",
};

/**
 * Subtle 3D tilt for paper cards: the card leans toward the pointer and a
 * soft sheen (like light on coated stock) tracks across the surface.
 */
export function TiltCard({
  children,
  className,
  max = 8,
  scale = 1.015,
  glare = "ink",
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), {
    stiffness: 220,
    damping: 24,
  });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), {
    stiffness: 220,
    damping: 24,
  });
  const gx = useTransform(px, (v) => v * 100);
  const gy = useTransform(py, (v) => v * 100);
  const background = useMotionTemplate`radial-gradient(220px circle at ${gx}% ${gy}%, ${GLARE[glare]}, transparent 70%)`;
  const glareOpacity = useSpring(0, { stiffness: 300, damping: 30 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
    glareOpacity.set(1);
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    glareOpacity.set(0);
    setHovering(false);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={onLeave}
      style={{
        rotateX: rx,
        rotateY: ry,
        scale: hovering ? scale : 1,
        transformStyle: "preserve-3d",
        perspective: 900,
      }}
      className={cn("relative will-change-transform", className)}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ background, opacity: glareOpacity }}
      />
    </motion.div>
  );
}
