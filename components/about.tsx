import { ArrowRight } from "lucide-react";
import { stats } from "@/lib/data";
import { CountUp, Reveal } from "./motion";
import { ProfileCard } from "./profile-card";
import { buttonClass, Eyebrow } from "./ui";

export function About() {
  const strong = "text-foreground font-medium";
  return (
    <section id="about" className="relative flex w-full scroll-mt-24 items-center justify-center overflow-x-clip">
      <div className="bg-primary/20 pointer-events-none absolute top-1/2 left-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-[150px] md:h-200 md:w-200" />
      <div className="relative z-10 w-full max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="order-2 flex justify-center lg:order-1 lg:col-span-5">
            <ProfileCard />
          </Reveal>
          <Reveal className="order-1 flex flex-col items-center text-center lg:order-2 lg:col-span-7 lg:items-start lg:text-left" delay={0.1}>
            <Eyebrow>About Me</Eyebrow>
            <h2 className="mb-6 text-3xl leading-tight font-bold tracking-tight md:text-4xl lg:text-5xl">
              From responsive interfaces to <span className="text-primary">AI-powered workflows.</span>
            </h2>
            <div className="text-muted-foreground mb-8 space-y-5 text-base leading-relaxed font-light md:text-lg">
              <p>
                I&apos;m a software engineer focused on <span className={strong}>frontend development</span> with Next.js and React.js. I build
                responsive web applications, integrate <span className={strong}>REST APIs</span>, and contribute to backend functionality using Python
                and Django.
              </p>
              <p>
                I also develop <span className={strong}>AI agents</span>, connect MCP servers, and automate workflows with GitHub Actions. My Angular
                experience comes from freelance <span className={strong}>ERP development</span>, backed by training at ITI and Route Academy.
              </p>
            </div>
            <dl className="mb-10 grid w-full grid-cols-1 gap-6 pt-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-background flex flex-col-reverse items-center justify-end border-2 p-6 transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_var(--color-primary)] lg:items-start"
                >
                  <dt className="mt-3 text-xs font-bold tracking-widest uppercase">{stat.label}</dt>
                  <dd className="text-primary text-3xl font-black tracking-tighter tabular-nums md:text-5xl">
                    <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
            <a href="#projects" className={`${buttonClass} group bg-primary text-primary-foreground hover:bg-primary/80 px-8 text-base`}>
              See My Work
              <ArrowRight aria-hidden className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
