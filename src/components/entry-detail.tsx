import { GalleryReturn } from "@/components/gallery-return";
import { MediaGallery } from "@/components/media-gallery";
import type { PortfolioEntry, sections } from "@/data/portfolio";

export function EntryDetail({ entry, section }: { entry: PortfolioEntry; section: (typeof sections)[number] }) {
  return (
    <article className="space-y-8">
      <div className="space-y-3">
        <GalleryReturn href={section.href} label={section.label} />
        <h2 className="text-3xl font-semibold">{entry.title}</h2>
        {entry.metrics?.length ? (
          <section aria-labelledby={`${entry.id}-metrics`}>
            <h3 id={`${entry.id}-metrics`} className="text-xl font-medium">Metrics</h3>
            <ul className="mt-1 space-y-1">
              {entry.metrics.map((metric) => (
                <li key={metric} className="flex gap-2">
                  <span aria-hidden="true">-</span>
                  <span>{metric}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
      <MediaGallery title={entry.title} media={entry.media ?? []} />
    </article>
  );
}
