"use client";

import { useEffect, useState, type ReactNode } from "react";

const storageKey = "portfolio:opened-entry";

export function EntryClickHint({ children }: { children: ReactNode }) {
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    try {
      setShowHint(!sessionStorage.getItem(storageKey));
    } catch {
      setShowHint(true);
    }
  }, []);

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    if (!(event.target instanceof Element) || !event.target.closest("a[data-entry-link]")) return;

    setShowHint(false);
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch {
      // Browsing remains available if session storage is blocked.
    }
  }

  return (
    <div onClickCapture={handleClick} className={showHint ? undefined : "[&_[data-click-hint]]:hidden"}>
      {children}
    </div>
  );
}
