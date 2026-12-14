import Image from "next/image";
import type { PortfolioEntry } from "@/data/portfolio";

export function EntryList({ entries }: { entries: PortfolioEntry[] }) {
  return (
    <ul className="space-y-10 sm:space-y-12">
      {entries.map((entry) => (
        <li key={entry.title} className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-8 lg:grid-cols-[0.8fr_1.2fr_1fr]">
          <div className="text-muted sm:col-span-2 lg:col-span-1">
            <p className="text-base">{entry.dates}</p>
            {entry.category && <p className="mt-1 text-sm text-muted/80">{entry.category}</p>}
          </div>
          <div>
            <h2 className="text-lg font-medium">
              <a href={entry.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                {entry.title}
              </a>
            </h2>
            <p className="mt-1.5 max-w-sm text-base leading-relaxed text-muted">{entry.description}</p>
          </div>
          <a
            href={entry.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${entry.title} (opens in a new tab)`}
            className="group relative block aspect-video overflow-hidden rounded-sm bg-white/5"
          >
            <Image
              src={entry.image}
              alt={entry.imageAlt}
              fill
              sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-[filter] duration-200 group-hover:brightness-80 motion-reduce:transition-none"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
