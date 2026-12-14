import Image from "next/image";
import { FaFileAlt, FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/portfolio";

export function SiteHeader() {
  return (
    <header className="relative isolate h-[33dvh] w-full overflow-hidden">
      <Image
        src="/images/landscape.jpg"
        alt="Mountain ridges and a green valley under a cloudy blue sky"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[50%_55%]"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-transparent from-25% to-background" />
      <div className="absolute top-3 right-3 flex items-center gap-3 text-background [&_a]:rounded-sm [&_a]:outline-offset-2 [&_a]:transition-colors [&_a]:duration-200 [&_a:hover]:text-foreground [&_a:focus-visible]:text-foreground">
        <a href="/resume" target="_blank" rel="noopener noreferrer" aria-label="Resume (opens in a new tab)">
          <FaFileAlt aria-hidden="true" className="size-7 sm:size-9" />
        </a>
        <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
          <FaLinkedin aria-hidden="true" className="size-7 sm:size-9" />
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
