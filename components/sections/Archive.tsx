import Link from "next/link";
import data from "@/content/site.json";
import { Gallery } from "@/components/Gallery";
import { Icon } from "@/components/Icon";

export function Archive({ preview = false }: { preview?: boolean }) {
  return (
    <section
      id="work"
      className="archive-section section-space"
      aria-label="Project archive"
    >
      <div className="content-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The photo journal</p>
            <h2>
              Found moments.
              <br />
              <em>Forever feelings.</em>
            </h2>
          </div>
          <p className="gallery-instruction">
            A closer look at life, just as it happened.
            <br />
            Tap a photograph to see the whole frame.
          </p>
        </div>
        <Gallery
          images={
            preview ? data.archive.images.slice(0, 4) : data.archive.images
          }
        />
        {preview && (
          <Link href="/stories#work" className="archive-more text-link">
            See the full journal <Icon name="arrow-up-right" />
          </Link>
        )}
      </div>
    </section>
  );
}
