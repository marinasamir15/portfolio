"use client";

import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/lib/data";
import { ThemeToggle } from "./theme-toggle";
import { Logo } from "./ui";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);
      const line = window.innerHeight * 0.4;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const current = atBottom
        ? navItems[navItems.length - 1]
        : navItems.findLast(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
      setActive(current?.id ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const highlighted = hovered ?? active;

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-2">
      <div
        className={`mx-auto flex items-center justify-between rounded-full border px-4 py-2 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          scrolled
            ? "bg-background/70 max-w-[57rem] translate-y-4 shadow-xl backdrop-blur-md"
            : "max-w-7xl translate-y-0 border-transparent"
        }`}
      >
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHovered(null)}>
          {navItems.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onMouseEnter={() => setHovered(id)}
              aria-current={active === id ? "location" : undefined}
              className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                highlighted === id ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {highlighted === id && (
                <motion.span
                  layoutId="nav-pill"
                  className="bg-primary/20 absolute inset-0 rounded-full"
                  transition={{ type: "spring", stiffness: 350, damping: 32 }}
                />
              )}
              <span className="relative">{label}</span>
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <button type="button" aria-label="Open menu" onClick={() => menu.current?.showModal()} className="cursor-pointer p-1.5 lg:hidden">
            <Menu aria-hidden className="size-6" />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="bg-background text-foreground ml-auto h-dvh w-72 max-w-[85vw] border-l backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col p-6">
          <button type="button" aria-label="Close menu" onClick={() => menu.current?.close()} className="cursor-pointer self-end p-1.5">
            <X aria-hidden className="size-6" />
          </button>
          <nav aria-label="Mobile" className="mt-6 flex flex-col gap-2">
            {navItems.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => menu.current?.close()}
                className={`rounded-xl px-4 py-3 text-lg font-medium ${active === id ? "bg-primary/20" : "text-muted-foreground"}`}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
