import Image from "next/image";
import Link from "next/link";
import data from "@/content/site.json";

/** Two stories as large frames, the place and title captioned beneath each. */
export function StoryPreview() {
  return (
    <section id="featured" className="story-preview section-gap">
      <div className="content-shell">
        <div className="head-split">
          <h2>A few stories we hold close</h2>
          <p className="lead">Big feelings. Little moments.</p>
        </div>
        <div className="story-preview-grid">
          {data.featuredStories.stories.map((story) => (
            <Link
              href={`/stories#${story.id}`}
              key={story.id}
              className="story-preview-card"
            >
              <div className="story-preview-image frame">
                <Image
                  src={story.image.src}
                  alt={story.image.alt}
                  width={Number(story.image.width)}
                  height={Number(story.image.height)}
                  sizes="(min-width: 960px) 40vw, 100vw"
                />
              </div>
              <div className="story-preview-caption">
                <h3>{story.title}</h3>
                <p>{story.location}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="brand-statement">
          <p>{data.marquee.text.trim()}</p>
          <Link className="text-link" href="/stories">
            Explore the stories
          </Link>
        </div>
      </div>
    </section>
  );
}
