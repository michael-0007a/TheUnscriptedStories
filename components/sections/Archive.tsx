import Link from "next/link";
import data from "@/content/site.json";
import blur from "@/content/blur.json";
import { Gallery, type GalleryItem } from "@/components/Gallery";

const byId = new Map(data.archive.images.map((item) => [item.id, item]));
// Server side, so only the placeholders a page shows are sent to the browser.
const pick = (ids: string[]): GalleryItem[] =>
  ids.map((id) => {
    const item = byId.get(id)!;
    return { ...item, blur: (blur as Record<string, string>)[item.image.src] };
  });

/** The photo journal: the day in four chapters on /stories, twelve frames of it on home. */
export function Archive({ preview = false }: { preview?: boolean }) {
  const chapters = preview
    ? [{ images: pick(data.archive.homePreview) }]
    : data.archive.chapters.map((chapter) => ({
        title: chapter.title,
        line: chapter.line,
        images: pick(chapter.ids),
      }));
  return (
    <section
      id="work"
      className="archive-section section-gap"
      aria-label="Project archive"
    >
      <div className="content-shell">
        <div className="head-split">
          <h2>The photo journal</h2>
          <div>
            <p className="lead">
              {preview
                ? "One day, from the veil to the last dance."
                : "Found moments. Forever feelings."}
            </p>
            {!preview && (
              <p className="gallery-instruction">
                Tap a photograph to see the whole frame.
              </p>
            )}
          </div>
        </div>
        <Gallery chapters={chapters} />
        {preview && (
          <Link href="/stories#work" className="archive-more text-link">
            See the full journal
          </Link>
        )}
      </div>
    </section>
  );
}
