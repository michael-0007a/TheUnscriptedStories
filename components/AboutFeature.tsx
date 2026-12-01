import Image from "next/image";
import Link from "next/link";

/** Full-bleed photograph with the words set over its dark side, the old site's mood kept. */
export function AboutFeature({
  headingLevel,
  label,
  heading,
  lead,
  noteLabel,
  notes,
  image,
  link,
}: {
  headingLevel: "h1" | "h2";
  label: string;
  heading: string;
  lead: string;
  noteLabel?: string;
  notes?: string[];
  image: { src: string; alt: string };
  link?: { href: string; label: string };
}) {
  const Heading = headingLevel;
  const NoteHeading = headingLevel === "h1" ? "h2" : "h3"; // one level under the heading, never skipping
  const isHero = headingLevel === "h1";
  return (
    <section className={`about-feature${isHero ? " is-hero" : ""}`}>
      <div className="about-feature-media">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          loading={isHero ? "eager" : "lazy"}
          fetchPriority={isHero ? "high" : undefined}
        />
      </div>
      <div className="content-shell about-feature-body">
        <div className="about-feature-text">
          <p className="about-label">[{label}]</p>
          <Heading className="about-lead">{heading}</Heading>
          <p className="about-lead-soft">{lead}</p>
          {noteLabel && notes && (
            <div className="about-notes">
              <NoteHeading className="about-label">[{noteLabel}]</NoteHeading>
              {notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          )}
          {link && (
            <Link className="text-link" href={link.href}>
              {link.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
