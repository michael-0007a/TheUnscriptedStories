import data from "@/content/site.json";
import { Text } from "@/components/Text";

/** Steps: the approach beside a real ordered list of what happens on the day. */
export function Process() {
  const content = data.process;
  return (
    <section id="method" className="process section-gap band">
      <div className="content-shell rows-split">
        <div className="process-copy">
          <h2>
            <Text value={content.heading} />
          </h2>
          <p>{content.description}</p>
          <a href={content.href} className="text-link">
            {content.linkLabel}
          </a>
        </div>
        <ol className="process-list">
          {content.steps.map((item) => (
            <li className="service-item" key={item.id}>
              <h3>{item.title}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
