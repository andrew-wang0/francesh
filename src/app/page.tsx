import { EntryList } from "@/components/entry-list";
import { experience } from "@/data/portfolio";

export default function ExperiencePage() {
  return <EntryList entries={experience} section="experience" />;
}
