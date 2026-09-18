import pageContent from "@/content/pages.json";
import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { InquiryForm } from "@/components/InquiryForm";
export const metadata: Metadata = {
  title: "Tell us your story | The Unscripted Stories",
  alternates: { canonical: "/contact" },
};
export default function ContactPage() {
  return (
    <>
      <PageIntro {...pageContent.contact} />
      <InquiryForm />
    </>
  );
}
