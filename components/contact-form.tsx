"use client";

import type { FormEvent } from "react";
import { profile } from "@/lib/data";

const field =
  "peer w-full border-b border-muted-foreground/30 bg-transparent py-4 text-xl font-light placeholder-transparent outline-none transition-all focus:border-primary";
const label =
  "pointer-events-none absolute -top-3.5 left-0 text-sm text-muted-foreground transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xl peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-primary";

export function ContactForm() {
  // There is no backend: submitting opens the visitor's email app with the message filled in.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={submit} className="flex w-full flex-col gap-10 pt-4">
      <div className="relative">
        <input id="name" name="name" type="text" required autoComplete="name" placeholder="Name" className={field} />
        <label htmlFor="name" className={label}>What is your name?</label>
      </div>
      <div className="relative">
        <input id="email" name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
        <label htmlFor="email" className={label}>Your email address</label>
      </div>
      <div className="relative mt-4">
        <textarea id="message" name="message" required rows={5} placeholder="Message" className={`${field} resize-none`} />
        <label htmlFor="message" className={label}>How can I help you?</label>
      </div>
      <div>
        <button
          type="submit"
          className="bg-foreground text-background hover:bg-primary hover:text-primary-foreground w-full cursor-pointer rounded-xl py-5 text-sm font-bold tracking-widest uppercase transition-colors"
        >
          Send Message
        </button>
        <p className="text-muted-foreground mt-3 text-center text-sm">Opens your email app with the message ready to send.</p>
      </div>
    </form>
  );
}
