import data from "@/content/site.json";
import { Text } from "@/components/Text";
import { BrandLogo } from "@/components/BrandLogo";

export function Director() {
  const content = data.director;
  return (
    <section
      id={"director"}
      className={
        "pt-8 md:pt-14 pb-20 md:pb-28 px-6 sm:px-10 md:px-16 bg-[#050505] border-t border-white/5"
      }
    >
      <div
        className={
          "max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 md:gap-14 items-center"
        }
      >
        <div className={"w-full lg:w-1/2 relative flex justify-center"}>
          <div
            className={
              "director-photo aspect-[3/4] w-full max-w-sm md:max-w-md overflow-hidden rounded-sm filter grayscale transition-all duration-1000 shadow-2xl"
            }
            tabIndex={0}
          >
            <img
              src={content.image.src}
              alt={content.image.alt}
              className={"w-full h-full object-cover scale-105"}
              data-speed={"0.9"}
              width={content.image.width}
              height={content.image.height}
              loading={"lazy"}
              decoding={"async"}
            />
          </div>
          <div
            className={
              "absolute -bottom-6 -right-2 md:right-4 w-32 h-32 md:w-40 md:h-40 border border-white/20 rounded-full backdrop-blur-sm bg-black/40"
            }
            aria-hidden={"true"}
          ></div>
        </div>
        <div className={"w-full lg:w-1/2 lg:pl-6"}>
          <h2
            className={
              "text-xs tracking-[0.3em] uppercase text-white/70 mb-4 md:mb-6"
            }
          >
            {content.eyebrow}
          </h2>
          <h3
            className={
              "text-3xl sm:text-4xl md:text-5xl font-display font-normal mb-6 md:mb-8 leading-tight"
            }
          >
            <Text value={content.heading} />
          </h3>
          <div
            className={
              "space-y-4 md:space-y-6 text-white/70 text-base sm:text-lg font-light leading-relaxed"
            }
          >
            <p>{content.description}</p>
            <p>{content.description2}</p>
          </div>
          <BrandLogo className="signature-brand" />
        </div>
      </div>
    </section>
  );
}
