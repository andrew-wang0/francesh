"use client";

import { motion, MotionConfig } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavigationItem = { id: string; label: string; href: string };

export function Navigation({ items }: { items: NavigationItem[] }) {
  const pathname = usePathname();
  const activeHref = items.find(
    (item) => pathname === item.href || pathname.startsWith(`/${item.id}/`),
  )?.href;

  return (
    <MotionConfig reducedMotion="user">
      <nav aria-label="Main navigation" className="flex gap-4 border-b border-muted">
        {items.map(({ label, href }) => (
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
