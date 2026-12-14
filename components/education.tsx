import { GraduationCap, MapPin, School } from "lucide-react";
import { education } from "@/lib/data";
import { Reveal } from "./motion";
import { SectionHeading } from "./ui";

export function Education() {
  return (
    <section id="education" className="relative w-full scroll-mt-24 overflow-x-clip">
      <div className="bg-primary/20 pointer-events-none absolute top-1/2 right-0 h-125 w-125 translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[150px]" />
      <SectionHeading eyebrow="Education & Training" title="Always" accent="Learning." />
      <div className="relative mx-auto grid w-full max-w-7xl gap-6 px-6 lg:grid-cols-3">
        {education.map((item, i) => {
          const Icon = item.kind === "Degree" ? GraduationCap : School;
          return (
            <Reveal key={item.title} delay={i * 0.1} className="h-full">
              <article className="glow bg-card flex h-full flex-col rounded-3xl border p-6 shadow-xl md:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <div className="bg-primary/10 text-primary flex size-14 items-center justify-center rounded-2xl">
                    <Icon aria-hidden className="size-7" />
                  </div>
                  <span className="bg-primary/10 text-primary border-primary/20 rounded-full border px-3 py-1 text-sm font-semibold">{item.kind}</span>
                </div>
                <p className="text-primary mb-3 font-mono text-xs font-bold">{item.period}</p>
                <h3 className="mb-2 text-xl font-bold tracking-tight md:text-2xl">{item.title}</h3>
                <p className="text-muted-foreground mb-6">{item.detail}</p>
                <p className="text-muted-foreground mt-auto flex items-center gap-1 text-sm">
                  <MapPin aria-hidden className="size-4 opacity-60" />
                  {item.place}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
