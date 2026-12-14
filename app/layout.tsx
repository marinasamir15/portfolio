import type { Metadata } from "next";
import { profile } from "@/lib/data";
import "./globals.css";

const title = `${profile.fullName} | ${profile.role}`;
const description = `Portfolio of ${profile.fullName}, a software engineer focused on frontend development with Next.js and React.js.`;

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: profile.fullName, url: profile.github }],
  openGraph: { title, description, type: "website", locale: "en_US" },
};

// Runs before paint so a saved light theme doesn't flash dark first.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch{}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark antialiased" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
