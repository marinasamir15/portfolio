import { cacheLife } from "next/cache";
import { navItems, profile } from "@/lib/data";
import { Logo, SocialLinks } from "./ui";

async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="bg-background/80 relative w-full overflow-hidden border-t py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 text-center md:grid-cols-2 md:text-left lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="mb-10 flex justify-center md:justify-start">
              <Logo className="text-2xl sm:text-3xl" />
            </div>
            <p className="text-4xl font-light tracking-tight sm:text-6xl lg:text-7xl">
              Let&apos;s build <br />
              <span className="text-muted-foreground font-serif italic">
                something <span className="text-primary">great.</span>
              </span>
            </p>
            <SocialLinks className="mt-10 justify-center md:justify-start" showPhone />
          </div>
          <nav aria-label="Footer">
            <h2 className="text-muted-foreground mb-6 text-sm font-semibold tracking-widest uppercase">Navigation</h2>
            <ul className="space-y-4">
              {navItems.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="group hover:text-primary relative inline-block text-lg font-medium transition-colors">
                    {label}
                    <span className="bg-primary absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="text-muted-foreground mt-20 border-t pt-8 text-center text-sm font-medium sm:text-left">
          © <Year /> {profile.fullName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
