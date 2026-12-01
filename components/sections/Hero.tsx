import Image from "next/image";
import data from "@/content/site.json";
import Link from "next/link";
import { HeroIntro } from "@/components/HeroIntro";

/** Ledge hero: six frames laid out like a contact sheet, the headline resting beneath. */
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
              sizes="(min-width: 960px) 17vw, 34vw"
              fetchPriority={i < 3 ? "high" : undefined}
              loading="eager"
            />
          </figure>
        ))}
        <HeroIntro />
      </div>
      <div className="mosaic-intro content-shell">
        <h1 id="hero-title" className="mosaic-title">
          {content.title} {content.accent}
        </h1>
        <div className="mosaic-copy">
          <p className="lead">{content.description}</p>
          <div className="hero-actions">
            <Link href="/stories" className="brand-button">
              {content.linkLabel}
            </Link>
            <Link href="/contact" className="text-link">
              {content.inquiryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
