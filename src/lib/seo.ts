import { contact, site, social } from "@/data/site";

/**
 * Structured data for Zafieon Pharma.
 *
 * ── Why this file exists ───────────────────────────────────────────────────
 * Searching "Zafieon Pharma" was returning similarly-named companies, Zeon
 * among them. A brand that Google has no entity for is only a string, and a
 * string that is one edit away from a bigger brand loses. Organization and
 * WebSite markup is how a site states, in machine-readable form, that this
 * name, this logo, these profiles and this domain are one entity.
 *
 * It does not force a Knowledge Panel and nothing here can guarantee a
 * ranking. What it does is remove the ambiguity that currently makes the wrong
 * answer reasonable.
 *
 * ── The rule for what goes in ──────────────────────────────────────────────
 * Every value below is either on the site already or was supplied by Zafieon
 * in writing. No certification, approval, registration, rating, review or
 * founding date appears here, because structured data is a claim made to a
 * search engine in the company's name, and an unverifiable claim is worse
 * there than a missing field. In particular, the certifications held by
 * Zafieon's manufacturing partners belong to those partners and are never
 * restated as Zafieon's — see docs/CLAIMS.md.
 */

const abs = (path: string) => new URL(path, site.url).toString();

/**
 * A meta description trimmed to what a result actually shows.
 *
 * Google renders roughly 155 characters and cuts the rest mid-word, so a
 * 290-character product description reaches a reader as a broken sentence.
 * This ends on a full stop where one falls in range, and otherwise on a word
 * boundary with an ellipsis — never mid-word, and never padded out.
 */
export function metaDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;

  const window = clean.slice(0, max + 1);
  const sentence = window.lastIndexOf(". ");
  if (sentence >= 80) return clean.slice(0, sentence + 1);

  const word = window.lastIndexOf(" ");
  return clean.slice(0, word > 0 ? word : max).replace(/[,;:.]$/, "") + "…";
}

/** The profile URLs Zafieon has published. Empty entries are not emitted. */
const profiles = social.map((s) => s.href).filter(Boolean);

/**
 * The organization, as one node other schemas can point at by `@id` rather
 * than restating. One entity, described once.
 */
export const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    /* The forms the company is written in, so a search for any of them
       resolves to this entity rather than to a similarly-spelled one. */
    alternateName: [...site.alternateNames],
    legalName: site.legalName,
    url: `${site.url}/`,
    logo: {
      "@type": "ImageObject",
      url: abs(site.logo.src),
      width: site.logo.width,
      height: site.logo.height,
      caption: `${site.name} logo`,
    },
    image: abs(site.logo.src),
    slogan: `${site.tagline}.`,
    description: site.description,
    ...(profiles.length ? { sameAs: profiles } : {}),
    email: contact.email.value,
    ...(contact.phone.pending ? {} : { telephone: contact.phone.tel }),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: contact.email.value,
        ...(contact.phone.pending ? {} : { telephone: contact.phone.tel }),
        availableLanguage: ["en"],
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "sales@zafieonpharma.com",
        availableLanguage: ["en"],
      },
    ],
    /* The registered office is the legal address; the corporate office is
       given as a second location rather than a second `address`. */
    address: postalAddress("registered"),
    location: contact.offices.map((o) => ({
      "@type": "Place",
      name: o.label,
      address: postalAddress(o.id),
    })),
    /* Subject areas, not claims: every one of these is a therapeutic focus
       the site already describes in full on /our-focus. */
    knowsAbout: [
      "Women's health",
      "Gynaecology",
      "Reproductive health",
      "Fertility",
      "Women's wellness",
      "Pharmaceutical manufacturing partnerships",
    ],
  };
}

/** Address for one office, parsed from the lines Zafieon supplied. */
function postalAddress(id: string) {
  const office = contact.offices.find((o) => o.id === id) ?? contact.offices[0];
  return {
    "@type": "PostalAddress",
    streetAddress: office.lines.slice(0, -1).join(" ").replace(/,\s*$/, ""),
    addressLocality: office.city,
    addressRegion: office.id === "corporate" ? "Maharashtra" : "Tamil Nadu",
    postalCode: office.id === "corporate" ? "400051" : "600021",
    addressCountry: "IN",
  };
}

/**
 * The site itself.
 *
 * No SearchAction: there is no site-wide search endpoint to point one at, and
 * declaring a sitelinks search box that does not exist is a broken promise to
 * the crawler. The catalogue's own filter is client state, not a URL.
 */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    alternateName: site.legalName,
    url: `${site.url}/`,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/** A breadcrumb trail, from the same array the page renders visually. */
export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.label,
      item: abs(b.href),
    })),
  };
}

/**
 * One product.
 *
 * Deliberately no `offers`, `aggregateRating` or `review`: Zafieon publishes
 * no prices and collects no ratings, and Google treats fabricated values in
 * any of the three as a structured-data violation rather than a stretch.
 */
export function productSchema(p: {
  name: string;
  slug: string;
  description: string;
  image: string;
  category: string;
  dosageForm?: string;
  availability?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    category: p.category,
    url: abs(`/products/${p.slug}`),
    image: abs(p.image),
    brand: { "@type": "Brand", name: site.legalName },
    manufacturer: { "@id": ORG_ID },
    ...(p.dosageForm ? { additionalProperty: [{
      "@type": "PropertyValue",
      name: "Dosage form",
      value: p.dosageForm,
    }] } : {}),
  };
}

/**
 * One Insights piece.
 *
 * `Article`, not `BlogPosting` with a date: Zafieon's Insights carry no
 * publication date in the content model, and `datePublished` is not a field to
 * fill with a build timestamp — that would claim every piece was written the
 * day the site last deployed.
 */
export function articleSchema(a: {
  title: string;
  slug: string;
  standfirst: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.standfirst,
    url: abs(`/insights/${a.slug}`),
    image: abs(a.image),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en",
  };
}

/**
 * One industry news summary.
 *
 * `NewsArticle` with the original reporting as `citation`, and `isBasedOn`
 * where a URL was given. The summary is Zafieon's own writing, so Zafieon is
 * the author — but the facts are someone else's reporting, and the markup says
 * so rather than presenting the piece as original journalism.
 *
 * No `datePublished`: the store keeps an `updatedAt`, which is when the text
 * was last saved, not when the events happened or when the piece was written.
 * Passing one as the other would date-stamp every item to its last edit.
 */
export function newsArticleSchema(n: {
  title: string;
  slug: string;
  standfirst: string;
  image: string;
  sourceName?: string;
  sourceUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: n.title,
    description: n.standfirst,
    url: abs(`/news/${n.slug}`),
    image: n.image.startsWith("http") ? n.image : abs(n.image),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en",
    ...(n.sourceName
      ? {
          citation: n.sourceUrl
            ? { "@type": "CreativeWork", name: n.sourceName, url: n.sourceUrl }
            : n.sourceName,
        }
      : {}),
    ...(n.sourceUrl ? { isBasedOn: n.sourceUrl } : {}),
  };
}

/* A partner Organization node was drafted for /manufacturing/<partner> and
   deliberately left out. Those pages describe other companies, and emitting
   their entities from this domain works against the one thing this file is
   for: making it unambiguous which organization zafieonpharma.com is. The
   partner pages carry breadcrumb markup and nothing else. */
