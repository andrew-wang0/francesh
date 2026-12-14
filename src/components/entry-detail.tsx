import { GalleryReturn } from "@/components/gallery-return";
import { MediaGallery } from "@/components/media-gallery";
import type { PortfolioEntry, sections } from "@/data/portfolio";

export function EntryDetail({ entry, section }: { entry: PortfolioEntry; section: (typeof sections)[number] }) {
  return (
    <article className="space-y-8">
      <div className="space-y-3">
        <GalleryReturn href={section.href} label={section.label} />
        <h2 className="text-3xl font-semibold">{entry.title}</h2>
      </div>
      <MediaGallery title={entry.title} media={entry.media ?? []} />
    </article>
  );
}
