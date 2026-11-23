import Image from "next/image";
import Link from "next/link";
import data from "@/content/site.json";
import { Icon } from "@/components/Icon";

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
          Explore the stories <Icon name="arrow-up-right" />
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
              <Image
                src={story.image.src}
                alt={story.image.alt}
                width={Number(story.image.width)}
                height={Number(story.image.height)}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            <div className="story-preview-caption">
              <div>
                <p className="eyebrow">{story.location}</p>
                <h3>{story.title}</h3>
              </div>
              <span aria-hidden="true">
                <Icon name="arrow-up-right" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
