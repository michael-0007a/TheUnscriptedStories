import pageContent from "@/content/pages.json";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/PageIntro";
import { InquiryForm } from "@/components/InquiryForm";
export const metadata: Metadata = pageMetadata(
  "/contact",
  "Tell us your story | The Unscripted Stories",
  "Tell us about your wedding or celebration. Share your date, place and plans, and we'll turn them into a WhatsApp message you can review and send.",
);
export default function ContactPage() {
  return (
    <>
      <PageIntro {...pageContent.contact} />
      <InquiryForm />
    </>
  );
}
