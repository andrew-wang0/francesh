import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";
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
        className="absolute top-3 right-3 rounded-sm text-background transition-colors duration-200 hover:text-foreground focus-visible:text-foreground"
      >
        <FaLinkedin aria-hidden="true" className="size-7 sm:size-9" />
      </a>
      <div className="absolute inset-x-0 bottom-2 mx-auto max-w-6xl px-6 sm:px-8">
        <h1 className="text-5xl leading-tight font-semibold tracking-[-0.045em] sm:text-6xl lg:text-7xl">
          {profile.name}
        </h1>
      </div>
    </header>
  );
}
