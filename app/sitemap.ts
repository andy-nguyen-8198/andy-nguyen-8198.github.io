import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }, ...getPosts().map((p) => ({ url: `${siteUrl}/writing/${p.slug}/`, lastModified: p.date }))];
}
