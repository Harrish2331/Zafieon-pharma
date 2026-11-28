import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";

export const alt = "Zafieon Pharma product";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

/**
 * The social card for one product.
 *
 * Every page used to share the one brand card, so a link to Zyfolic Q4 pasted
 * into WhatsApp looked exactly like a link to the homepage — which matters
 * here more than on most sites, because the trade audience this catalogue is
 * written for passes products around on WhatsApp, not on Twitter.
 *
 * The pack shot does the work. It is read off disk rather than fetched over
 * HTTP: these cards are generated at build time, and a build that depends on
 * its own deployment being up to render an image is a build that fails for an
 * interesting reason one day.
 *
 * Prescription products are kept out, exactly as they are kept out of the
 * sitemap: a Schedule H pack shot rendered as a shareable card is advertising
 * a prescription medicine to the public.
 */
export default async function ProductOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const bolyar = await readFile(
    path.join(process.cwd(), "src/fonts/FMBolyarSansPro-700.ttf"),
  );
  const fonts = [
    { name: "Bolyar", data: bolyar, style: "normal" as const, weight: 700 as const },
  ];

  /* A prescription product gets the plain brand card: its page is noindex and
     its pack is not something to hand around as a preview image. Answering
     404 here is not the alternative — this route overrides the site-wide card
     for every product, so a 404 would leave seven product pages pointing at a
     social image that does not exist. */
  if (product.productClass === "prescription") {
    return new ImageResponse(<BrandCard />, { ...size, fonts });
  }

  /* The JPEG copy, not the catalogue's WebP: the renderer behind next/og
     cannot decode WebP and fails the prerender with "u2 is not iterable".
     `node tools/ogpacks.mjs` writes these; re-run it when artwork changes. */
  const pack = await readFile(
    path.join(process.cwd(), `src/assets/og/${product.slug}.jpg`),
  );
  const packSrc = `data:image/jpeg;base64,${pack.toString("base64")}`;

  /* Long compositions are cut rather than wrapped to four lines: this is a
     card, not a label, and the page it links to carries the full text. */
  const line = product.composition ?? product.description;
  const sub = line.length > 96 ? `${line.slice(0, 95).trimEnd()}…` : line;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#14274B",
          fontFamily: "Bolyar",
        }}
      >
        {/* Pack, on the white plate the catalogue uses */}
        <div
          style={{
            width: 470,
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#FFFFFF",
            padding: 46,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={packSrc}
            alt=""
            width={378}
            height={538}
            style={{ objectFit: "contain", width: 378, height: 538 }}
          />
        </div>

        {/* Name, composition, and the brand register */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 64px 56px 64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Mark size={46} />
            <span style={{ fontSize: 23, letterSpacing: 7, color: "#FFFFFF" }}>
              ZAFIEON
            </span>
            <span style={{ fontSize: 23, letterSpacing: 7, color: "#E5188A" }}>
              PHARMA
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: product.name.length > 16 ? 62 : 76,
                lineHeight: 1.02,
                letterSpacing: -2,
                color: "#FFFFFF",
              }}
            >
              {product.name.toUpperCase()}
            </span>
            <span
              style={{
                marginTop: 26,
                fontSize: 23,
                lineHeight: 1.45,
                color: "rgba(255,255,255,0.68)",
              }}
            >
              {sub}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(255,255,255,0.18)",
              paddingTop: 24,
            }}
          >
            <span
              style={{ fontSize: 19, letterSpacing: 4, color: "rgba(255,255,255,0.6)" }}
            >
              {(product.dosageForm ?? "PHARMACEUTICAL").toUpperCase()}
            </span>
            <span
              style={{ fontSize: 19, letterSpacing: 4, color: "rgba(255,255,255,0.35)" }}
            >
              ZAFIEONPHARMA.COM
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}

/** The site-wide card, for products that may not be shown on one. */
function BrandCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#14274B",
        padding: "72px 80px",
        fontFamily: "Bolyar",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <Mark size={62} />
        <span style={{ fontSize: 30, letterSpacing: 9, color: "#FFFFFF" }}>
          ZAFIEON
        </span>
        <span style={{ fontSize: 30, letterSpacing: 9, color: "#E5188A" }}>
          PHARMA
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{ fontSize: 118, lineHeight: 1, letterSpacing: -3, color: "#FFFFFF" }}
        >
          EVERY DOSE
        </span>
        <span
          style={{ fontSize: 118, lineHeight: 1.05, letterSpacing: -3, color: "#E5188A" }}
        >
          MATTERS.
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(255,255,255,0.18)",
          paddingTop: 26,
        }}
      >
        <span style={{ fontSize: 21, letterSpacing: 4, color: "rgba(255,255,255,0.6)" }}>
          PRECISION IN SCIENCE. CARE IN EVERY DOSE.
        </span>
        <span style={{ fontSize: 21, letterSpacing: 4, color: "rgba(255,255,255,0.35)" }}>
          ZAFIEONPHARMA.COM
        </span>
      </div>
    </div>
  );
}

/** The Zafieon mark, at whatever width the card needs. */
function Mark({ size: width }: { size: number }) {
  return (
    <svg width={width} height={Math.round((width * 45) / 62)} viewBox="1882 1342 3236 2315">
      <g fill="#E5188A">
        <path d="M4532,2058.4l-695.9,695.9l-590.4-590.4l695.9-695.9c163-163,427.4-163,590.4,0S4695,1895.4,4532,2058.4z" />
        <path d="M3751.7,2838.7l-695.9,695.9c-163,163-427.4,163-590.5,0c-81.5-81.5-122.3-188.4-122.3-295.2s40.8-213.7,122.3-295.2l695.9-695.9L3751.7,2838.7z" />
        <path d="M5117.9,3657.6H3383c44.8-439.6,416.1-782.6,867.5-782.6S5073.2,3218,5117.9,3657.6z" />
        <path d="M1882.1,1342.4h1735C3572.3,1782,3201,2125,2749.6,2125S1926.8,1782,1882.1,1342.4z" />
      </g>
    </svg>
  );
}
