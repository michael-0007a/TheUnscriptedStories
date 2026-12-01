import { getImageProps } from "next/image";
import { GalleryViewer } from "@/components/GalleryViewer";

export type GalleryItem = {
  id: string;
  image: { src: string; alt: string; width: string; height: string };
  blur?: string;
};
type Chapter = { title?: string; line?: string; images: GalleryItem[] };

/** Photo grids, optionally in titled chapters, rendered on the server as plain <img>s; one viewer steps through every photo in order. */
export function Gallery({ chapters }: { chapters: Chapter[] }) {
  const images = chapters.flatMap((chapter) => chapter.images);
  // Where each chapter starts in the flat list, so a tile knows its viewer index.
  const starts = chapters.map((_, i) =>
    chapters.slice(0, i).reduce((n, c) => n + c.images.length, 0),
  );
  return (
    <GalleryViewer photos={images.map((item) => item.image)}>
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
              const wide = Number(item.image.width) > Number(item.image.height);
              const { props } = getImageProps({
                src: item.image.src,
                alt: item.image.alt,
                width: Number(item.image.width),
                height: Number(item.image.height),
                sizes: wide
                  ? "(min-width: 1440px) 720px, (min-width: 900px) 50vw, 100vw"
                  : "(min-width: 1440px) 360px, (min-width: 900px) 25vw, 50vw",
              });
              return (
                <button
                  key={item.id}
                  type="button"
                  data-index={starts[c] + i}
                  className={`gallery-tile${wide ? " is-wide" : ""}`}
                  aria-label={`View photograph: ${item.image.alt}`}
                >
                  {/* The 12px preview as a plain background, softened by the browser's upscale; the photo covers it once loaded. */}
                  <img
                    {...props}
                    style={
                      item.blur
                        ? {
                            ...props.style,
                            backgroundImage: `url(${item.blur})`,
                            backgroundSize: "cover",
                          }
                        : props.style
                    }
                  />
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </GalleryViewer>
  );
}
