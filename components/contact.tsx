// import { MapPin } from "lucide-react";
// import { profile } from "@/lib/data";
import { ContactForm } from "./contact-form";
import { Reveal } from "./motion";
import { Eyebrow, SocialLinks } from "./ui";

export function Contact() {
  return (
    <section id="contact" className="relative flex w-full scroll-mt-24 flex-col overflow-hidden px-6 pt-10 pb-16">
      <div className="bg-primary/20 pointer-events-none absolute top-1/2 left-0 h-125 w-125 -translate-y-1/2 rounded-full opacity-40 blur-[150px] md:h-100 md:w-100" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-16 lg:flex-row">
        <Reveal className="flex w-full flex-col items-center text-center lg:w-5/12 lg:items-start lg:text-left">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-7xl">
            Let&apos;s Work
            <span className="text-primary block pb-2">Together.</span>
          </h2>
          <p className="text-muted-foreground mt-8 max-w-md text-lg leading-relaxed font-light">
            Have a project in mind or want to discuss a role? I&apos;d love to hear about it.
          </p>
          {/* <p className="text-muted-foreground mt-4 flex items-center gap-2"> */}
            {/* <MapPin aria-hidden className="text-primary size-5" /> */}
            {/* {profile.location} */}
          {/* </p> */}
          <SocialLinks className="mt-8" showPhone />
        </Reveal>
        <Reveal className="w-full lg:w-7/12" delay={0.1}>
          <div className="bg-card/40 rounded-[2rem] border p-8 shadow-2xl backdrop-blur-xl md:p-12">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
