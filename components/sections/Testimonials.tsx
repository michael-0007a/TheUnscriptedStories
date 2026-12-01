import data from "@/content/site.json";

// Content stores straight quotes and a leading dash; the page sets curly quotes and a bare name.
const unquote = (text: string) => text.replace(/^"|"$/g, "");
const undash = (text: string) => text.replace(/^[—–-]\s*/, "");

/** Grid of quotes: the first set large across the width, the rest in a row of three. */
export function Testimonials() {
  const [lead, ...rest] = data.testimonials.testimonials;
  return (
    <section
      className="testimonials section-gap band"
      aria-label="Client testimonials"
    >
      <div className="content-shell">
        <h2>{data.testimonials.eyebrow}</h2>
        <figure className="quote-lead">
          <blockquote>
            <p>“{unquote(lead.quote)}”</p>
          </blockquote>
          <figcaption>{undash(lead.attribution)}</figcaption>
        </figure>
        <div className="quote-grid">
          {rest.map((item) => (
            <figure key={item.id}>
              <blockquote>
                <p>“{unquote(item.quote)}”</p>
              </blockquote>
              <figcaption>{undash(item.attribution)}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
