import { BotanicalArt } from "@/components/BotanicalArt";

export function PageIntro({
  eyebrow,
  title,
  accent,
  description,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
}) {
  return (
    <header className="page-intro content-shell">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>
          {title}
          <em>{accent}</em>
        </h1>
        <p className="page-description">{description}</p>
      </div>
      <BotanicalArt className="page-intro-art" />
    </header>
  );
}
