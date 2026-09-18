import Link from "next/link";
import data from "@/content/site.json";

export function StoryPreview() {
  return (
    <section
      id="featured"
      className="section-space content-shell story-preview"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">A few stories we hold close</p>
          <h2>
            Big feelings.
            <br />
            <em>Little moments.</em>
          </h2>
        </div>
        <Link className="text-link" href="/stories">
          Explore the stories ↗
        </Link>
      </div>
      <div className="story-preview-grid">
        {data.featuredStories.stories.map((story) => (
          <Link
            href={`/stories#${story.id}`}
            key={story.id}
            className="story-preview-card"
          >
            <div className="story-preview-image">
              <img
                src={story.image.src}
                alt={story.image.alt}
                width={story.image.width}
                height={story.image.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="story-preview-caption">
              <div>
                <p className="eyebrow">{story.location}</p>
                <h3>{story.title}</h3>
              </div>
              <span aria-hidden="true">↗</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
