import data from "@/content/site.json";

export function Philosophy() {
  const content = data.philosophy;
  return (
    <section
      id={"philosophy"}
      className={
        "py-20 md:py-28 px-6 sm:px-10 md:px-16 flex flex-col justify-center bg-dark relative border-t border-white/10"
      }
    >
      <div
        className={
          "max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12"
        }
      >
        <div className={"md:col-span-4"}>
          <h2
            className={"text-xs tracking-[0.3em] uppercase text-white/70 mb-4"}
          >
            {content.eyebrow}
          </h2>
        </div>
        <div className={"md:col-span-8"}>
          <h3
            className={
              "reveal-text text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif italic leading-tight mb-6 md:mb-8"
            }
          >
            {content.heading}
          </h3>
          <p
            className={
              "text-lg sm:text-xl md:text-2xl text-white/70 font-light max-w-3xl leading-relaxed"
            }
          >
            {content.description}
          </p>
          <p
            className={
              "text-xl sm:text-2xl md:text-3xl text-white mt-8 md:mt-12 font-display uppercase tracking-widest"
            }
          >
            {content.description2}
          </p>
        </div>
      </div>
    </section>
  );
}
