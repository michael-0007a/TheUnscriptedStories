import data from "@/content/site.json";

/** Rows: the head on the left, the questions as native disclosures on the right. */
export function FAQ() {
  const content = data.faq;
  return (
    <section id="faq" className="faq section-gap">
      <div className="content-shell rows-split">
        <h2>{content.eyebrow}</h2>
        <div className="faq-list">
          {content.questions.map((item) => (
            <details key={item.id}>
              <summary>
                {item.question}
                <span className="faq-sign" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
