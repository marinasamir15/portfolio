"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * List whose cards pin near the top while the next one slides over them (desktop only).
 * Publishes the tallest card's height as `--stack-h`, so every card fully covers the
 * previous one and `.stack-card` can pin higher when the window is short.
 */
export function CardStack({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const observer = new ResizeObserver(() => {
      list.style.removeProperty("--stack-h");
      const heights = Array.from(list.querySelectorAll("article"), (card) => card.offsetHeight);
      list.style.setProperty("--stack-h", `${Math.max(0, ...heights)}px`);
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={ref} className={className}>
      {children}
    </ol>
  );
}
