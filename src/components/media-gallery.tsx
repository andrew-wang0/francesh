"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PiCaretLeft, PiCaretRight, PiX } from "react-icons/pi";
import type { PortfolioMedia } from "@/data/portfolio";

export function MediaGallery({ title, media }: { title: string; media: PortfolioMedia[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected !== null && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selected]);

  useEffect(() => {
    if (selected === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [selected !== null]);

  const item = selected === null ? null : media[selected];
  const buttonClass = "flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <>
      <div aria-label={`${title} media gallery`} className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {media.map((item, index) => (
          <figure key={typeof item.src === "string" ? item.src : item.src.src} className="mb-6 break-inside-avoid-column">
            {typeof item.src === "string" ? (
              <video src={item.src} aria-label={item.alt} autoPlay loop muted playsInline controls preload="metadata" className="h-auto w-full rounded-xs" />
            ) : (
              <button type="button" onClick={() => setSelected(index)} aria-label={`Enlarge image: ${item.alt}`} className="block w-full cursor-zoom-in rounded-xs">
                <Image src={item.src} alt={item.alt} placeholder="blur" sizes="(min-width: 1152px) 352px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full rounded-xs" />
              </button>
            )}
          </figure>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        aria-label={`${title} media viewer`}
        onClose={() => setSelected(null)}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onKeyDown={(event) => {
          if (event.target instanceof HTMLVideoElement) return;
          if (event.key === "ArrowLeft") setSelected((current) => current === null ? null : Math.max(0, current - 1));
          if (event.key === "ArrowRight") setSelected((current) => current === null ? null : Math.min(media.length - 1, current + 1));
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-4 text-white backdrop:bg-black/75 sm:p-6"
      >
        {item && selected !== null && (
          <div className="flex h-full w-full items-center justify-center gap-2 sm:gap-4">
            <p aria-live="polite" className="absolute top-6 left-1/2 -translate-x-1/2 text-sm text-white">
              {selected + 1} / {media.length}
            </p>
            <button type="button" aria-label="Close media viewer" onClick={() => dialogRef.current?.close()} className={`${buttonClass} absolute top-4 right-4 z-10`}>
              <PiX size={22} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Previous media" disabled={selected === 0} onClick={() => setSelected(selected - 1)} className={buttonClass}>
              <PiCaretLeft size={24} aria-hidden="true" />
            </button>
            <div className="flex min-w-0 flex-1 items-center justify-center">
              {typeof item.src === "string" ? (
                <video key={item.src} src={item.src} aria-label={item.alt} autoPlay loop muted playsInline controls className="max-h-[80dvh] max-w-full rounded-xs" />
              ) : (
                <Image src={item.src} alt={item.alt} sizes="100vw" className="h-auto max-h-[80dvh] w-auto max-w-full rounded-xs object-contain" />
              )}
            </div>
            <button type="button" aria-label="Next media" disabled={selected === media.length - 1} onClick={() => setSelected(selected + 1)} className={buttonClass}>
              <PiCaretRight size={24} aria-hidden="true" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
