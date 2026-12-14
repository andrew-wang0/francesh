"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Experience", href: "/" },
  { label: "Random", href: "/random" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="mb-10 flex gap-7 border-b border-white/15">
      {links.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          className={`-mb-px border-b-2 pb-3 text-base transition-colors ${
            pathname === href
              ? "border-foreground text-foreground"
              : "border-transparent text-muted hover:text-foreground"
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
