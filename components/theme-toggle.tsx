"use client";

import { Sparkles } from "lucide-react";

/** The knob position is driven by the `.dark` class in CSS, so no React state is needed. */
export function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      className="relative h-8 w-16 cursor-pointer overflow-hidden rounded-full bg-sky-400 shadow-inner transition-colors duration-500 dark:bg-black"
    >
      <Sparkles aria-hidden className="absolute top-2 left-2 size-4 text-white opacity-0 transition-opacity duration-500 dark:opacity-100" />
      <span className="absolute right-1 bottom-0 h-3 w-7 rounded-full bg-white/90 transition-transform duration-500 dark:translate-y-5" />
      <span className="absolute top-1 left-1 size-6 rounded-full bg-yellow-300 shadow-[0_0_0_6px_rgb(255_255_255/0.2)] transition-all duration-500 dark:translate-x-8 dark:bg-neutral-200">
        <span className="absolute top-1 left-1.5 size-2 rounded-full bg-neutral-400 opacity-0 transition-opacity duration-500 dark:opacity-100" />
        <span className="absolute right-1 bottom-1.5 size-1.5 rounded-full bg-neutral-400 opacity-0 transition-opacity duration-500 dark:opacity-100" />
      </span>
    </button>
  );
}
