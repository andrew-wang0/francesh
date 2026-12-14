import Image from "next/image";
import { profile } from "@/data/portfolio";

export function SiteHeader() {
  return (
    <header className="relative isolate h-[34svh] min-h-72 max-h-[30rem] overflow-hidden">
      <Image
        src="/images/landscape.jpg"
        alt="Mountain ridges and a green valley under a cloudy blue sky"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[50%_55%]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-black/10 via-background/15 to-background" />
      <a
        href={profile.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn (opens in a new tab)"
        className="absolute top-5 right-5 rounded-sm bg-background/60 p-2.5 text-foreground transition-colors hover:bg-background sm:top-6 sm:right-6"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-6">
          <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8V14.1c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.73H9.53V9.2h2.83v1.3h.04c.39-.75 1.36-1.54 2.79-1.54 2.99 0 3.56 1.97 3.56 4.53v5.26Z" />
        </svg>
      </a>
      <div className="absolute inset-x-0 bottom-2 mx-auto max-w-6xl px-6 sm:px-8">
        <h1 className="text-5xl leading-tight font-semibold tracking-[-0.045em] sm:text-6xl lg:text-7xl">
          {profile.name}
        </h1>
      </div>
    </header>
  );
}
