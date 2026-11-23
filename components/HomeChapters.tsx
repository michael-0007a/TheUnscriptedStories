import Link from "next/link";
import content from "@/content/home.json";
import data from "@/content/site.json";
import { BotanicalArt } from "./BotanicalArt";
import { AboutFeature } from "./AboutFeature";
import { Icon } from "@/components/Icon";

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
  return (
    <section
      className="home-experience section-space"
      aria-labelledby="home-experience-title"
    >
      <div className="content-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{content.experience.eyebrow}</p>
            <h2 id="home-experience-title">
              {content.experience.title}
              <br />
              <em>{content.experience.accent}</em>
            </h2>
          </div>
          <Link href="/experience" className="text-link">
            Explore the full experience <Icon name="arrow-up-right" />
          </Link>
        </div>
        <div className="experience-preview-grid">
          {content.experience.steps.map((step, i) => (
            <article key={step.title}>
              <span className="chapter-number">0{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
        <div className="home-experience-note">
          <p>{content.experience.note}</p>
          <Link href="/contact" className="brand-button">
            Start with a conversation{" "}
            <span aria-hidden="true">
              <Icon name="arrow-up-right" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
export function HomeQuestions() {
  return (
    <section
      className="home-questions content-shell section-space"
      aria-labelledby="home-questions-title"
    >
      <div className="home-editorial-copy">
        <BotanicalArt variant="bloom" className="question-bloom" />
        <p className="eyebrow">Before we begin</p>
        <h2 id="home-questions-title">
          A little clarity.<em>A lot to look forward to.</em>
        </h2>
        <p>{content.questions.description}</p>
        <Link href="/experience#faq" className="text-link">
          More about working together <Icon name="arrow-up-right" />
        </Link>
      </div>
      <div className="home-question-list">
        {data.faq.questions.slice(0, 3).map((q) => (
          <details key={q.id}>
            <summary>
              {q.question}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{q.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
