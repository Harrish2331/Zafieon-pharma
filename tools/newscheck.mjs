/**
 * Dev-only: the Industry News section, end to end.
 *
 *   ADMIN_TEST_PASSWORD=... BASE_URL=http://localhost:3022 node tools/newscheck.mjs
 *
 * Publishes through the real dashboard endpoint, then checks what the public
 * site does with it: a URL that matches the headline, the source credited on
 * the page and in the structured data, the item in the sitemap, Zafieon's own
 * essays left alone at /insights, and the whole thing gone again when the
 * story is unpublished. It restores the store to how it found it.
 */
const BASE = process.env.BASE_URL ?? "http://localhost:3022";
const PASSWORD = process.env.ADMIN_TEST_PASSWORD;
if (!PASSWORD) {
  console.error("Set ADMIN_TEST_PASSWORD.");
  process.exit(1);
}

const ok = [];
const bad = [];
const t = (n, c, d = "") => (c ? ok : bad).push(n + (c || !d ? "" : ` -- ${d}`));

const text = async (path) => {
  const r = await fetch(BASE + path, { cache: "no-store" });
  return { status: r.status, html: await r.text() };
};
const strip = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&rsquo;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
const ld = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap((m) => {
      const p = JSON.parse(m[1]);
      return Array.isArray(p) ? p : [p];
    });

// A headline distinctive enough that nothing else on the site could match it.
const HEADLINE = "Regulator Publishes Updated Guidance On Sterile Manufacturing";
const SLUG = "regulator-publishes-updated-guidance-on-sterile-manufacturing";
const STANDFIRST =
  "A national regulator has issued revised expectations for sterile manufacturing, covering environmental monitoring, media fills and the documentation inspectors will ask for.";
const SOURCE = "Example Pharma Daily";
const SOURCE_URL = "https://example.com/sterile-guidance";

// ── Sign in ────────────────────────────────────────────────────────────────
const login = await fetch(BASE + "/api/admin/session", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ password: PASSWORD }),
});
const cookie = (login.headers.getSetCookie?.() ?? [])
  .map((c) => c.split(";")[0])
  .join("; ");
t("Dashboard accepts the test password", login.status === 200 && !!cookie);

const before = (await text("/insights")).html;

// ── Publish ────────────────────────────────────────────────────────────────
const save = await fetch(BASE + "/api/admin/insight-text", {
  method: "POST",
  headers: { "content-type": "application/json", cookie },
  body: JSON.stringify({
    slot: 3,
    title: HEADLINE,
    standfirst: STANDFIRST,
    body: "First paragraph of the summary.\n\nSecond paragraph of the summary.",
    sourceName: SOURCE,
    sourceUrl: SOURCE_URL,
  }),
});
const saved = await save.json();
t("Publishing a story is accepted", save.status === 200 && saved.ok,
  JSON.stringify(saved).slice(0, 120));
t("The source is stored with it",
  saved.record?.sourceName === SOURCE && saved.record?.sourceUrl === SOURCE_URL,
  JSON.stringify({ n: saved.record?.sourceName, u: saved.record?.sourceUrl }));

// A bad source link must be refused rather than printed on the public site.
const badUrl = await fetch(BASE + "/api/admin/insight-text", {
  method: "POST",
  headers: { "content-type": "application/json", cookie },
  body: JSON.stringify({ slot: 3, sourceUrl: "javascript:alert(1)" }),
});
t("A non-http source link is refused", badUrl.status === 400, String(badUrl.status));

// ── The listing ────────────────────────────────────────────────────────────
const list = await text("/news");
t("/news lists the published story",
  list.status === 200 && strip(list.html).includes(HEADLINE));
t("/news credits the source on the card",
  strip(list.html).includes(`Source: ${SOURCE}`), "");
t("/news links to the headline's own URL",
  list.html.includes(`href="/news/${SLUG}"`), "");

// ── The story ──────────────────────────────────────────────────────────────
const item = await text(`/news/${SLUG}`);
const itemText = strip(item.html);
t("The story is served at the slug made from its headline", item.status === 200,
  String(item.status));
t("The story shows its headline, summary and body",
  itemText.includes(HEADLINE) && itemText.includes(STANDFIRST.slice(0, 60)) &&
    itemText.includes("Second paragraph of the summary."));
t("The story credits the reporting, twice",
  (itemText.match(new RegExp(SOURCE, "g")) ?? []).length >= 2,
  String((itemText.match(new RegExp(SOURCE, "g")) ?? []).length));
t("The source link is external, nofollow and in a new tab",
  new RegExp(`<a[^>]*href="${SOURCE_URL}"[^>]*>`).test(item.html) &&
    /rel="noopener noreferrer nofollow"/.test(item.html));
t("The story says it is not an endorsement",
  /no connection between Zafieon Pharma and the companies named is implied/i.test(itemText));
t("The story's canonical is its own URL",
  item.html.includes(`rel="canonical" href="https://www.zafieonpharma.com/news/${SLUG}"`),
  (item.html.match(/rel="canonical"[^>]*/) ?? [])[0] ?? "none");

const nodes = ld(item.html);
const article = nodes.find((n) => n["@type"] === "NewsArticle");
t("The story carries NewsArticle markup", !!article,
  nodes.map((n) => n["@type"]).join(", "));
t("The markup cites the source rather than claiming the reporting",
  article?.citation?.name === SOURCE && article?.isBasedOn === SOURCE_URL,
  JSON.stringify({ c: article?.citation, b: article?.isBasedOn }));
t("The markup states no publication date",
  !article?.datePublished && !article?.dateModified);
t("The story carries a breadcrumb through /news",
  nodes.some((n) => n["@type"] === "BreadcrumbList" &&
    n.itemListElement.some((i) => i.item.endsWith("/news"))));

// ── Zafieon's own writing is untouched ─────────────────────────────────────
const insights = await text("/insights");
t("/insights does not show the news story",
  !strip(insights.html).includes(HEADLINE));
t("/insights still shows Zafieon's own essays",
  strip(insights.html).includes("Why we began in women's health") ||
    insights.html.includes("why-we-began-in-womens-health"));
t("/insights is unchanged by publishing news",
  strip(insights.html).length > 0 &&
    strip(before).replace(/\s+/g, "") === strip(insights.html).replace(/\s+/g, ""));

const essay = await text("/insights/why-we-began-in-womens-health");
t("The essay slug serves the essay, not news",
  essay.status === 200 && !strip(essay.html).includes(HEADLINE));

// ── Sitemap ────────────────────────────────────────────────────────────────
const sm = (await text("/sitemap.xml")).html;
t("The sitemap lists /news", sm.includes("/news</loc>") || sm.includes("/news<"));
t("The sitemap lists the published story", sm.includes(`/news/${SLUG}`));

// ── Unpublish, and put the store back ──────────────────────────────────────
const del = await fetch(`${BASE}/api/admin/insight-text?slot=3`, {
  method: "DELETE",
  headers: { cookie },
});
t("Unpublishing is accepted", del.status === 200);

let gone = false;
for (let i = 0; i < 20; i++) {
  const [l, d] = await Promise.all([text("/news"), text(`/news/${SLUG}`)]);
  if (!strip(l.html).includes(HEADLINE) && d.status === 404) {
    gone = true;
    break;
  }
  await new Promise((r) => setTimeout(r, 500));
}
t("The story disappears from the listing and 404s at its URL", gone);

const smAfter = (await text("/sitemap.xml")).html;
t("The sitemap drops the unpublished story", !smAfter.includes(`/news/${SLUG}`));

console.log("");
ok.forEach((x) => console.log("  ok   " + x));
if (bad.length) {
  console.log("");
  bad.forEach((x) => console.log("  FAIL " + x));
}
console.log(`\n${ok.length}/${ok.length + bad.length} news checks passed.`);
process.exit(bad.length ? 1 : 0);
