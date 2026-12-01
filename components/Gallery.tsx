"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";

export type GalleryItem = {
  id: string;
  image: { src: string; alt: string; width: string; height: string };
  blur?: string;
};
type Chapter = { title?: string; line?: string; images: GalleryItem[] };

/** Photo grids, optionally in titled chapters; one viewer steps through every photo in order. */
export function Gallery({ chapters }: { chapters: Chapter[] }) {
  const images = chapters.flatMap((chapter) => chapter.images);
  // Where each chapter starts in the flat list, so a tile knows its viewer index.
  const starts = chapters.map((_, i) =>
    chapters.slice(0, i).reduce((n, c) => n + c.images.length, 0),
  );
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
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
      index === null ? null : (index + delta + images.length) % images.length,
    );
  return (
    <>
      {chapters.map((chapter, c) => (
        <div className="photo-grid-wrap" key={chapter.title ?? c}>
          {chapter.title && (
            <div className="gallery-chapter">
              <h3>{chapter.title}</h3>
              {chapter.line && <p>{chapter.line}</p>}
            </div>
          )}
          <div className="photo-grid">
            {chapter.images.map((item, i) => {
              const index = starts[c] + i;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`gallery-tile${Number(item.image.width) > Number(item.image.height) ? " is-wide" : ""}`}
                  aria-label={`View photograph: ${item.image.alt}`}
                  onClick={(event) => {
                    opener.current = event.currentTarget;
                    setSelected(index);
                  }}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={Number(item.image.width)}
                    height={Number(item.image.height)}
                    // The 12px preview as a plain background: the browser's upscale softens it, without
                    // next/image's SVG blur filter, which cost ~300ms of main thread across 51 tiles on phones.
                    style={
                      item.blur
                        ? { backgroundImage: `url(${item.blur})`, backgroundSize: "cover" }
                        : undefined
                    }
                    sizes={
                      Number(item.image.width) > Number(item.image.height)
                        ? "(min-width: 1440px) 720px, (min-width: 900px) 50vw, 100vw"
                        : "(min-width: 1440px) 360px, (min-width: 900px) 25vw, 50vw"
                    }
                  />
                </button>
              );
            })}
          </div>
        </div>
      ))}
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
        {selected !== null && (
          <div className="lightbox-content">
            <div className="lightbox-toolbar">
              <span>
                {selected + 1} / {images.length}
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
              src={images[selected].image.src}
              alt={images[selected].image.alt}
              width={Number(images[selected].image.width)}
              height={Number(images[selected].image.height)}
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
              <p>{images[selected].image.alt}</p>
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
    </>
  );
}
