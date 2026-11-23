import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Page not found | The Unscripted Stories",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <PageIntro
        eyebrow="Page not found"
        title="This moment"
        accent="wasn’t in the script."
        description="The page you’re looking for has moved or never existed. The stories are still right where we left them."
      />
      <div className="content-shell hero-actions" style={{ paddingBottom: 120 }}>
        <Link href="/" className="brand-button">
          Back to the start <Icon name="arrow-up-right" />
        </Link>
        <Link href="/stories" className="text-link">
          See our stories <Icon name="arrow-up-right" />
        </Link>
      </div>
    </>
  );
}
