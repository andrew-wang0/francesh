import { notFound } from "next/navigation";
import { EntryDetail } from "@/components/entry-detail";
import { EntryList } from "@/components/entry-list";
import { sections } from "@/data/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return sections.flatMap((section) => [
    { path: section.href.split("/").filter(Boolean) },
    ...section.entries
      .filter((entry) => entry.media)
      .map((entry) => ({ path: [section.id, entry.id] })),
  ]);
}

export default async function PortfolioPage({ params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params;
  const listing = sections.find((section) => section.href === `/${path.join("/")}`);

  if (listing) {
    return <EntryList entries={listing.entries} section={listing.id} />;
  }

  if (path.length !== 2) notFound();

  const [sectionId, entryId] = path;
  const section = sections.find((section) => section.id === sectionId);
  const entry = section?.entries.find((entry) => entry.id === entryId);
  if (!section || !entry?.media) notFound();

  return <EntryDetail entry={entry} section={section} />;
}
