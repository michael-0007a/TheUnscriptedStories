import data from "@/content/site.json";
import { Text } from "@/components/Text";

export function Process() {
  const content = data.process;
  return (
    <section
      id={"method"}
      className={
        "py-20 md:py-28 px-6 sm:px-10 md:px-16 bg-dark border-t border-white/10"
      }
    >
      <div
        className={
          "max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24"
        }
      >
        <div className={"w-full lg:w-1/3"}>
          <h2
            className={"text-xs tracking-[0.3em] uppercase text-white/70 mb-4"}
          >
            {content.eyebrow}
          </h2>
          <h3
            className={
              "text-2xl sm:text-3xl md:text-5xl font-display font-normal mb-6"
            }
          >
            <Text value={content.heading} />
          </h3>
          <p
            className={
              "text-white/70 leading-relaxed text-base sm:text-lg font-light mb-8"
            }
          >
            {content.description}
          </p>
          <a
            href={content.href}
            className={
              "inline-block text-xs tracking-widest uppercase border-b border-white pb-1 hover:text-white/70 hover:border-white/50 transition-colors"
            }
          >
            {content.linkLabel}
          </a>
        </div>
        <div className={"w-full lg:w-2/3 space-y-8 md:space-y-12"}>
          {content.steps.map((item) => (
            <div className={item.className} key={item.id}>
              <span
                className={
                  "text-xl sm:text-2xl md:text-4xl font-display text-white/70 w-10"
                }
              >
                {item.number}
              </span>
              <div>
                <h4
                  className={
                    "text-xl sm:text-2xl md:text-3xl font-display font-normal text-white"
                  }
                >
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
