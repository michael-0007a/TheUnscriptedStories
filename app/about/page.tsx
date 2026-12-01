import pageContent from "@/content/pages.json";
import data from "@/content/site.json";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AboutFeature } from "@/components/AboutFeature";
import { Testimonials } from "@/components/sections/Testimonials";
export const metadata: Metadata = pageMetadata(
  "/about",
  "Our approach | The Unscripted Stories",
  "Meet the people behind The Unscripted Stories, a wedding film and photography studio that keeps the camera quiet and lets real moments happen.",
);
export default function AboutPage() {
  const { about } = pageContent;
  const { director } = data;
  return (
    <>
      <AboutFeature
        headingLevel="h1"
        label={about.eyebrow}
        heading={`${about.title} ${about.accent}`}
        lead={about.description}
        noteLabel={director.eyebrow}
        notes={[director.description, director.description2]}
        image={about.image}
      />
      <Testimonials />
    </>
  );
}
