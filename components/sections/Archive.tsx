import Link from "next/link";
import data from "@/content/site.json";
import { Gallery } from "@/components/Gallery";

export function Archive({ preview = false }: { preview?: boolean }) {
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
            <p className="lead">Found moments. Forever feelings.</p>
            <p className="gallery-instruction">
              A closer look at life, just as it happened. Tap a photograph to
              see the whole frame.
            </p>
          </div>
        </div>
        <Gallery
          images={
            preview ? data.archive.images.slice(0, 4) : data.archive.images
          }
        />
        {preview && (
          <Link href="/stories#work" className="archive-more text-link">
            See the full journal
          </Link>
        )}
      </div>
    </section>
  );
}
