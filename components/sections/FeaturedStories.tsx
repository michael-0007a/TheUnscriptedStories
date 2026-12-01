import Image from "next/image";
import data from "@/content/site.json";

/** Two stories, each a photograph on seven columns beside its words; the second mirrors once. */
export function FeaturedStories() {
  const content = data.featuredStories;
  return (
    <section id="featured" className="featured-stories" aria-labelledby="featured-title">
      <div className="content-shell">
        <h2 id="featured-title" className="visually-hidden">
          {content.eyebrow}
        </h2>
        {content.stories.map((item, i) => (
          <article id={item.id} className="feature-block" key={item.id}>
            <div className="feature-image frame">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={Number(item.image.width)}
                height={Number(item.image.height)}
                sizes="(min-width: 960px) 55vw, 100vw"
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
              />
            </div>
            <div className="feature-text">
              <h3>{item.title}</h3>
              <p className="feature-place">{item.location}</p>
              <p>{item.description}</p>
              <a href={item.href} className="text-link">
                {item.linkLabel}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
