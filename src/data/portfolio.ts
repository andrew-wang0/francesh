export type PortfolioEntry = {
  title: string;
  description: string;
  dates: string;
  category?: string;
  image: string;
  imageAlt: string;
  href: string;
};

export const profile = {
  name: "Frances Hsueh",
  introduction: "Curious about people, thoughtful design, and making everyday things a little better.",
  // Replace with Frances's profile URL when available.
  linkedinUrl: "https://www.linkedin.com/",
};

// All entries are placeholders. Replace these with Frances's experience and interests.
export const experience: PortfolioEntry[] = [
  {
    title: "Studio North",
    description: "Exploring new ways to bring people and ideas together through thoughtful digital experiences.",
    dates: "2026 — Present",
    category: "Full-time",
    image: "/images/studio.jpg",
    imageAlt: "Sunlit workspace with tall windows and a shared table",
    href: "https://example.com",
  },
  {
    title: "Fieldwork Collective",
    description: "Turning research and early concepts into useful, approachable products.",
    dates: "2025 — 2026",
    category: "Internship",
    image: "/images/architecture.jpg",
    imageAlt: "Geometric details of contemporary architecture",
    href: "https://example.com",
  },
  {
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
    title: "Somewhere Along the Way",
    description: "A growing collection of photographs from slow walks and little detours.",
    dates: "2026",
    category: "Photography",
    image: "/images/coast.jpg",
    imageAlt: "Ocean waves rolling onto a sandy beach at sunset",
    href: "https://example.com",
  },
  {
    title: "Notes from the Weekend",
    description: "Small experiments, new recipes, and things made just for the fun of it.",
    dates: "2025",
    category: "Personal collection",
    image: "/images/coffee.jpg",
    imageAlt: "Coffee brewing equipment on a cafe counter",
    href: "https://example.com",
  },
];
