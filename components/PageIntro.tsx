/** Banner opening for inner pages: the head large, its one line beneath, the first section in view. */
export function PageIntro({
  title,
  accent,
  description,
}: {
  eyebrow?: string;
  title: string;
  accent: string;
  description: string;
}) {
  return (
    <header className="page-intro">
      <div className="content-shell page-intro-grid">
        <h1>
          {title}
          <br />
          {accent}
        </h1>
        <p className="lead">{description}</p>
      </div>
    </header>
  );
}
