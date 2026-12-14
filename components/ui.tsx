import { BriefcaseBusiness, CodeXml, Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { profile } from "@/lib/data";

const letterHover = [
  "group-hover:-translate-y-1.5 group-hover:-rotate-[4deg]",
  "group-hover:translate-y-1.5 group-hover:rotate-2",
  "group-hover:-translate-y-2 group-hover:-rotate-2",
  "group-hover:translate-y-1 group-hover:rotate-3",
];

export function Logo({ className = "text-xl" }: { className?: string }) {
  return (
    <a href="#" aria-label={`${profile.firstName}, back to top`} className="group relative z-20 flex items-center px-2 py-1">
      <span aria-hidden className={`flex items-end font-bold tracking-tight ${className}`}>
        {[...profile.firstName].map((letter, i) => (
          <span
            key={i}
            className={`group-hover:text-primary inline-block transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${letterHover[i % letterHover.length]}`}
          >
            {letter}
          </span>
        ))}
        <span className="text-primary inline-block transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-[1.8]">.</span>
      </span>
    </a>
  );
}

const socials = [
  { label: "GitHub", href: profile.github, Icon: CodeXml },
  { label: "LinkedIn", href: profile.linkedin, Icon: BriefcaseBusiness },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
];

const phoneLink = { label: `Call ${profile.phone}`, href: `tel:${profile.phone.replaceAll(" ", "")}`, Icon: Phone };

export function SocialLinks({ className = "", showPhone = false }: { className?: string; showPhone?: boolean }) {
  return (
    <div className={`flex gap-6 ${className}`}>
      {(showPhone ? [...socials, phoneLink] : socials).map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          title={label}
          aria-label={label}
          {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
          className="group hover:border-foreground relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border transition-colors"
        >
          <span className="bg-foreground absolute inset-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0" />
          <Icon aria-hidden className="group-hover:text-background relative z-10 h-5 w-5 transition-colors duration-300" />
        </a>
      ))}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="text-primary mb-4 inline-block text-sm font-semibold tracking-[0.2em] uppercase">{children}</span>;
}

export function SectionHeading({ eyebrow, title, accent, children }: { eyebrow: string; title: string; accent: string; children?: ReactNode }) {
  return (
    <div className="relative z-10 mb-12 flex flex-col items-center px-4 text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
        {title} <span className="text-primary">{accent}</span>
      </h2>
      {children && <p className="text-muted-foreground mt-4 max-w-2xl text-lg">{children}</p>}
    </div>
  );
}

export const buttonClass =
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg px-6 py-3 text-lg font-semibold whitespace-nowrap backdrop-blur-sm transition-all";
