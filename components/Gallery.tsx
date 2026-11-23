"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";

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
      <div className="photo-grid-wrap">
        <div className="photo-grid">
          {images.map((item, index) => (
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
                sizes={
                  Number(item.image.width) > Number(item.image.height)
                    ? "(min-width: 900px) 50vw, 100vw"
                    : "(min-width: 900px) 25vw, 50vw"
                }
              />
              <span className="gallery-tile-hint" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
                <span>
                  <Icon name="arrow-up-right" />
                </span>
              </span>
            </button>
          ))}
        </div>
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
                Close <Icon name="close" />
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
