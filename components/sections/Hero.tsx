import data from "@/content/site.json";
import { GrowingVine } from "@/components/GrowingVine";
import Link from "next/link";

export function Hero() {
  const content = data.hero;
  return (
    <section id="home" className="editorial-hero">
      <img
        className="hero-landscape"
        src={content.image.src}
        alt={content.image.alt}
        width={content.image.width}
        height={content.image.height}
        fetchPriority="high"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-topline hero-fade">
        <span>{content.eyebrow}</span>
        <span>{content.note}</span>
      </div>
      <GrowingVine className="hero-botanical-left" />
      <GrowingVine className="hero-botanical-right" />
      <GrowingVine className="hero-botanical-lower-right" />
      <GrowingVine className="hero-botanical-upper-left" />
      <div className="hero-center">
        <p className="hero-prelude hero-fade">{content.caption}</p>
        <h1 className="hero-title">
          <span>{content.title}</span>
          <em>{content.accent}</em>
        </h1>
        <p className="hero-intro hero-fade">{content.description}</p>
        <div className="hero-actions hero-fade">
          <Link href="/stories" className="brand-button">
            {content.linkLabel}
            <span aria-hidden="true">↗</span>
          </Link>
          <Link href="/contact" className="text-link">
            {content.inquiryLabel}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <div className="hero-bottomline">
        <span className="hero-edition">{content.edition}</span>
        <a className="hero-scroll" href="#philosophy">
          <span className="scroll-line" />
          <span>{content.label}</span>
          <span aria-hidden="true">↓</span>
        </a>
        <span className="hero-signoff">{content.signoff}</span>
      </div>
    </section>
  );
}

