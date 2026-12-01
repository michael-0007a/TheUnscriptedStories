import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Page not found | The Unscripted Stories",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <PageIntro
        title="This moment"
        accent="wasn’t in the script."
        description="The page you’re looking for has moved or never existed. The stories are still right where we left them."
      />
      <div className="content-shell hero-actions not-found-actions">
        <Link href="/" className="brand-button">
          Back to the start
        </Link>
        <Link href="/stories" className="text-link">
          See our stories
        </Link>
      </div>
    </>
  );
}
