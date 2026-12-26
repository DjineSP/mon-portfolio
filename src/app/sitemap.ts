import type { MetadataRoute } from "next";
import { navigation, siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return ["", ...navigation.map(({ href }) => href)].map((path) => ({ url: `${siteUrl}${path}` }));
}
