import pageContent from "@/content/pages.json";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/PageIntro";
import { Process } from "@/components/sections/Process";
import { FAQ } from "@/components/sections/FAQ";
export const metadata: Metadata = pageMetadata(
  "/experience",
  "The experience | The Unscripted Stories",
  "How working with The Unscripted Stories goes, from the first conversation to your finished wedding photographs and film, plus answers to common questions.",
);
export default function ExperiencePage() {
  return (
    <>
      <PageIntro {...pageContent.experience} />
      <Process />
      <FAQ />
    </>
  );
}
