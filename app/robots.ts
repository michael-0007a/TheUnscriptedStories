import type { MetadataRoute } from "next";
import data from "@/content/site.json";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${data.seo.url}/sitemap.xml`,
  };
}
