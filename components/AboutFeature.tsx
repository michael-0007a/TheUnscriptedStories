import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { RevealWords } from "@/components/RevealWords";
import { InkCursor } from "@/components/InkCursor";

/** Full-bleed portrait behind a left text column, with words rising on scroll. */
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
  noteLabel: string;
  notes: string[];
  image: { src: string; alt: string };
  link?: { href: string; label: string };
}) {
  return (
    <section className="about-feature">
      <div className="about-feature-media">
        <div className="about-feature-frame">
          {/* next/image "fill" needs a relative/absolute parent; the frame is sticky. */}
          <div style={{ position: "absolute", inset: 0 }}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="100vw"
              loading={headingLevel === "h1" ? "eager" : "lazy"}
            />
          </div>
          <InkCursor />
        </div>
      </div>
      <div className="about-feature-body content-shell">
        <div className="about-feature-text">
          <p className="about-label">{label}</p>
          <RevealWords
            as={headingLevel}
            text={heading}
            className="about-lead"
          />
          <RevealWords text={lead} className="about-lead about-lead-soft" />
          <p className="about-label about-label-notes">{noteLabel}</p>
          {notes.map((note) => (
            <p key={note} className="about-note">
              {note}
            </p>
          ))}
          {link && (
            <Link className="text-link" href={link.href}>
              {link.label} <Icon name="arrow-up-right" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
