import Image from "next/image";
import data from "@/content/site.json";

export function FeaturedStories() {
  const content = data.featuredStories;
  return (
    <section
      id={"featured"}
      className={"py-20 md:py-28 px-6 sm:px-10 md:px-16 bg-[#0a0a0a]"}
    >
      <div className={"max-w-7xl mx-auto"}>
        <h2
          className={
            "text-xs tracking-[0.3em] uppercase text-white/70 mb-12 md:mb-16"
          }
        >
          {content.eyebrow}
        </h2>
        <div className={"flex flex-col gap-20 md:gap-28"}>
          {content.stories.map((item, i) => (
            <div id={item.id} className={item.className} key={item.id}>
              <div className={"w-full md:w-3/5 overflow-hidden group"}>
                <div
                  className={
                    "hover-img-wrapper h-[40vh] sm:h-[50vh] md:h-[70vh] w-full rounded-sm"
                  }
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    className="w-full h-full object-cover"
                    width={Number(item.image.width)}
                    height={Number(item.image.height)}
                    sizes="(min-width: 768px) 60vw, 100vw"
                    loading={i === 0 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : undefined}
                  />
                </div>
              </div>
              <div className={item.textClassName}>
                <h3
                  className={
                    "text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-normal mb-3"
                  }
                >
                  {item.title}
                </h3>
                <p
                  className={
                    "text-white/70 text-base sm:text-lg font-light mb-4 sm:mb-6"
                  }
                >
                  {item.location}
                </p>
                <p
                  className={
                    "text-white/80 font-light leading-relaxed mb-6 text-sm sm:text-base"
                  }
                >
                  {item.description}
                </p>
                <a
                  href={item.href}
                  className={
                    "inline-block text-xs tracking-widest uppercase border-b border-white pb-1 hover:text-white/70 hover:border-white/50 transition-colors"
                  }
                >
                  {item.linkLabel}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
