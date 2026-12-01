"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";

type Photo = { src: string; alt: string; width: string; height: string };

/** The only part of the gallery that runs in the browser: taps on the server-rendered tiles open a full-frame viewer. */
export function GalleryViewer({
  photos,
  children,
}: {
  photos: Photo[];
  children: React.ReactNode;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const open = selected !== null;
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => {
      dialog.current?.close();
      document.body.style.overflow = previous;
      opener.current?.focus({ preventScroll: true });
    };
  }, [open]);
  const move = (delta: number) =>
    setSelected((index) =>
      index === null ? null : (index + delta + photos.length) % photos.length,
    );
  const photo = selected === null ? null : photos[selected];
  return (
    <div
      // One listener for every tile; each tile is a real <button> carrying its viewer index.
      onClick={(event) => {
        const tile = (event.target as HTMLElement).closest<HTMLElement>(
          "[data-index]",
        );
        if (!tile) return;
        opener.current = tile;
        setSelected(Number(tile.dataset.index));
      }}
    >
      {children}
      <dialog
        ref={dialog}
        className="image-lightbox"
        aria-label="Photograph viewer"
        onCancel={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
        }}
      >
        {photo && (
          <div className="lightbox-content">
            <div className="lightbox-toolbar">
              <span>
                {selected! + 1} / {photos.length}
              </span>
              <button
                type="button"
                autoFocus
                aria-label="Close photograph"
                onClick={() => setSelected(null)}
              >
                <Icon name="close" />
              </button>
            </div>
            <Image
              className="lightbox-photo"
              src={photo.src}
              alt={photo.alt}
              width={Number(photo.width)}
              height={Number(photo.height)}
              sizes="100vw"
              loading="eager"
            />
            <div className="lightbox-bottom">
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={() => move(-1)}
              >
                <Icon name="arrow-left" />
              </button>
              <p>{photo.alt}</p>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={() => move(1)}
              >
                <Icon name="arrow-right" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
