import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Navigation } from "@/components/navigation";
import { SiteHeader } from "@/components/site-header";
import { profile, sections } from "@/data/portfolio";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "Frances Hsueh",
  description: "The personal portfolio of Frances Hsueh. Experience, interests, and things made along the way.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-dvh font-sans antialiased">
        <a href="#main-content" className="sr-only z-50 rounded bg-background px-4 py-2 focus:not-sr-only focus:absolute focus:top-4 focus:left-4">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="relative mx-auto max-w-6xl space-y-8 px-6 py-4">
          <p className="text-lg text-pretty">{profile.introduction}</p>
          <Navigation items={sections.map(({ id, label, href }) => ({ id, label, href }))} />
          {children}
          <hr className="mt-8 border-muted/50" />
          <footer className="mx-auto flex max-w-6xl justify-end px-6 py-2 text-muted-foreground/75">
            {profile.name}
          </footer>
        </main>
      </body>
    </html>
  );
}
