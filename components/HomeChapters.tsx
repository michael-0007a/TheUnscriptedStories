import Image from "next/image";
import Link from "next/link";
import content from "@/content/home.json";
import { AboutFeature } from "./AboutFeature";

export function HomeAbout() {
  return (
    <AboutFeature
      headingLevel="h2"
      label={content.about.eyebrow}
      heading={`${content.about.title} ${content.about.accent}`}
      lead={content.about.description}
      image={content.about.image}
      link={{ href: "/about", label: "Meet the people behind the camera" }}
    />
  );
}
export function HomeExperience() {
  const { experience } = content;
  return (
    <section
      className="home-experience section-gap band"
      aria-labelledby="home-experience-title"
    >
      <div className="content-shell method-split">
        <div className="method-photo frame">
          <div className="fill-box">
            <Image
              src={experience.image.src}
              alt={experience.image.alt}
              fill
              sizes="(min-width: 960px) 40vw, 100vw"
            />
          </div>
        </div>
        <div className="method-copy">
          <p className="about-label">[{experience.eyebrow}]</p>
          <h2 id="home-experience-title">
            {experience.title} {experience.accent}
          </h2>
          <Link href="/experience" className="text-link">
            Explore the full experience
          </Link>
          <ol className="steps">
            {experience.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
              </li>
            ))}
          </ol>
          <div className="home-experience-note">
            <Link href="/contact" className="brand-button">
              Start with a conversation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
