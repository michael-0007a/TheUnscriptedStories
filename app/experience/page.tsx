import pageContent from "@/content/pages.json";
import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Process } from "@/components/sections/Process";
import { FAQ } from "@/components/sections/FAQ";
export const metadata: Metadata = {
  title: "The experience | The Unscripted Stories",
  alternates: { canonical: "/experience" },
};
export default function ExperiencePage() {
  return (
    <>
      <PageIntro {...pageContent.experience} />
      <Process />
      <FAQ />
    </>
  );
}
