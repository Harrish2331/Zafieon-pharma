import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { products } from "@/data/products";
import { partners } from "@/data/partners";
import { insights } from "@/data/insights";
import { newsItems } from "@/lib/insight-store";

/**
 * Generated per request, not baked into the build.
 *
 * Everything in here except the news section is static, but news is published
 * from the dashboard between deployments: a sitemap frozen at build time
 * either omits a story that exists or advertises one that has been taken
 * down, and both were observed. It is a few hundred bytes of XML.
 */
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const url = (p: string) => `${site.url}${p}`;

  const core = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/our-focus", priority: 0.8 },
    { path: "/products", priority: 0.9 },
    { path: "/quality", priority: 0.8 },
    { path: "/manufacturing", priority: 0.9 },
    { path: "/insights", priority: 0.7 },
    { path: "/news", priority: 0.6 },
    { path: "/contact", priority: 0.7 },
  ].map((p) => ({
    url: url(p.path),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p.priority,
  }));

  // Prescription product pages are excluded: promoting Schedule H medicines to
  // the general public is restricted, and those routes are noindex.
  const productPages = products
    .filter((p) => p.productClass !== "prescription")
    .map((p) => ({
      url: url(`/products/${p.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const partnerPages = partners.map((p) => ({
    url: url(`/manufacturing/${p.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const insightPages = insights.map((i) => ({
    url: url(`/insights/${i.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  /* The therapeutic areas used to be listed here as /our-focus#<area>.
     A fragment is not a URL a crawler can index separately — same document,
     same canonical — so they inflated the sitemap with five entries that
     could never be indexed on their own terms, and a sitemap is supposed to
     contain canonical, indexable URLs only. The areas are reachable from
     /our-focus and from the catalogue's area filter, both of which are in
     the sitemap already. */

  /* Published news, read from the runtime store: these URLs come into
     existence when someone publishes, not when the site is built, so the
     sitemap has to ask rather than assume. `lastModified` is the real save
     time here, which is the one place that timestamp is honest. */
  const newsPages = (await newsItems()).map((n) => ({
    url: url(`/news/${n.slug}`),
    lastModified: new Date(n.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  return [
    ...core,
    ...productPages,
    ...partnerPages,
    ...insightPages,
    ...newsPages,
  ];
}
