"use client";

import { useEffect, useRef, useState } from "react";

type GalleryItem = {
  id: string;
  image: { src: string; alt: string; width: string; height: string };
};

export function Gallery({ images }: { images: GalleryItem[] }) {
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
      <div className="photo-grid">
        {images.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className="gallery-tile"
            aria-label={`View photograph: ${item.image.alt}`}
            onClick={(event) => {
              opener.current = event.currentTarget;
              setSelected(index);
            }}
          >
            <img
              src={item.image.src}
              alt={item.image.alt}
              width={item.image.width}
              height={item.image.height}
              loading="lazy"
              decoding="async"
            />
            <span className="gallery-tile-hint" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
              <span>↗</span>
            </span>
          </button>
        ))}
      </div>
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
                Close ×
              </button>
            </div>
            <img
              className="lightbox-photo"
              src={images[selected].image.src}
              alt={images[selected].image.alt}
            />
            <div className="lightbox-bottom">
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={() => move(-1)}
              >
                ←
              </button>
              <p>{images[selected].image.alt}</p>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={() => move(1)}
              >
                →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
