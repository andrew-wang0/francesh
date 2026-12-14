import Image from "next/image";
import Link from "next/link";
import type { PortfolioEntry, PortfolioSection } from "@/data/portfolio";

export function EntryDetail({ entry, section }: { entry: PortfolioEntry; section: PortfolioSection }) {
  return (
    <article className="space-y-8">
      <div className="space-y-4">
        <Link href={section === "experience" ? "/" : "/random"} className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
          Back to {section === "experience" ? "Experience" : "Random"}
        </Link>
        <div>
          <p className="text-sm text-muted-foreground">
            {entry.dates}{entry.category && ` · ${entry.category}`}
          </p>
          <h2 className="mt-1 text-2xl font-normal">{entry.title}</h2>
          <p className="mt-2 max-w-2xl text-base text-pretty text-muted-foreground">{entry.description}</p>
        </div>
      </div>
      <div aria-label={`${entry.title} media gallery`} className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {entry.media?.map((media) => (
          <figure key={media.src.src} className="mb-6 break-inside-avoid-column">
            <Image
              src={media.src}
              alt={media.alt}
              placeholder="blur"
              sizes="(min-width: 1152px) 352px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="h-auto w-full rounded-xs"
            />
          </figure>
        ))}
      </div>
    </article>
  );
}
