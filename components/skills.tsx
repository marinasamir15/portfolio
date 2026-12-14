"use client";

import { Bot, ChevronLeft, ChevronRight, CodeXml, Monitor, Plug, Server, Star, Webhook, Workflow, Wrench } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import {
  SiAngular, SiBootstrap, SiCss, SiDjango, SiDocker, SiGit, SiGithub, SiGithubactions, SiHtml5, SiJavascript, SiJquery,
  SiLanggraph, SiModelcontextprotocol, SiNextdotjs, SiPostgresql, SiPython, SiReact, SiTailwindcss, SiTypescript,
} from "react-icons/si";
import { skillCategories } from "@/lib/data";
import { Reveal } from "./motion";
import { SectionHeading } from "./ui";

type Icon = ComponentType<{ className?: string }>;

const categoryIcons: Record<string, Icon> = { frontend: CodeXml, backend: Server, ai: Bot, tools: Wrench };

const skillIcons: Record<string, Icon> = {
  next: SiNextdotjs, react: SiReact, angular: SiAngular, typescript: SiTypescript, javascript: SiJavascript, html: SiHtml5, css: SiCss,
  tailwind: SiTailwindcss, bootstrap: SiBootstrap, jquery: SiJquery, python: SiPython, django: SiDjango, api: Webhook, plug: Plug, bot: Bot,
  langgraph: SiLanggraph, mcp: SiModelcontextprotocol, actions: SiGithubactions, github: SiGithub, git: SiGit, postgres: SiPostgresql,
  docker: SiDocker,
};

const specializations: { label: string; Icon: Icon }[] = [
  { label: "Frontend Development", Icon: Monitor },
  { label: "API Integration", Icon: Server },
  { label: "AI Agents", Icon: Bot },
  { label: "Workflow Automation", Icon: Workflow },
];

export function Skills() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = skillCategories.length;
  const category = skillCategories[index];
  const CategoryIcon = categoryIcons[category.icon];
  const step = (by: number) => (index + by + count) % count;

  const onKeyDown = (e: KeyboardEvent) => {
    const next = { ArrowRight: step(1), ArrowLeft: step(-1), Home: 0, End: count - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="skills" className="relative flex w-full scroll-mt-24 flex-col items-center justify-center overflow-x-clip">
      <div className="bg-primary/20 pointer-events-none absolute top-1/2 right-0 h-125 w-125 translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[150px] md:h-200 md:w-200" />
      <Reveal className="relative z-10 w-full max-w-7xl px-6">
        <SectionHeading eyebrow="Skills & Expertise" title="Tools" accent="of the Trade." />

        <div role="tablist" aria-label="Skill categories" onKeyDown={onKeyDown} className="mb-8 flex flex-wrap justify-center gap-4">
          {skillCategories.map((c, i) => {
            const TabIcon = categoryIcons[c.icon];
            const selected = i === index;
            return (
              <button
                key={c.name}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`skill-tab-${i}`}
                aria-selected={selected}
                aria-controls="skills-content"
                tabIndex={selected ? 0 : -1}
                onClick={() => setIndex(i)}
                className={`flex cursor-pointer items-center gap-2 rounded-2xl border px-5 py-4 font-medium transition-all md:px-6 ${
                  selected ? "bg-primary/10 border-primary/30" : "bg-muted/50 text-muted-foreground hover:bg-muted"
                }`}
              >
                <TabIcon className={`h-5 w-5 ${selected ? "text-primary" : ""}`} />
                {c.name}
              </button>
            );
          })}
        </div>

        <div
          id="skills-content"
          role="tabpanel"
          aria-labelledby={`skill-tab-${index}`}
          className="glow bg-muted/50 rounded-[2rem] border p-6 shadow-2xl backdrop-blur-xl lg:px-14 lg:py-10"
        >
          <div className="mb-10 flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div className="bg-primary/10 text-primary flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl">
                <CategoryIcon className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-primary text-2xl font-bold md:text-3xl">{category.name}</h3>
                <p className="text-muted-foreground mt-1 text-sm md:text-base">• {category.skills.length} technologies</p>
              </div>
            </div>
            <div className="text-muted-foreground hidden items-center gap-4 md:flex">
              <button type="button" aria-label="Previous skill category" onClick={() => setIndex(step(-1))} className="hover:text-primary cursor-pointer">
                <ChevronLeft aria-hidden />
              </button>
              <span className="text-primary font-bold">
                {index + 1} <span className="text-muted-foreground font-normal">/ {count}</span>
              </span>
              <button type="button" aria-label="Next skill category" onClick={() => setIndex(step(1))} className="hover:text-primary cursor-pointer">
                <ChevronRight aria-hidden />
              </button>
            </div>
          </div>

          <ul
            key={category.name}
            className={`grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 ${category.skills.length % 5 === 0 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}
          >
            {category.skills.map((skill, i) => {
              const SkillIcon = skillIcons[skill.icon];
              return (
                <motion.li
                  key={skill.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="glow bg-background flex flex-col items-center rounded-2xl border px-3 py-6 text-center"
                >
                  <div className="relative mb-3 flex h-22.5 w-22.5 items-center justify-center">
                    <svg aria-hidden viewBox="0 0 90 90" className="text-primary absolute inset-0 -rotate-90">
                      <motion.circle
                        cx="45"
                        cy="45"
                        r="38"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.04, ease: "easeOut" }}
                      />
                    </svg>
                    <SkillIcon className="h-8 w-8" />
                  </div>
                  <h4 className="mb-2 text-lg font-bold md:text-xl">{skill.name}</h4>
                  <p className="text-muted-foreground text-xs leading-relaxed">{skill.note}</p>
                </motion.li>
              );
            })}
          </ul>
        </div>

        <div className="mt-20 flex flex-col items-center">
          <h3 className="text-muted-foreground mb-8 flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase">
            <Star aria-hidden className="text-primary size-4" />
            Core Specializations
          </h3>
          <ul className="flex flex-col items-center gap-8 md:flex-row md:flex-wrap md:justify-center md:gap-14">
            {specializations.map(({ label, Icon }) => (
              <li key={label} className="group flex items-center gap-3 font-semibold md:text-lg">
                <Icon className="text-primary h-6 w-6 transition-transform group-hover:scale-110" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
