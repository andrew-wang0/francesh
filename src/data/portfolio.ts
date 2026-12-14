import type { StaticImageData } from "next/image";
import studio from "../../public/images/studio.jpg";
import architecture from "../../public/images/architecture.jpg";
import coast from "../../public/images/coast.jpg";
import landscape from "../../public/images/landscape.jpg";
import studioSpace from "../../public/images/galleries/studio-space.jpg";
import studioWorkplace from "../../public/images/galleries/studio-workplace.jpg";
import studioDetails from "../../public/images/galleries/studio-details.jpg";
import studioCoffee from "../../public/images/galleries/studio-coffee.jpg";
import randomLake from "../../public/images/galleries/random-lake.jpg";
import randomOcean from "../../public/images/galleries/random-ocean.jpg";
import randomHills from "../../public/images/galleries/random-hills.jpg";
import randomForest from "../../public/images/galleries/random-forest.jpg";

export type PortfolioMedia = {
  src: StaticImageData;
  alt: string;
};

export type PortfolioEntry = {
  id: string;
  title: string;
  description: string;
  dates: string;
  category?: string;
  image: string;
  imageAlt: string;
} & (
  | { href: string; media?: never }
  | { href?: never; media: PortfolioMedia[] }
);

export function getEntryHref(entry: PortfolioEntry, section: PortfolioSection) {
  return entry.href ?? `/${section}/${entry.id}`;
}

export const profile = {
  name: "Frances Hsueh",
  introduction: "Curious about people, thoughtful design, and making everyday things a little better.",
  linkedinUrl: "https://www.linkedin.com/in/frances-hsueh-060666210/",
};

// All entries are placeholders. Replace these with Frances's experience and interests.
export const experience: PortfolioEntry[] = [
  {
    id: "studio-north",
    title: "Ket Rocket Project",
    description: "Exploring new ways to bring people and ideas together through thoughtful digital experiences.",
    dates: "2026 — Present",
    category: "Full-time",
    image: "/images/studio.jpg",
    imageAlt: "Sunlit workspace with tall windows and a shared table",
    media: [
      { src: studio, alt: "A shared studio table beside floor-to-ceiling windows" },
      { src: studioSpace, alt: "A studio corridor lined with glass-walled rooms" },
      { src: architecture, alt: "Angular architecture against a pale sky" },
      { src: studioWorkplace, alt: "A bright workspace arranged for collaboration" },
      { src: studioDetails, alt: "A black desk lamp against a pale green wall" },
      { src: studioCoffee, alt: "A cup of coffee during a break from work" },
    ],
  },
  {
    id: "fieldwork-collective",
    title: "Fieldwork Collective",
    description: "Turning research and early concepts into useful, approachable products.",
    dates: "2025 — 2026",
    category: "Internship",
    image: "/images/architecture.jpg",
    imageAlt: "Geometric details of contemporary architecture",
    href: "https://example.com",
  },
  {
    id: "everyday-objects",
    title: "Everyday Objects",
    description: "A small exploration of the objects, spaces, and details that shape our daily routines.",
    dates: "2024 — 2025",
    category: "Independent project",
    image: "/images/objects.jpg",
    imageAlt: "White vases with flowering branches on a wooden table",
    href: "https://example.com",
  },
];

export const random: PortfolioEntry[] = [
  {
    id: "somewhere-along-the-way",
    title: "Somewhere Along the Way",
    description: "A growing collection of photographs from slow walks and little detours.",
    dates: "2026",
    category: "Photography",
    image: "/images/coast.jpg",
    imageAlt: "Ocean waves rolling onto a sandy beach at sunset",
    media: [
      { src: coast, alt: "Waves reaching a sandy beach at sunset" },
      { src: randomLake, alt: "Mountain scenery reflected in a still lake" },
      { src: randomOcean, alt: "Waves moving across a blue ocean" },
      { src: landscape, alt: "A mountain valley framed by evergreens" },
      { src: randomHills, alt: "The sun setting over layers of distant mountain ridges" },
      { src: randomForest, alt: "Sunlight falling through a dense green forest" },
    ],
  },
  {
    id: "notes-from-the-weekend",
    title: "Notes from the Weekend",
    description: "Small experiments, new recipes, and things made just for the fun of it.",
    dates: "2025",
    category: "Personal collection",
    image: "/images/coffee.jpg",
    imageAlt: "Coffee brewing equipment on a cafe counter",
    href: "https://example.com",
  },
];

// Adding a section here creates its navigation tab and listing route.
// Entries with media create gallery routes at /{section.id}/{entry.id}.
export const sections = [
  { id: "experience", label: "Experience", href: "/", entries: experience },
  { id: "random", label: "Random", href: "/random", entries: random },
] as const;

export type PortfolioSection = (typeof sections)[number]["id"];
