"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const spring = { stiffness: 400, damping: 80 };

/** A straight line with a small alternating bulge every 600px. */
function beamPath(height: number) {
  let path = "M 18 0";
  for (let y = 600, side = 1; y < height - 100; y += 600, side *= -1) {
    const x = 18 + side * 15;
    path += ` V ${y - 40} C 18 ${y - 18}, ${x} ${y - 18}, ${x} ${y} S 18 ${y + 18}, 18 ${y + 40}`;
  }
  return `${path} V ${height}`;
}

/** Vertical line beside the projects with a light that follows the scroll position. */
export function TracingBeam({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const y1 = useSpring(useTransform(scrollYProgress, (p) => p * height - 200), spring);
  const y2 = useSpring(useTransform(scrollYProgress, (p) => p * height + 150), spring);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) => setHeight(Math.round(entry.contentRect.height)));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const path = beamPath(height);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-5xl px-6">
      <div aria-hidden className="absolute top-3 left-0 md:-left-4 xl:-left-20">
        <div className="border-primary/40 ml-2.5 flex h-4 w-4 items-center justify-center rounded-full border">
          <div className="bg-primary h-2 w-2 rounded-full" />
        </div>
        <svg width="36" height={height} viewBox={`0 0 36 ${height}`} className="block" fill="none">
          <path d={path} stroke="var(--foreground)" strokeOpacity="0.12" />
          <path d={path} stroke="url(#beam)" strokeWidth="1.5" />
          <defs>
            <motion.linearGradient id="beam" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={y1} y2={y2}>
              <stop offset="0" stopColor="var(--primary)" stopOpacity="0" />
              <stop offset="0.1" stopColor="var(--primary)" />
              <stop offset="0.8" stopColor="var(--foreground)" />
              <stop offset="1" stopColor="var(--foreground)" stopOpacity="0" />
            </motion.linearGradient>
          </defs>
        </svg>
      </div>
      <div className="ml-5 md:ml-0">{children}</div>
    </div>
  );
}
