import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

// Required for the static export build (output: "export").
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/how-it-works", "/industries", "/pricing", "/company", "/waitlist"];
  return routes.map((route) => ({
    // Trailing slash matches the exported URLs (`trailingSlash: true`).
    url: `${SITE.url}${route}/`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
