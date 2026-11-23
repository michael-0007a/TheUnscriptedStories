import type { Metadata } from "next";
import data from "@/content/site.json";

const { navigation } = data;
const image = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "The Unscripted Stories: cinematic wedding films and photography",
};

/** Full metadata for a page. Next replaces openGraph/twitter wholesale, so each page needs all of it.
 * The share image is app/opengraph-image.jpg; pages that set openGraph lose the inherited one. */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: navigation.brand,
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
