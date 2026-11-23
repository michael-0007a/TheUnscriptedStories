import Image from "next/image";
import data from "@/content/site.json";
import Link from "next/link";
import { Icon } from "@/components/Icon";

export function Hero() {
  const content = data.hero;
  return (
    <section id="home" className="mosaic-hero" aria-labelledby="hero-title">
      <div className="mosaic-grid">
        {content.grid.map((image, i) => (
          <figure
            key={image.src}
            className="mosaic-tile"
            style={{ "--i": i } as React.CSSProperties}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={1080}
              height={1350}
              sizes="(min-width: 700px) 17vw, 34vw"
              fetchPriority={i < 3 ? "high" : undefined}
              loading="eager"
            />
          </figure>
        ))}
      </div>
      <div className="mosaic-intro content-shell">
        <h1 id="hero-title" className="mosaic-title">
          <span>{content.title}</span> <em>{content.accent}</em>
        </h1>
        <div className="mosaic-copy">
          <p>{content.description}</p>
          <div className="hero-actions">
            <Link href="/stories" className="brand-button">
              {content.linkLabel}
              <Icon name="arrow-up-right" />
            </Link>
            <Link href="/contact" className="text-link">
              {content.inquiryLabel}
              <Icon name="arrow-up-right" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
