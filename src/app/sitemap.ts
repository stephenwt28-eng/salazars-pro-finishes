import type { MetadataRoute } from "next";
import { nav, siteUrl } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((item) => ({
    url: `${siteUrl}${item.href}`,
    lastModified: new Date(),
  }));
}
