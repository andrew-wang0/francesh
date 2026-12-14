import Image from "next/image";
import { PiFileText, PiLinkedinLogo } from "react-icons/pi";
import { profile } from "@/data/portfolio";

export function SiteHeader() {
  return (
    <header className="relative isolate h-[33dvh] w-full overflow-hidden">
      <Image
        src="/images/header-space.jpg"
        alt="Sunrise over the Earth's horizon from space"
        fill
        priority
        draggable={false}
        sizes="100vw"
        className="pointer-events-none -z-20 object-cover object-[50%_55%] select-none"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-transparent from-25% to-background" />
      <div className="absolute top-6 right-6 flex items-center gap-5 text-foreground [&_a]:rounded-sm [&_a]:outline-offset-2 [&_a]:transition-colors [&_a]:duration-200 [&_a:hover]:text-muted-foreground [&_a:focus-visible]:text-muted-foreground">
        <a href="/resume" target="_blank" rel="noopener noreferrer" aria-label="Resume (opens in a new tab)">
          <PiFileText aria-hidden="true" className="size-7 sm:size-9" />
        </a>
        <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
          <PiLinkedinLogo aria-hidden="true" className="size-7 sm:size-9" />
        </a>
      </div>
      <div className="absolute inset-x-0 bottom-0.5 mx-auto max-w-6xl px-6">
        <h1 className="text-5xl font-semibold sm:text-6xl lg:text-7xl">
          {profile.name}
        </h1>
      </div>
    </header>
  );
}
