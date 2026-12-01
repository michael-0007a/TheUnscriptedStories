import data from "@/content/site.json";

/** Statement: the studio's one belief, set large, with how they work beside it. */
export function Philosophy() {
  const content = data.philosophy;
  return (
    <section id="philosophy" className="statement section-gap">
      <div className="content-shell statement-grid">
        <h2 className="statement-head">{content.heading}</h2>
        <div className="statement-body">
          <p className="lead">{content.description}</p>
          <p className="statement-coda">{content.description2}</p>
        </div>
      </div>
    </section>
  );
}
