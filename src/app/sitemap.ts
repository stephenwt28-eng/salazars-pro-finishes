import type { MetadataRoute } from "next";
import { nav } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://salazars-pro-finishes.vercel.app";
  return nav.map((item) => ({
    url: `${siteUrl}${item.href}`,
    lastModified: new Date(),
  }));
}
