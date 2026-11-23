import pageContent from "@/content/pages.json";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/PageIntro";
import { FeaturedStories } from "@/components/sections/FeaturedStories";
import { Archive } from "@/components/sections/Archive";
export const metadata: Metadata = pageMetadata(
  "/stories",
  "Our stories | The Unscripted Stories",
  "Wedding stories from The Unscripted Stories: quiet mornings, happy chaos and the people who make it matter, in cinematic films and photographs.",
);
export default function StoriesPage() {
  return (
    <>
      <PageIntro {...pageContent.stories} />
      <FeaturedStories />
      <Archive />
    </>
  );
}
