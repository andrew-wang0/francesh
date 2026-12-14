import type { StaticImageData } from "next/image";
import coast from "../../public/images/coast.jpg";
import landscape from "../../public/images/landscape.jpg";
import ketThumbnail from "../../public/images/ket-rocket/0.jpg";
import ket1622 from "../../public/images/ket-rocket/10.jpg";
import ket1626 from "../../public/images/ket-rocket/9.jpg";
import ket2425 from "../../public/images/ket-rocket/5.jpg";
import ket2690 from "../../public/images/ket-rocket/8.jpg";
import ket3107 from "../../public/images/ket-rocket/7.jpg";
import ket3109 from "../../public/images/ket-rocket/6.jpg";
import ket3116 from "../../public/images/ket-rocket/4.jpg";
import ket3892 from "../../public/images/ket-rocket/2.jpg";
import ket3893 from "../../public/images/ket-rocket/1.jpg";
import ket5075 from "../../public/images/ket-rocket/11.jpg";
import ket7628 from "../../public/images/ket-rocket/3.jpg";
import nasa0 from "../../public/images/nasa-internship/0.jpg";
import nasa1 from "../../public/images/nasa-internship/1.jpg";
import nasa2 from "../../public/images/nasa-internship/2.jpg";
import nasa3 from "../../public/images/nasa-internship/3.jpg";
import nasa4 from "../../public/images/nasa-internship/4.jpg";
import nasa5 from "../../public/images/nasa-internship/5.jpg";
import nasa6 from "../../public/images/nasa-internship/6.jpg";
import nasa7 from "../../public/images/nasa-internship/7.jpg";
import nasa8 from "../../public/images/nasa-internship/8.jpg";
import solar0 from "../../public/images/uci-solar-car/0.png";
import uci0 from "../../public/images/uci-rocket-project/0.jpg";
import uci1 from "../../public/images/uci-rocket-project/1.jpg";
import uci2 from "../../public/images/uci-rocket-project/2.jpg";
import uci3 from "../../public/images/uci-rocket-project/3.jpg";
import uci4 from "../../public/images/uci-rocket-project/4.jpg";
import uci5 from "../../public/images/uci-rocket-project/5.jpg";
import uci6 from "../../public/images/uci-rocket-project/6.jpg";
import uci7 from "../../public/images/uci-rocket-project/7.jpg";
import uci8 from "../../public/images/uci-rocket-project/8.jpg";
import uci9 from "../../public/images/uci-rocket-project/9.jpg";
import uci10 from "../../public/images/uci-rocket-project/10.jpg";
import uci11 from "../../public/images/uci-rocket-project/11.jpg";
import uci12 from "../../public/images/uci-rocket-project/12.jpg";
import uci13 from "../../public/images/uci-rocket-project/13.jpg";
import uci14 from "../../public/images/uci-rocket-project/14.jpg";
import uci15 from "../../public/images/uci-rocket-project/15.jpg";
import uci16 from "../../public/images/uci-rocket-project/16.jpg";
import randomLake from "../../public/images/galleries/random-lake.jpg";
import randomOcean from "../../public/images/galleries/random-ocean.jpg";
import randomHills from "../../public/images/galleries/random-hills.jpg";
import randomForest from "../../public/images/galleries/random-forest.jpg";

export type PortfolioMedia =
  | { src: StaticImageData; alt: string }
  | { src: string; alt: string };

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
    id: "ket-rocket-project",
    title: "Ket Rocket Project",
    description: "Exploring new ways to bring people and ideas together through thoughtful digital experiences.",
    dates: "2026 — Present",
    category: "Individual Project",
    image: "/images/ket-rocket/thumbnail.png",
    imageAlt: "Rocket project equipment at an outdoor test site",
    media: [
      { src: ketThumbnail, alt: "Rocket project equipment at an outdoor test site" },
      { src: ket3893, alt: "Team members with rocket test equipment outdoors" },
      { src: ket3892, alt: "Circular metal rocket component on a test stand" },
      { src: ket7628, alt: "Machined metal rocket components on a workbench" },
      { src: ket3116, alt: "A metal component mounted in a testing machine" },
      { src: ket2425, alt: "Wired electronics laid out on a work surface" },
      { src: ket3109, alt: "Working on a circuit with connected wires" },
      { src: ket3107, alt: "Electronics connected to a bench power supply" },
      { src: ket2690, alt: "A black support frame on a workbench" },
      { src: ket1626, alt: "Close-up of a round machined metal component" },
      { src: ket1622, alt: "A metal tubing assembly laid out on the floor" },
      { src: ket5075, alt: "Laptop showing project information at a test site" },
      { src: "/images/ket-rocket/12.mp4", alt: "Ket Rocket Project video" },
      { src: "/images/ket-rocket/13.mp4", alt: "Ket Rocket Project test video" },
    ],
  },
  {
    id: "nasa-internship",
    title: "NASA Internship",
    description: "Photos from my NASA internship.",
    dates: "2026",
    category: "Internship",
    image: "/images/nasa-internship/thumbnail.svg",
    imageAlt: "NASA logo",
    media: [
      { src: nasa0, alt: "A group of people gathered around a table" },
      { src: nasa1, alt: "A large domed building under a blue sky" },
      { src: nasa2, alt: "An outdoor engineering test apparatus" },
      { src: nasa3, alt: "Electronics mounted on a wheeled test platform" },
      { src: nasa4, alt: "A large research facility viewed from the road" },
      { src: nasa5, alt: "An outdoor robotic structure" },
      { src: nasa6, alt: "A small rover at an outdoor test site" },
      { src: nasa7, alt: "A model illuminated in a blue-lit test apparatus" },
      { src: nasa8, alt: "A model and green lines illuminated in a blue-lit test apparatus" },
    ],
  },
  {
    id: "uci-rocket-project",
    title: "UCI Rocket Project",
    description: "Photos and videos from UCI Rocket Project.",
    dates: "2024 — 2025",
    category: "Collegiate Project",
    image: "/images/uci-rocket-project/0.jpg",
    imageAlt: "A rocket engine firing with a blue flame",
    media: [
      { src: uci0, alt: "A rocket engine firing with a blue flame" },
      { src: uci1, alt: "Rocket equipment at an outdoor test site at night" },
      { src: uci2, alt: "Team members working around a rocket at night" },
      { src: uci3, alt: "A rocket and team members at an outdoor test site" },
      { src: uci4, alt: "A rocket component on a test stand" },
      { src: uci5, alt: "UCI Rocket Project team posing for a group photo" },
      { src: uci6, alt: "Rocket hardware on a test stand at night" },
      { src: uci7, alt: "Team members working near a rocket releasing vapor" },
      { src: uci8, alt: "Team members and rocket equipment in a hangar filled with vapor" },
      { src: uci9, alt: "Two team members inspecting rocket equipment at night" },
      { src: uci10, alt: "A person working with electronics at night" },
      { src: uci11, alt: "Team members around rocket equipment at a nighttime test site" },
      { src: uci12, alt: "Team members at an outdoor event" },
      { src: uci13, alt: "Rocket test with flames at an outdoor site" },
      { src: uci14, alt: "Rocket equipment at an outdoor test site" },
      { src: uci15, alt: "Team members sitting together outdoors" },
      { src: uci16, alt: "A rocket on a launch stand outdoors" },
      { src: "/images/uci-rocket-project/17.mp4", alt: "UCI Rocket Project video" },
      { src: "/images/uci-rocket-project/18.mp4", alt: "UCI Rocket Project test video" },
    ],
  },
  {
    id: "uci-solar-car",
    title: "UCI Solar Car",
    description: "A project with UCI Solar Car.",
    dates: "2024 — 2025",
    category: "Collegiate Project",
    image: "/images/uci-solar-car/thumbnail.png",
    imageAlt: "UCI Solar Car thumbnail",
    media: [
      { src: solar0, alt: "Structural analysis of a solar car chassis" },
    ],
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
