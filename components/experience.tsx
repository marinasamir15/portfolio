import { Building2, ExternalLink, Laptop } from "lucide-react";
import { experiences } from "@/lib/data";
import { CardStack } from "./card-stack";
import { SectionHeading } from "./ui";

const icons = { company: Building2, freelance: Laptop };
const rule = "via-primary from-transparent to-transparent opacity-70";

export function Experience() {
  return (
    <section id="experience" className="relative w-full scroll-mt-24 overflow-x-clip">
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-primary/20 sticky top-0 h-125 w-125 -translate-x-1/2 translate-y-1/2 rounded-full opacity-30 blur-[150px] md:h-200 md:w-200" />
      </div>
      <SectionHeading eyebrow="Experience" title="Professional" accent="Journey.">
        A timeline of the roles that define my professional journey
      </SectionHeading>

      <div className="relative mx-auto w-full max-w-7xl px-6">
        <CardStack className="relative flex w-full flex-col pt-8">
          <li aria-hidden className="from-primary/50 via-primary/20 absolute top-8 bottom-0 left-40 hidden w-px bg-linear-to-b to-transparent lg:block" />
          {experiences.map((job, i) => {
            const Icon = icons[job.icon];
            return (
              <li
                key={job.period}
                style={{ zIndex: i + 1 }}
                className="stack-card relative mb-10 flex w-full flex-col lg:flex-row lg:gap-10"
              >
                <div className="relative hidden w-40 shrink-0 pt-9 lg:block">
                  <div className="bg-background ring-primary absolute top-10 -right-1.5 h-3 w-3 rounded-full ring-4" />
                  <p className="bg-background text-primary w-34 rounded font-mono text-xs leading-5 font-bold whitespace-nowrap">{job.period}</p>
                </div>
                <article className="group bg-card relative flex-1 overflow-hidden rounded-2xl border p-5 shadow-xl transition-transform duration-500 sm:rounded-3xl md:p-6 xl:mr-40 lg:hover:scale-[1.01]">
                  <div className="bg-primary absolute top-0 left-0 h-1.5 w-full opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <header className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                    <div className="flex flex-col gap-5 md:flex-row md:items-center">
                      <div className="ring-primary flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#644a40] shadow-md ring-1 md:h-16 md:w-16">
                        <Icon aria-hidden className="size-7" />
                      </div>
                      <div>
                        <h3 className="mb-1 text-xl font-bold tracking-tight md:text-2xl lg:text-3xl">{job.title}</h3>
                        <div className="text-primary flex flex-wrap items-center gap-2 text-base font-medium md:text-lg">
                          {job.href ? (
                            <a href={job.href} target="_blank" rel="noreferrer" className="group/link hover:text-primary/80 flex items-center gap-1.5">
                              {job.company}
                              <ExternalLink aria-hidden className="size-5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                            </a>
                          ) : (
                            <span>{job.company}</span>
                          )}
                          <span className="text-muted-foreground text-sm font-normal lg:hidden">• {job.period}</span>
                        </div>
                      </div>
                    </div>
                    <span className="bg-primary/10 text-primary border-primary/20 self-start rounded-full border px-3 py-1 text-sm font-semibold tracking-wide md:self-center">
                      {job.badge}
                    </span>
                  </header>

                  <div className={`my-6 h-px w-full bg-linear-to-r ${rule}`} />

                  <div className="flex flex-col gap-8 md:flex-row">
                    <div className="space-y-4 md:w-3/5">
                      <p className="text-muted-foreground text-base leading-relaxed font-light">{job.summary}</p>
                      <ul className="space-y-3">
                        {job.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <div className="bg-primary ring-primary/20 mt-2 ml-1 h-1.5 w-1.5 shrink-0 rounded-full ring-4" />
                            <span className="text-muted-foreground text-sm leading-relaxed md:text-base">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className={`h-px w-full bg-linear-to-r md:hidden ${rule}`} />
                    <div className={`hidden w-px bg-linear-to-b md:block ${rule}`} />
                    <div className="md:w-2/5">
                      <h4 className="text-muted-foreground mb-6 text-sm font-bold tracking-[0.2em] uppercase">Tech Stack</h4>
                      <ul className="flex flex-wrap gap-2">
                        {job.stack.map((tech) => (
                          <li
                            key={tech}
                            className="bg-background text-muted-foreground hover:text-primary hover:border-primary/50 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </CardStack>
      </div>
    </section>
  );
}
