"use client";

import { useEffect, useRef } from "react";

const GAP = 24;
const RADIUS = 190;

/** Dot field behind the hero; dots near the cursor grow and brighten. */
export function DotGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let frame = 0;
    let pointer: { x: number; y: number } | null = null;

    const draw = () => {
      frame = 0;
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(width * dpr);
      const h = Math.round(height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = getComputedStyle(canvas).color;
      const p = pointer ?? { x: width / 2, y: height / 2 };
      for (let x = GAP / 2; x < width; x += GAP) {
        for (let y = GAP / 2; y < height; y += GAP) {
          const near = Math.max(0, 1 - Math.hypot(x - p.x, y - p.y) / RADIUS);
          ctx.globalAlpha = 0.14 + near * 0.6;
          ctx.beginPath();
          ctx.arc(x, y, 0.8 + near * 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (r.bottom < 0) return;
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
      schedule();
    };

    const resize = new ResizeObserver(schedule);
    resize.observe(canvas);
    const theme = new MutationObserver(schedule);
    theme.observe(document.documentElement, { attributeFilter: ["class"] });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="text-primary absolute inset-0 h-full w-full" />;
}
