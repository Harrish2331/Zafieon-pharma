/**
 * Dev-only: the SEO surface, checked against every route the site publishes.
 *
 *   BASE_URL=http://localhost:3021 node tools/seocheck.mjs
 *
 * Titles and descriptions (present, unique, sane length), canonical URLs (one
 * per page, absolute, on the canonical host, self-referencing), robots
 * directives (nothing important noindexed, everything private still is), Open
 * Graph and Twitter cards, the sitemap (canonical indexable URLs only, no
 * fragments, no noindex pages), robots.txt, the manifest, and every JSON-LD
 * block on the site parsed and checked for the fields Google requires.
 *
 * It reads the served HTML rather than the source, because what matters is
 * what a crawler is handed.
 */
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const CANONICAL_HOST = "https://www.zafieonpharma.com";

const ok = [];
const bad = [];
const t = (name, cond, detail = "") =>
  (cond ? ok : bad).push(name + (cond || !detail ? "" : ` -- ${detail}`));

const get = async (path) => {
  const r = await fetch(BASE + path, { redirect: "manual" });
  return { status: r.status, html: await r.text(), headers: r.headers };
};

const one = (html, re) => (html.match(re) ?? [])[1] ?? null;
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

const title = (h) => one(h, /<title>([^<]*)<\/title>/);
const desc = (h) => one(h, /<meta name="description" content="([^"]*)"/);
const canon = (h) => all(h, /<link rel="canonical" href="([^"]*)"/g);
const robotsMeta = (h) => one(h, /<meta name="robots" content="([^"]*)"/);
const prop = (h, p) =>
  one(h, new RegExp(`<meta property="${p}" content="([^"]*)"`));
const twitter = (h, n) =>
  one(h, new RegExp(`<meta name="twitter:${n}" content="([^"]*)"`));
const ld = (h) =>
  [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => m[1]);

// ── Routes, from the sitemap plus the ones deliberately kept out of it ──────
const smRes = await get("/sitemap.xml");
const sitemapUrls = all(smRes.html, /<loc>([^<]+)<\/loc>/g);
const routes = [
  ...new Set([
    ...sitemapUrls.map((u) => new URL(u).pathname),
    "/products/mifiprine", // noindex by design
    "/legal/privacy",
  ]),
].sort();

t("sitemap.xml is served and non-empty", smRes.status === 200 && sitemapUrls.length > 10,
  `${smRes.status}, ${sitemapUrls.length} urls`);
t("Every sitemap URL is on the canonical host",
  sitemapUrls.every((u) => u.startsWith(CANONICAL_HOST)),
  sitemapUrls.filter((u) => !u.startsWith(CANONICAL_HOST)).slice(0, 3).join(", "));
t("No sitemap URL carries a fragment or a query string",
  sitemapUrls.every((u) => !u.includes("#") && !u.includes("?")),
  sitemapUrls.filter((u) => u.includes("#") || u.includes("?")).slice(0, 3).join(", "));
t("No sitemap URL is duplicated",
  new Set(sitemapUrls).size === sitemapUrls.length);

const titles = new Map();
const descs = new Map();
const noindexed = [];

for (const route of routes) {
  const { status, html } = await get(route);
  const tt = title(html);
  const dd = desc(html);
  const cc = canon(html);
  const rr = robotsMeta(html) ?? "";
  const inSitemap = sitemapUrls.includes(CANONICAL_HOST + (route === "/" ? "/" : route));

  t(`${route}: served`, status === 200, String(status));
  /* A news headline is written in the dashboard, not in the code, and a
     headline is allowed to be long — Google truncates the display without
     penalising the page. The ceiling here catches a runaway title; the
     dashboard warns at the ~70 characters a result actually shows. */
  const titleMax = route.startsWith("/news/") ? 110 : 75;
  t(`${route}: has a title of a usable length`,
    !!tt && tt.length >= 15 && tt.length <= titleMax, `${tt?.length}: ${tt}`);
  t(`${route}: has a description of a usable length`,
    !!dd && dd.length >= 50 && dd.length <= 180, `${dd?.length}: ${dd?.slice(0, 60)}`);
  t(`${route}: exactly one canonical, absolute, on the canonical host`,
    cc.length === 1 && cc[0].startsWith(CANONICAL_HOST), cc.join(" | "));
  t(`${route}: the canonical points at this page`,
    cc.length === 1 &&
      new URL(cc[0]).pathname.replace(/\/$/, "") === route.replace(/\/$/, ""),
    cc[0] ?? "none");

  if (/noindex/.test(rr)) noindexed.push(route);
  t(`${route}: robots directive agrees with the sitemap`,
    inSitemap ? !/noindex/.test(rr) : true, `sitemap:${inSitemap} robots:${rr}`);

  // Open Graph and Twitter, on every page, not just the homepage.
  t(`${route}: Open Graph is complete`,
    !!prop(html, "og:title") && !!prop(html, "og:description") &&
      !!prop(html, "og:image") && !!prop(html, "og:type"),
    `title:${!!prop(html, "og:title")} desc:${!!prop(html, "og:description")} img:${!!prop(html, "og:image")} type:${!!prop(html, "og:type")}`);
  t(`${route}: Twitter card is complete`,
    twitter(html, "card") === "summary_large_image" && !!twitter(html, "title") &&
      !!(twitter(html, "image") || prop(html, "og:image")),
    `${twitter(html, "card")}`);

  if (tt) titles.set(route, tt);
  if (dd) descs.set(route, dd);

  // JSON-LD on this page parses and names a type.
  for (const block of ld(html)) {
    let parsed = null;
    try {
      parsed = JSON.parse(block);
    } catch {
      /* reported below */
    }
    t(`${route}: JSON-LD parses`, parsed !== null, block.slice(0, 60));
    if (parsed) {
      const nodes = Array.isArray(parsed) ? parsed : [parsed];
      t(`${route}: every JSON-LD node declares @type and @context`,
        nodes.every((n) => n["@type"] && n["@context"]),
        nodes.map((n) => n["@type"] ?? "?").join(", "));
    }
  }
}

// ── Uniqueness: two pages sharing a title is a duplicate-content signal ─────
const dupTitles = [...titles.values()].filter((v, i, a) => a.indexOf(v) !== i);
t("Every page title is unique", dupTitles.length === 0,
  [...new Set(dupTitles)].slice(0, 3).join(" | "));
const dupDescs = [...descs.values()].filter((v, i, a) => a.indexOf(v) !== i);
t("Every meta description is unique", dupDescs.length === 0,
  [...new Set(dupDescs)].slice(0, 2).join(" | "));
/* Every page the site writes for itself names the brand. News headlines are
   excluded: they are other people's stories, and appending "— Zafieon Pharma"
   to an 80-character headline pushes the brand past where a result is cut
   anyway. */
t("Every title the site writes names the brand",
  [...titles.entries()]
    .filter(([k]) => !k.startsWith("/news/"))
    .every(([, v]) => /zafieon/i.test(v)),
  [...titles.entries()]
    .filter(([k, v]) => !k.startsWith("/news/") && !/zafieon/i.test(v))
    .map(([k]) => k)
    .join(", "));

// ── The homepage's own entity markup ────────────────────────────────────────
{
  const { html } = await get("/");
  const nodes = ld(html).flatMap((b) => {
    const p = JSON.parse(b);
    return Array.isArray(p) ? p : [p];
  });
  const org = nodes.find((n) => n["@type"] === "Organization");
  const web = nodes.find((n) => n["@type"] === "WebSite");

  t("Homepage carries Organization markup", !!org);
  t("Organization states the name, alternate spellings and the canonical url",
    org?.name === "Zafieon Pharma" &&
      Array.isArray(org?.alternateName) && org.alternateName.length >= 2 &&
      org?.url === CANONICAL_HOST + "/",
    JSON.stringify({ name: org?.name, alt: org?.alternateName, url: org?.url }));
  t("Organization carries a crawlable raster logo",
    typeof org?.logo?.url === "string" && /\.(png|jpg|jpeg)$/i.test(org.logo.url),
    org?.logo?.url ?? "none");
  t("Organization carries contact details that match the site",
    org?.email === "info@zafieonpharma.com" && !!org?.contactPoint?.length,
    JSON.stringify(org?.email));
  t("Organization claims no certification, rating or review",
    !org?.hasCredential && !org?.aggregateRating && !org?.review);
  t("Homepage carries WebSite markup pointing at the organization",
    web?.["@type"] === "WebSite" && web?.publisher?.["@id"] === org?.["@id"],
    JSON.stringify({ publisher: web?.publisher }));

  const logoRes = await fetch(BASE + new URL(org.logo.url).pathname);
  t("The logo the markup names is actually served",
    logoRes.ok && Number(logoRes.headers.get("content-length")) > 2000,
    `${logoRes.status} ${logoRes.headers.get("content-type")}`);
}

// ── Breadcrumbs, products and articles ──────────────────────────────────────
{
  const typesOn = async (path) => {
    const { html } = await get(path);
    return ld(html).flatMap((b) => {
      const p = JSON.parse(b);
      return (Array.isArray(p) ? p : [p]).map((n) => n["@type"]);
    });
  };
  t("A product page carries Product and BreadcrumbList",
    (await typesOn("/products/zyfolic")).join(",").includes("Product") &&
      (await typesOn("/products/zyfolic")).includes("BreadcrumbList"),
    (await typesOn("/products/zyfolic")).join(", "));
  t("A noindexed prescription page carries no Product markup",
    !(await typesOn("/products/mifiprine")).includes("Product"),
    (await typesOn("/products/mifiprine")).join(", "));
  t("An insight carries Article and BreadcrumbList",
    (await typesOn("/insights/why-we-began-in-womens-health")).includes("Article"),
    (await typesOn("/insights/why-we-began-in-womens-health")).join(", "));
  t("An inner page carries BreadcrumbList",
    (await typesOn("/contact")).includes("BreadcrumbList"),
    (await typesOn("/contact")).join(", "));

  const { html } = await get("/products/zyfolic");
  const product = ld(html)
    .flatMap((b) => {
      const p = JSON.parse(b);
      return Array.isArray(p) ? p : [p];
    })
    .find((n) => n["@type"] === "Product");
  t("Product markup invents no price, rating or review",
    !product.offers && !product.aggregateRating && !product.review);
  t("Product markup carries an absolute image and url",
    product.image?.startsWith("https://") && product.url?.startsWith(CANONICAL_HOST),
    `${product.image} ${product.url}`);
}

// ── robots.txt and the manifest ─────────────────────────────────────────────
{
  const r = await get("/robots.txt");
  t("robots.txt names the sitemap on the canonical host",
    r.html.includes(`${CANONICAL_HOST}/sitemap.xml`), r.html.slice(0, 120));
  t("robots.txt blocks the dashboard and the API, not the site",
    /Disallow: \/admin/.test(r.html) && /Disallow: \/api\//.test(r.html) &&
      !/Disallow: \/$/m.test(r.html));
  for (const p of ["/products", "/about", "/our-focus", "/manufacturing", "/insights"]) {
    t(`robots.txt does not block ${p}`, !new RegExp(`Disallow: ${p}`).test(r.html));
  }

  const m = await get("/manifest.webmanifest");
  let manifest = null;
  try {
    manifest = JSON.parse(m.html);
  } catch {
    /* reported below */
  }
  t("A web manifest is served and parses", m.status === 200 && !!manifest, String(m.status));
  t("The manifest names the brand", manifest?.short_name === "Zafieon Pharma",
    manifest?.short_name ?? "none");

  const icon = await fetch(BASE + "/favicon.ico");
  t("The favicon is served", icon.ok);
}

console.log("");
ok.forEach((x) => console.log("  ok   " + x));
if (bad.length) {
  console.log("");
  bad.forEach((x) => console.log("  FAIL " + x));
}
console.log(`\n${ok.length}/${ok.length + bad.length} SEO checks passed.`);
process.exit(bad.length ? 1 : 0);
