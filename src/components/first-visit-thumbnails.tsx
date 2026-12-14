"use client";

import { useEffect, useState, type ReactNode } from "react";

export function FirstVisitThumbnails({ section, children }: { section: string; children: ReactNode }) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    try {
      const key = `portfolio:visited:${section}`;
      if (!localStorage.getItem(key)) {
        setPulse(true);
        localStorage.setItem(key, "1");
      }
    } catch {
      // Browsing still works when storage is unavailable.
    }
  }, [section]);

  return (
    <div className={pulse ? "[&_a[data-thumbnail]]:motion-safe:animate-pulse [&_a[data-thumbnail]]:motion-safe:[animation-iteration-count:2]!" : undefined}>
      {children}
    </div>
  );
}
