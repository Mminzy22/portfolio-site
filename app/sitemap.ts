import type { MetadataRoute } from "next"
import { getAllProjects } from "@/data/projects"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [SITE_URL, `${SITE_URL}/projects`, ...getAllProjects().map(({ slug }) => `${SITE_URL}/projects/${slug}`)].map((url) => ({ url }))
}
