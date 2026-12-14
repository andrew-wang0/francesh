import { notFound } from "next/navigation";
import { EntryDetail } from "@/components/entry-detail";
import { experience } from "@/data/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return experience.filter((entry) => entry.media).map((entry) => ({ id: entry.id }));
}

export default async function ExperienceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entry = experience.find((entry) => entry.id === id);
  if (!entry?.media) notFound();

  return <EntryDetail entry={entry} section="experience" />;
}
