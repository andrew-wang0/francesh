"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PiX } from "react-icons/pi";
import type { PortfolioMedia } from "@/data/portfolio";

const galleryQuery = "(min-width: 40rem)";
const largeGalleryQuery = "(min-width: 64rem)";

function subscribeToGalleryWidth(callback: () => void) {
  const query = window.matchMedia(galleryQuery);
  query.addEventListener("change", callback);
  const largeQuery = window.matchMedia(largeGalleryQuery);
  largeQuery.addEventListener("change", callback);
  return () => {
    query.removeEventListener("change", callback);
    largeQuery.removeEventListener("change", callback);
  };
}

export function MediaGallery({ title, media }: { title: string; media: PortfolioMedia[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const columnCount = useSyncExternalStore(
    subscribeToGalleryWidth,
    () => window.matchMedia(largeGalleryQuery).matches ? 3 : window.matchMedia(galleryQuery).matches ? 2 : 1,
    () => 1,
  );
  const canExpand = columnCount > 1;
  const columns = Array.from({ length: columnCount }, () => [] as { item: PortfolioMedia; index: number }[]);
  media.forEach((item, index) => columns[index % columnCount].push({ item, index }));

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
      <div aria-label={`${title} media gallery`} className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {columns.map((column, columnIndex) => (
          <div key={columnIndex} className="space-y-6">
            {column.map(({ item, index }) => {
              const image = typeof item.src === "string" ? null : (
                <Image src={item.src} alt={item.alt} placeholder="blur" sizes="(min-width: 1152px) 352px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full rounded-xs" />
              );

              return (
                <figure key={typeof item.src === "string" ? item.src : item.src.src}>
                  {"width" in item ? (
                    <video src={item.src} aria-label={item.alt} width={item.width} height={item.height} style={{ aspectRatio: `${item.width} / ${item.height}` }} autoPlay loop muted playsInline controls preload="metadata" className="h-auto w-full rounded-xs" />
                  ) : canExpand ? (
                    <button type="button" onClick={() => setSelected(index)} aria-label={`Enlarge image: ${item.alt}`} className="block w-full cursor-zoom-in rounded-xs">
                      {image}
                    </button>
                  ) : image}
                </figure>
              );
            })}
          </div>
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
          <div onClick={() => dialogRef.current?.close()} className="flex h-full w-full items-center justify-center gap-2 sm:gap-4">
            <button type="button" aria-label="Close media viewer" onClick={(event) => { event.stopPropagation(); dialogRef.current?.close(); }} className={`${buttonClass} absolute top-4 right-4 z-10`}>
              <PiX size={22} aria-hidden="true" />
            </button>
            <div className="flex min-w-0 flex-1 items-center justify-center">
              {typeof item.src === "string" ? (
                <video key={item.src} src={item.src} aria-label={item.alt} onClick={(event) => event.stopPropagation()} autoPlay loop muted playsInline controls className="max-h-[80dvh] max-w-full rounded-xs" />
              ) : (
                <Image src={item.src} alt={item.alt} onClick={(event) => event.stopPropagation()} sizes="100vw" className="h-auto max-h-[80dvh] w-auto max-w-full rounded-xs object-contain" />
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
