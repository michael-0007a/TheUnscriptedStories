import Link from "next/link";
import content from "@/content/home.json";
import data from "@/content/site.json";
import { BotanicalArt } from "./BotanicalArt";

export function HomeAbout() {
  return (
    <section
      className="home-about content-shell section-space"
      aria-labelledby="home-about-title"
    >
      <div className="home-about-photo">
        <img
          src={data.director.image.src}
          alt={data.director.image.alt}
          width={1080}
          height={720}
          loading="lazy"
        />
        <span>{content.about.caption}</span>
      </div>
      <div className="home-editorial-copy">
        <p className="eyebrow">{content.about.eyebrow}</p>
        <h2 id="home-about-title">
          {content.about.title}
          <em>{content.about.accent}</em>
        </h2>
        <p>{content.about.description}</p>
        <p>{content.about.detail}</p>
        <Link className="text-link" href="/about">
          Meet the people behind the camera <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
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
            Explore the full experience ↗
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
            Start with a conversation <span aria-hidden="true">↗</span>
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
          More about working together ↗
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
