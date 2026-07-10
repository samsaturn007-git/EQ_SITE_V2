import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

// Required for the static export build (output: "export").
export const dynamic = "force-static";

/** PWA manifest — installable identity + icon set. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Equator — The AI back-office company of Mumbai",
    short_name: "Equator",
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0B0A0D",
    theme_color: "#0B0A0D",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
