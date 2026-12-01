import type { MetadataRoute } from "next";
import data from "@/content/site.json";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/stories", "/about", "/experience", "/contact"].map((path) => ({
    url: `${data.seo.url}${path}`,
  }));
}
