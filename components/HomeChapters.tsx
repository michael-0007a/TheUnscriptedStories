import Image from "next/image";
import Link from "next/link";
import content from "@/content/home.json";
import data from "@/content/site.json";
import { AboutFeature } from "./AboutFeature";

export function HomeAbout() {
  return (
    <AboutFeature
      headingLevel="h2"
      label={content.about.eyebrow}
      heading={`${content.about.title} ${content.about.accent}`}
      lead={content.about.description}
      noteLabel={content.about.caption}
      notes={[content.about.detail]}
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
          <Image
            src={experience.image.src}
            alt={experience.image.alt}
            fill
            sizes="(min-width: 960px) 40vw, 100vw"
          />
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
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="home-experience-note">
            <p>{experience.note}</p>
            <Link href="/contact" className="brand-button">
              Start with a conversation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export function HomeQuestions() {
  return (
    <section
      className="home-questions section-gap"
      aria-labelledby="home-questions-title"
    >
      <div className="content-shell rows-split">
        <div className="home-editorial-copy">
          <h2 id="home-questions-title">
            A little clarity.
            <br />A lot to look forward to.
          </h2>
          <p>{content.questions.description}</p>
          <Link href="/experience#faq" className="text-link">
            More about working together
          </Link>
        </div>
        <div className="home-question-list faq-list">
          {data.faq.questions.slice(0, 3).map((q) => (
            <details key={q.id}>
              <summary>
                {q.question}
                <span className="faq-sign" aria-hidden="true" />
              </summary>
              <p>{q.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
