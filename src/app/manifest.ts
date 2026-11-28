import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/**
 * The web app manifest.
 *
 * Not because this is an app — it is a company site and there is nothing to
 * install. It is here because the manifest is one more place the brand states
 * its own name, and because a phone that adds the site to a home screen should
 * get "Zafieon Pharma" and the brand navy rather than a truncated URL and a
 * white square.
 *
 * `icons` points at the same artwork the browser tab already uses, so there is
 * one icon to keep right rather than two.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.tagline}`,
    short_name: site.name,
    description: site.seoDescription,
    start_url: "/",
    scope: "/",
    display: "browser",
    background_color: "#F7F6F3",
    theme_color: "#14274B",
    lang: "en",
    categories: ["health", "medical", "business"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/apple-icon.svg", sizes: "180x180", type: "image/svg+xml" },
      { src: site.logo.src, sizes: "1200x257", type: "image/png" },
    ],
  };
}
