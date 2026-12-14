"use client";

import Link from "next/link";
import { PiArrowLeft } from "react-icons/pi";
import { useEffect, useRef, useState } from "react";

export function GalleryReturn({ href, label }: { href: string; label: string }) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    const update = () => setShowBubble((linkRef.current?.getBoundingClientRect().bottom ?? 1) <= 0);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <Link ref={linkRef} href={href} className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
        <PiArrowLeft aria-hidden="true" />
        Return to {label}
      </Link>
      {showBubble && (
        <Link href={href} className="fixed top-4 left-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-muted bg-background px-4 py-2 text-sm text-foreground shadow-lg transition-colors hover:text-muted-foreground">
          <PiArrowLeft aria-hidden="true" />
          Return to {label}
        </Link>
      )}
    </>
  );
}
