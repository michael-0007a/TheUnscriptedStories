import pageContent from "@/content/pages.json";
import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Director } from "@/components/sections/Director";
import { Testimonials } from "@/components/sections/Testimonials";
export const metadata: Metadata = {
  title: "Our approach | The Unscripted Stories",
  alternates: { canonical: "/about" },
};
export default function AboutPage() {
  return (
    <>
      <PageIntro {...pageContent.about} />
      <Director />
      <Testimonials />
    </>
  );
}
