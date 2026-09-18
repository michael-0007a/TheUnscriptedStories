import pageContent from "@/content/pages.json";
import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { FeaturedStories } from "@/components/sections/FeaturedStories";
import { Archive } from "@/components/sections/Archive";
export const metadata: Metadata = {
  title: "Our stories | The Unscripted Stories",
  alternates: { canonical: "/stories" },
};
export default function StoriesPage() {
  return (
    <>
      <PageIntro {...pageContent.stories} />
      <FeaturedStories />
      <Archive />
    </>
  );
}
