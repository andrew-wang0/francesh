import Image from "next/image";
import Link from "next/link";
import { PiArrowLeft } from "react-icons/pi";
import type { PortfolioEntry, sections } from "@/data/portfolio";

export function EntryDetail({ entry, section }: { entry: PortfolioEntry; section: (typeof sections)[number] }) {
  return (
    <article className="space-y-8">
      <Link href={section.href} className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
        <PiArrowLeft aria-hidden="true" />
        Return to {section.label}
      </Link>
      <h2 className="text-2xl font-semibold">{entry.title}</h2>
      <div aria-label={`${entry.title} media gallery`} className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {entry.media?.map((media) => (
          <figure key={typeof media.src === "string" ? media.src : media.src.src} className="mb-6 break-inside-avoid-column">
            {typeof media.src === "string" ? (
              <video src={media.src} aria-label={media.alt} autoPlay loop muted playsInline controls preload="metadata" className="h-auto w-full rounded-xs" />
            ) : (
              <Image
                src={media.src}
                alt={media.alt}
                placeholder="blur"
                sizes="(min-width: 1152px) 352px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full rounded-xs"
              />
            )}
          </figure>
        ))}
      </div>
    </article>
  );
}
