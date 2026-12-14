import Image from "next/image";
import type { PortfolioEntry } from "@/data/portfolio";

export function EntryList({ entries }: { entries: PortfolioEntry[] }) {
  return (
    <ul className="space-y-8">
      {entries.map((entry) => (
        <li key={entry.title} className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="hidden text-muted-foreground lg:block">
            <p className="text-base">{entry.dates}</p>
            {entry.category && <p className="text-sm text-muted-foreground/75">{entry.category}</p>}
          </div>
          <div className="order-2 min-w-0 sm:order-1">
            <div className="text-sm text-muted-foreground lg:hidden">
              <p>{entry.dates}</p>
              {entry.category && <p className="text-muted-foreground/75">{entry.category}</p>}
            </div>
            <h2 className="text-lg font-normal">
              <a href={entry.href} target="_blank" rel="noopener noreferrer" className="relative inline-block underline-offset-2 after:absolute after:bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-150 hover:after:scale-x-100 motion-reduce:after:transition-none">
                {entry.title}
              </a>
            </h2>
            <p className="text-base leading-tight text-pretty text-muted-foreground">{entry.description}</p>
          </div>
          <a
            href={entry.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${entry.title} (opens in a new tab)`}
            className="group relative order-1 block aspect-video w-full overflow-hidden rounded-xs sm:order-2"
          >
            <Image
              src={entry.image}
              alt={entry.imageAlt}
              fill
              sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-center transition-[filter] duration-200 ease-in-out group-hover:brightness-75 motion-reduce:transition-none"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
