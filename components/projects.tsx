import { ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";
import { Gallery } from "./gallery";
import { Reveal } from "./motion";
import { TracingBeam } from "./tracing-beam";
import { SectionHeading } from "./ui";

export function Projects() {
  return (
    <section id="projects" className="relative w-full scroll-mt-24 overflow-hidden">
      <SectionHeading eyebrow="Projects" title="Things I've" accent="Built.">
        Platforms I&apos;ve worked on at Business Expert, from SaaS tooling to healthcare.
      </SectionHeading>
      <TracingBeam>
        <div className="relative mx-auto flex max-w-4xl flex-col gap-24 pt-4 pb-12">
          {projects.map((project, i) => (
            <Reveal key={project.title} className={`w-full md:w-[85%] ${i % 2 ? "md:ml-auto" : ""}`}>
              <article className="bg-card rounded-3xl border p-2 shadow-2xl transition duration-500 hover:scale-[1.01]">
                <div className="relative">
                  <Gallery title={project.title} images={project.images} />
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${project.title}`}
                    className="bg-background/70 hover:bg-primary/50 border-primary/30 absolute right-3 bottom-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 md:right-6 md:bottom-6 md:h-14 md:w-14"
                  >
                    <ExternalLink aria-hidden className="h-5 w-5" />
                  </a>
                </div>
                <div className="px-4 py-8 md:px-8">
                  <ul className="mb-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="bg-primary/10 text-primary hover:bg-primary/30 border-primary/20 rounded-full border px-3 py-1 text-sm tracking-wide transition"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <h3 className="mb-4 text-2xl tracking-tight md:text-3xl">{project.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed font-light">{project.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </TracingBeam>
    </section>
  );
}
