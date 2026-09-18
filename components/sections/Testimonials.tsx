import data from "@/content/site.json";

export function Testimonials() {
  const content = data.testimonials;
  return (
    <section
      className={
        "py-20 md:py-28 px-6 sm:px-10 md:px-16 bg-[#0a0a0a] border-t border-white/10"
      }
      aria-label={"Client testimonials"}
    >
      <div className={"max-w-6xl mx-auto"}>
        <h2
          className={
            "text-xs tracking-[0.3em] uppercase text-white/70 mb-10 md:mb-14 text-center"
          }
        >
          {content.eyebrow}
        </h2>
        <div
          className={
            "grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 lg:gap-20"
          }
        >
          {content.testimonials.map((item) => (
            <blockquote className={item.className} key={item.id}>
              <svg
                className={
                  "w-8 h-8 md:w-10 md:h-10 mb-4 mx-auto md:mx-0 text-white/20"
                }
                fill={"currentColor"}
                viewBox={"0 0 24 24"}
                aria-hidden={"true"}
              >
                <path
                  d={
                    "M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"
                  }
                ></path>
              </svg>
              <p
                className={
                  "text-lg sm:text-xl md:text-2xl font-display font-normal text-white leading-relaxed mb-5"
                }
              >
                {item.quote}
              </p>
              <footer
                className={"text-xs tracking-[0.2em] uppercase text-white/70"}
              >
                {item.attribution}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
