"use client";

const star =
  "M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z";

const stars = [
  { className: "top-0.5 left-1 h-5 w-5", delay: "0.3s" },
  { className: "top-4 left-1 h-1.5 w-1.5", delay: "0s" },
  { className: "top-5 left-2.5 h-3 w-3", delay: "0.6s" },
  { className: "top-0 left-4.5 h-4.5 w-4.5", delay: "1.3s" },
];
const craters = ["top-0.5 left-2.5 h-1.5 w-1.5", "top-2.5 left-0.5 h-2.5 w-2.5", "top-4.5 left-4 h-1 w-1"];
const halos = ["-top-2 -left-2 h-10 w-10", "-top-4 -left-4 h-14 w-14", "-top-5 -left-5 h-16 w-16"];
const clouds = ["top-4.5 left-7.5 h-10 w-10", "top-2.5 left-11 h-5 w-5", "top-6 left-4.5 h-8 w-8"];

/** Sun/moon switch. The look is driven purely by the `dark` class on <html>. */
export function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      className="relative h-8 w-16 shrink-0 overflow-hidden rounded-full bg-blue-500 transition-colors dark:bg-black"
    >
      <span className="absolute inset-0 transition duration-300 dark:translate-y-8">
        {clouds.map((c) => (
          <span key={c} className={`animate-cloud absolute rounded-full bg-gray-200 ${c}`} />
        ))}
      </span>
      <span className="absolute inset-0 -translate-y-8 opacity-0 transition duration-300 dark:translate-y-0 dark:opacity-100">
        {stars.map((s) => (
          <svg
            key={s.className}
            viewBox="0 0 20 20"
            className={`animate-twinkle absolute fill-white ${s.className}`}
            style={{ animationDelay: s.delay }}
          >
            <path d={star} />
          </svg>
        ))}
      </span>
      <span className="absolute bottom-1 left-1 h-6 w-6 transition duration-300 dark:translate-x-8">
        {halos.map((c) => (
          <span key={c} className={`absolute rounded-full bg-white opacity-10 ${c}`} />
        ))}
        <span className="absolute inset-0 rounded-full bg-yellow-300 transition-colors dark:bg-white" />
        {craters.map((c) => (
          <span key={c} className={`absolute rounded-full bg-gray-400 opacity-0 transition dark:opacity-100 ${c}`} />
        ))}
      </span>
    </button>
  );
}
