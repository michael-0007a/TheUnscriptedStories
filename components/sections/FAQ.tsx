import data from "@/content/site.json";

export function FAQ() {
  const content = data.faq;
  return (
    <section
      id={"faq"}
      className={
        "py-20 md:py-28 px-6 sm:px-10 md:px-16 bg-[#0a0a0a] border-t border-white/10"
      }
    >
      <div className={"max-w-4xl mx-auto"}>
        <h2
          className={
            "text-xs tracking-[0.3em] uppercase text-white/70 mb-10 md:mb-14"
          }
        >
          {content.eyebrow}
        </h2>
        <div className={"space-y-0 divide-y divide-white/10"}>
          {content.questions.map((item) => (
            <details className={item.className} key={item.id}>
              <summary
                className={
                  "flex items-center justify-between cursor-pointer list-none"
                }
              >
                <span
                  className={
                    "text-lg sm:text-xl md:text-2xl font-display font-normal pr-6"
                  }
                >
                  {item.question}
                </span>
                <span
                  className={
                    "text-white/50 text-2xl leading-none flex-shrink-0 transition-transform group-open:rotate-45"
                  }
                >
                  {"+"}
                </span>
              </summary>
              <p
                className={
                  "text-white/70 font-light leading-relaxed mt-4 text-sm sm:text-base max-w-2xl"
                }
              >
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
