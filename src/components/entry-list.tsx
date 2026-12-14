import Image from "next/image";
import Link from "next/link";
import { PiHandPointing } from "react-icons/pi";
import { EntryClickHint } from "@/components/entry-click-hint";
import { getEntryHref, type PortfolioEntry, type PortfolioSection } from "@/data/portfolio";

export function EntryList({ entries, section }: { entries: PortfolioEntry[]; section: PortfolioSection }) {
  return (
    <EntryClickHint key={section}>
    <ul className="space-y-8">
      {entries.map((entry) => {
        const href = getEntryHref(entry, section);
        const external = Boolean(entry.href);

        return (
          <li key={entry.id} className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-[0.65fr_1.25fr_1.1fr]">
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
                <Link data-entry-link href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="relative inline-block underline-offset-2 after:absolute after:bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-150 hover:after:scale-x-100 motion-reduce:after:transition-none">
                  {entry.title}
                </Link>
              </h2>
              <p className="text-base leading-tight text-pretty text-muted-foreground">
                {entry.description}
                {entry.descriptionNote && <><br /><em>{entry.descriptionNote}</em></>}
              </p>
            </div>
            <Link
              data-entry-link
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={`View ${entry.title}${external ? " (opens in a new tab)" : ""}`}
              className="group relative order-1 block aspect-video w-full overflow-hidden rounded-xs sm:order-2"
            >
              <Image
                src={entry.image}
                alt={entry.imageAlt}
                fill
                sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-center transition-[filter] duration-200 ease-in-out group-hover:brightness-75 motion-reduce:transition-none"
              />
              <span data-click-hint aria-hidden="true" className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-xs bg-black/80 px-3 py-1.5 text-sm font-medium text-white shadow-lg motion-safe:animate-pulse">
                <PiHandPointing className="size-4" />
                Click
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
    </EntryClickHint>
  );
}
