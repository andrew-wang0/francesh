import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Navigation } from "@/components/navigation";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/data/portfolio";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: { default: "Frances Hsueh", template: "%s | Frances Hsueh" },
  description: "The personal portfolio of Frances Hsueh. Experience, interests, and things made along the way.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="font-sans antialiased">
        <a href="#main-content" className="sr-only z-50 rounded bg-background px-4 py-2 focus:not-sr-only focus:absolute focus:top-4 focus:left-4">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="mx-auto max-w-6xl px-6 pt-5 pb-8 sm:px-8">
          <p className="mb-9 max-w-2xl text-lg leading-relaxed text-muted">{profile.introduction}</p>
          <Navigation />
          {children}
          <footer className="mt-12 border-t border-white/15 pt-5 text-right text-sm text-muted">
            {profile.name}
          </footer>
        </main>
      </body>
    </html>
  );
}
