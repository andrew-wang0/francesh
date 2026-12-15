import type { StaticImageData } from "next/image";
import ket1622 from "../../public/images/ket-rocket/10.jpg";
import ket1626 from "../../public/images/ket-rocket/9.jpg";
import ket2425 from "../../public/images/ket-rocket/5.jpg";
import ket2690 from "../../public/images/ket-rocket/8.jpg";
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
import solarThumbnail from "../../public/images/uci-solar-car/thumbnail.png";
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

import arm0 from "../../public/images/rocket-arm-wrestling-device/0.jpg";
import arm1 from "../../public/images/rocket-arm-wrestling-device/1.jpg";
import grinder0 from "../../public/images/3-roll-grinder/0.jpg";
import grinder1 from "../../public/images/3-roll-grinder/1.jpg";
import grinder2 from "../../public/images/3-roll-grinder/2.jpg";
import grinder3 from "../../public/images/3-roll-grinder/3.jpg";
import launcher0 from "../../public/images/fruit-launcher/0.jpg";
import launcher1 from "../../public/images/fruit-launcher/1.jpg";

export type PortfolioMedia =
  | { src: StaticImageData; alt: string }
  | { src: string; alt: string; width: number; height: number };

export type PortfolioEntry = {
  id: string;
  title: string;
  description: string;
  website?: string;
  metrics?: string[];
  descriptionNote?: string;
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
  introduction: "Mechanical engineer on a quest to do great work. Currently at University of California.",
  linkedinUrl: "https://www.linkedin.com/in/frances-hsueh-060666210/",
};

// All entries are placeholders. Replace these with Frances's experience and interests.
export const experience: PortfolioEntry[] = [
  {
    id: "ket-rocket-project",
    title: '"Ket" Rocket Project',
    description: "Built a liquid ethanol gaseous oxygen rocket engine.",
    metrics: ["89 N thrust", ".01 psi/min leak rate", "5 static fires", "18 cold flows"],
    descriptionNote: "In honor of Charles (Ket)tering.",
    dates: "2024 — Present",
    category: "Individual Project",
    image: "/images/ket-rocket/thumbnail.png",
    imageAlt: "Rocket project equipment at an outdoor test site",
    media: [
      { src: "/images/ket-rocket/12.mp4", alt: "Ket Rocket Project video", width: 9, height: 16 },
      { src: "/images/ket-rocket/15.mp4", alt: "Ket Rocket Project video", width: 9, height: 16 },
      { src: ket3892, alt: "Circular metal rocket component on a test stand" },
      { src: ket1622, alt: "A metal tubing assembly laid out on the floor" },
      { src: ket7628, alt: "Machined metal rocket components on a workbench" },
      { src: ket3116, alt: "A metal component mounted in a testing machine" },
      { src: ket3893, alt: "Team members with rocket test equipment outdoors" },
      { src: ket3109, alt: "Working on a circuit with connected wires" },
      { src: "/images/ket-rocket/13.mp4", alt: "Ket Rocket Project servo video", width: 9, height: 16 },
      { src: ket2690, alt: "A black support frame on a workbench" },
      { src: ket1626, alt: "Close-up of a round machined metal component" },
      { src: "/images/ket-rocket/14.mp4", alt: "Ket Rocket Project video", width: 9, height: 16 },
      { src: ket5075, alt: "Laptop showing project information at a test site" },
      { src: "/images/ket-rocket/16.mp4", alt: "Ket Rocket Project video", width: 9, height: 16 },
      { src: ket2425, alt: "Wired electronics laid out on a work surface" },
    ],
  },
  {
    id: "nasa-internship",
    title: "NASA Ames Research Center",
    description: "Created Python programs and aided test campaigns for NASA rotorcrafts.",
    metrics: ["87% reduction in airfoil simulation post processing time", "33% reduction in rotorcraft test personnel", "11% reduction in rotor test operation time"],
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
    website: "https://www.rocket.eng.uci.edu/liquids/",
    description: "Designed test systems for UCI's Rocket Project.",
    metrics: ["4% flight mass reduction", "43% test time reduction", "2800 °C ignition temperature", "100% ignition success"],
    dates: "2024 — 2025",
    category: "Collegiate Project",
    image: "/images/uci-rocket-project/0.jpg",
    imageAlt: "A rocket engine firing with a blue flame",
    media: [
      { src: uci0, alt: "A rocket engine firing with a blue flame" },
      { src: "/images/uci-rocket-project/17.mp4", alt: "UCI Rocket Project video", width: 9, height: 16 },
      { src: uci2, alt: "Team members working around a rocket at night" },
      { src: uci3, alt: "A rocket and team members at an outdoor test site" },
      { src: uci4, alt: "A rocket component on a test stand" },
      { src: "/images/uci-rocket-project/18.mp4", alt: "UCI Rocket Project test video", width: 9, height: 16 },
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
      { src: uci1, alt: "Rocket equipment at an outdoor test site at night" },
      { src: uci5, alt: "UCI Rocket Project team posing for a group photo" },
    ],
  },
  {
    id: "uci-solar-car",
    title: "UCI Solar Car",
    website: "https://ucisolarcar.org/",
    description: "Simulated stress and impact tests on UCI Solar Car chassis to pass ASC regulations.",
    metrics: ["100% Ascii regulations passed", "1.5% Weight reduction"],
    dates: "2024",
    category: "Collegiate Project",
    image: "/images/uci-solar-car/thumbnail.png",
    imageAlt: "UCI Solar Car thumbnail",
    media: [
      { src: solarThumbnail, alt: "UCI Solar Car" },
      { src: solar0, alt: "Structural analysis of a solar car chassis" },
    ],
  },
];

export const random: PortfolioEntry[] = [
  {
    id: "rocket-arm-wrestling-device",
    title: "Rocket Arm Wrestling Device",
    description: "Created a device to arm wrestle solid motor rockets.",
    dates: "2021",
    category: "Individual Project",
    image: "/images/rocket-arm-wrestling-device/0.jpg",
    imageAlt: "Rocket arm wrestling device being tested outdoors",
    media: [
      { src: arm0, alt: "A person testing a rocket arm wrestling device outdoors" },
      { src: arm1, alt: "A person standing beside an arm wrestling device outdoors" },
    ],
  },
  {
    id: "3-roll-grinder",
    title: "3 Roll Grinder",
    description: "Built a heating/cooling system to increase mechanical lifespan and applicability.",
    dates: "2025",
    category: "Individual Project",
    image: "/images/3-roll-grinder/0.jpg",
    imageAlt: "Three-roll grinder on a workbench",
    media: [
      { src: grinder0, alt: "Three-roll grinder on a workbench" },
      { src: grinder1, alt: "Three-roll grinder next to a container on a workbench" },
      { src: grinder2, alt: "An electric motor installed in a grinder" },
      { src: grinder3, alt: "Close-up of the grinder's motor and pulley" },
    ],
  },
  {
    id: "fruit-launcher",
    title: "Fruit Launching Trebuchet",
    description: "Built a trebuchet to launch watermelons and other fruits.",
    dates: "2021",
    category: "Individual Project",
    image: "/images/fruit-launcher/0.jpg",
    imageAlt: "A fruit launcher outdoors",
    media: [
      { src: launcher0, alt: "A fruit launcher standing in a parking lot" },
      { src: launcher1, alt: "Two people working on a wooden launcher outdoors" },
    ],
  },
];

// Adding a section here creates its navigation tab and listing route.
// Entries with media create gallery routes at /{section.id}/{entry.id}.
export const sections = [
  { id: "experience", label: "Experience", href: "/", entries: experience },
  { id: "random", label: "Random", href: "/random", entries: random },
] as const;

export type PortfolioSection = (typeof sections)[number]["id"];
