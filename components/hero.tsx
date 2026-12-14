import { Download } from "lucide-react";
import { profile } from "@/lib/data";
import { DotGrid } from "./dot-grid";
import { Typewriter } from "./typewriter";
import { buttonClass, SocialLinks } from "./ui";

export function Hero() {
  return (
    <section className="relative flex min-h-svh w-full items-center justify-center overflow-hidden">
      <DotGrid />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 0%, transparent 40%, var(--background) 100%)" }}
      />
      <div className="bg-primary/50 pointer-events-none absolute top-1/4 left-1/4 h-96 w-96 rounded-full opacity-50 blur-[120px]" />
      <div className="bg-secondary/50 pointer-events-none absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full opacity-50 blur-[120px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6 pt-28 pb-32 text-center">
        <div className="border-primary/20 bg-primary/10 text-primary mb-8 inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium shadow-sm backdrop-blur-xs">
          <span className="bg-primary relative mr-2.5 flex h-2 w-2 rounded-full">
            <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
          </span>
          {profile.badge}
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="mb-2 block md:mb-4">Hi, I&apos;m {profile.firstName}</span>
          <Typewriter words={profile.typewriter} />
        </h1>
        <p className="text-muted-foreground mt-8 max-w-2xl text-lg leading-relaxed font-light md:text-xl">{profile.intro}</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a href={profile.cv} download className={`${buttonClass} bg-primary text-primary-foreground hover:bg-primary/80 w-50`}>
            <Download aria-hidden className="size-5" />
            Download CV
          </a>
          <a href="#contact" className={`${buttonClass} bg-secondary text-secondary-foreground hover:bg-secondary/80 w-50`}>
            Contact Me
          </a>
        </div>
        <SocialLinks className="mt-12" showPhone />
      </div>

      <a href="#about" aria-label="Scroll to next section" className="group absolute bottom-10 left-1/2 z-20 -translate-x-1/2">
        <span className="border-muted-foreground/40 group-hover:border-primary flex h-10 w-6 items-start justify-center rounded-full border-2 pt-1.5 transition-colors duration-300">
          <span className="bg-primary animate-scroll-dot h-1.5 w-1 rounded-full" />
        </span>
      </a>
    </section>
  );
}
