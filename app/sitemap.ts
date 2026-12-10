import type { MetadataRoute } from "next";
import { person, site } from "@/lib/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: site.updated,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${site.url}${site.photo}`],
    },
    { url: `${site.url}${person.links.cv}`, lastModified: site.updated, changeFrequency: "monthly", priority: 0.6 },
  ];
}
