import type { Metadata } from "next";
import { EntryList } from "@/components/entry-list";
import { random } from "@/data/portfolio";

export const metadata: Metadata = { title: "Random" };

export default function RandomPage() {
  return <EntryList entries={random} />;
}
