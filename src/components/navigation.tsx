"use client";

import { motion, MotionConfig } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Experience", href: "/" },
  { label: "Random", href: "/random" },
];

export function Navigation() {
  const pathname = usePathname();
  const activeHref = pathname === "/random" || pathname.startsWith("/random/") ? "/random" : "/";

  return (
    <MotionConfig reducedMotion="user">
      <nav aria-label="Main navigation" className="flex gap-4 border-b border-muted">
        {links.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={activeHref === href ? "page" : undefined}
            className={`relative p-2 text-lg -outline-offset-2 transition-colors ${
              activeHref === href
                ? "text-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            {label}
            {activeHref === href && (
              <motion.span
                aria-hidden="true"
                layoutId="navigation-underline"
                className="absolute inset-x-0 -bottom-px h-[3px] rounded-t-full bg-foreground"
                transition={{ type: "spring", duration: 0.25, bounce: 0.1 }}
              />
            )}
          </Link>
        ))}
      </nav>
    </MotionConfig>
  );
}
