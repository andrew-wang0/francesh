import { EntryList } from "@/components/entry-list";
import { random } from "@/data/portfolio";

export default function RandomPage() {
  return <EntryList entries={random} section="random" />;
}
