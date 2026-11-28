import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrandPattern from "@/components/BrandPattern";
import Reveal from "@/components/motion/Reveal";
import AnimatedText from "@/components/motion/AnimatedText";
import JsonLd from "@/components/JsonLd";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { Arrow, SecondaryButton } from "@/components/ui/Button";
import { breadcrumbSchema, metaDescription, newsArticleSchema } from "@/lib/seo";
import { newsItem, newsItems } from "@/lib/insight-store";

/* Per request: a story taken down must 404, not keep serving from a cache
   until the revalidation window closes. See the note in ../page.tsx. */
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await newsItem(slug);
  if (!item) return { title: "Not found" };

  return {
    /* The headline alone, with the brand appended by the layout template:
       these run long, and "<78-character headline> — Zafieon Pharma" is cut
       off in a result before the brand is reached. */
    title: item.title.length > 55 ? { absolute: item.title } : item.title,
    description: metaDescription(item.standfirst),
    alternates: { canonical: `/news/${item.slug}` },
  };
}

/**
 * One industry news summary.
 *
 * The source credit is not decoration. These are summaries of other people's
 * reporting on other companies, published by a pharmaceutical company, and a
 * reader is entitled to know whose reporting it was. It is printed at the top
 * of the piece and again at the end, and it goes into the structured data as
 * `citation` so the attribution is machine-readable too.
 */
export default async function NewsItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await newsItem(slug);
  if (!item) notFound();

  const others = (await newsItems()).filter((n) => n.slot !== item.slot);

  const credit = item.sourceName ? (
    item.sourceUrl ? (
      <a
        href={item.sourceUrl}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-magenta"
      >
        {item.sourceName}
      </a>
    ) : (
      <span>{item.sourceName}</span>
    )
  ) : null;

  return (
    <>
      <JsonLd
        data={[
          newsArticleSchema(item),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Industry News", href: "/news" },
            { label: item.title, href: `/news/${item.slug}` },
          ]),
        ]}
      />

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section
        data-hero-tone="dark"
        className="relative overflow-hidden navy-field pt-[132px] pb-20 text-white lg:pt-[176px] lg:pb-24"
      >
        <BrandPattern tone="white" opacity={0.04} scale={250} fade="left" />

        <div className="shell relative">
          <Reveal y={10} duration={0.6}>
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-[0.72rem] tracking-[0.12em] uppercase">
                {[
                  { label: "Home", href: "/" },
                  { label: "Industry News", href: "/news" },
                ].map((b, i) => (
                  <li key={b.href} className="flex items-center gap-2">
                    {i > 0 && (
                      <span aria-hidden="true" className="text-white/25">
                        /
                      </span>
                    )}
                    <Link
                      href={b.href}
                      className="text-white/45 transition-colors hover:text-white"
                    >
                      {b.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal y={12} duration={0.7}>
                <Eyebrow tone="dark">Industry News</Eyebrow>
              </Reveal>

              <AnimatedText
                as="h1"
                delay={0.08}
                lines={[item.title]}
                className="mt-7 text-[length:var(--text-display-2)] leading-[1.04] text-white"
              />

              {item.standfirst && (
                <Reveal delay={0.22} y={18}>
                  <p className="mt-7 max-w-[52ch] text-[1.0625rem] leading-[1.75] text-white/70">
                    {item.standfirst}
                  </p>
                </Reveal>
              )}

              {credit && (
                <Reveal delay={0.3} y={14}>
                  <p className="mt-8 text-[0.8rem] tracking-[0.04em] text-white/45">
                    Reported by {credit}. Summarised by Zafieon Pharma.
                  </p>
                </Reveal>
              )}
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.16} y={18}>
                <div className="relative aspect-16/10 overflow-hidden bg-navy-900">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 40vw"
                    className="object-cover object-center"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Body ──────────────────────────────────────────────────── */}
      <section className="relative bg-paper py-20 lg:py-28">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 lg:col-start-3">
              {item.body.map((para, i) => (
                <Reveal key={i} delay={Math.min(i, 4) * 0.05} y={16}>
                  <p className="mt-6 text-[1.0125rem] leading-[1.85] text-navy/80 first:mt-0">
                    {para}
                  </p>
                </Reveal>
              ))}

              <Reveal delay={0.1} y={16}>
                <div className="mt-12 border-t border-line pt-7">
                  {credit ? (
                    <p className="text-[0.85rem] leading-[1.7] text-muted">
                      Source: {credit}. This summary is Zafieon Pharma&rsquo;s
                      own and is published for information. It is not an
                      endorsement, and no connection between Zafieon Pharma and
                      the companies named is implied.
                    </p>
                  ) : (
                    <p className="text-[0.85rem] leading-[1.7] text-muted">
                      Published for information by Zafieon Pharma. It is not an
                      endorsement, and no connection between Zafieon Pharma and
                      the companies named is implied.
                    </p>
                  )}
                </div>
              </Reveal>

              <Reveal delay={0.16} y={16}>
                <div className="mt-10">
                  <SecondaryButton href="/news">
                    All Industry News
                  </SecondaryButton>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── More ──────────────────────────────────────────────────── */}
      {others.length > 0 && (
        <section className="relative overflow-hidden navy-field py-20 text-white lg:py-24">
          <BrandPattern tone="white" opacity={0.04} scale={250} fade="radial" />
          <div className="shell relative">
            <Reveal y={16}>
              <h2 className="mb-10 border-b border-white/12 pb-6 text-[length:var(--text-display-3)] text-white">
                More news
              </h2>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {others.slice(0, 3).map((n) => (
                <Reveal key={n.slot} y={18}>
                  <Link
                    href={`/news/${n.slug}`}
                    className="group/card flex h-full flex-col border border-white/12 bg-white/[0.035] p-6 transition-[transform,border-color] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-white/30"
                  >
                    <h3 className="text-[1.05rem] leading-[1.25] text-white">
                      {n.title}
                    </h3>
                    <span className="mt-auto flex items-center gap-2 pt-7 text-[0.66rem] font-semibold tracking-[0.16em] text-white/70 uppercase">
                      Read
                      <Arrow className="text-magenta transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
