import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import BrandPattern from "@/components/BrandPattern";
import Reveal, { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Arrow, SecondaryButton } from "@/components/ui/Button";
import { newsItems } from "@/lib/insight-store";

export const metadata: Metadata = {
  title: { absolute: "Industry News | Zafieon Pharma" },
  description:
    "Developments from across the pharmaceutical industry, summarised by Zafieon Pharma with the original reporting credited.",
  alternates: { canonical: "/news" },
};

/**
 * Industry news.
 *
 * Separate from Zafieon Insights on purpose. Insights is Zafieon writing about
 * its own positioning — four undated essays that ship with the build. This is
 * news about the wider industry, published from the dashboard, and the two
 * were sharing one set of URLs: a summary of a Novartis licensing deal was
 * being served from /insights/why-we-began-in-womens-health. That is confusing
 * for a reader and worse for a company trying to make its own name the thing
 * its domain is known for.
 *
 * Here each piece gets a URL that matches its headline and a credit to whoever
 * reported it first.
 *
 * Rendered from the runtime store, so the page revalidates rather than being
 * frozen at build time; publishing revalidates this path directly as well.
 */
/* Rendered per request, not cached.
 *
 * These pages are published and unpublished from the dashboard, and a story
 * that has been taken down has to be gone — measured here: with ISR and a
 * revalidatePath on the delete, the listing and the story both went on being
 * served for at least ten seconds after the store had emptied, while the
 * sitemap had already dropped them. A news section where "unpublish" means
 * "in about a minute" is the wrong trade.
 *
 * The cost is a server render of a four-item page, which is nothing beside
 * the static pages this site is otherwise built from. */
export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const items = await newsItems();

  return (
    <>
      <PageHero
        eyebrow="Industry News"
        lines={["From across", "the industry."]}
        body="Developments we think are worth the attention of the clinicians, distributors and partners we work with. Each summary credits the reporting it draws on."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Industry News", href: "/news" },
        ]}
      />

      <section className="relative overflow-hidden bg-paper py-20 lg:py-28">
        <BrandPattern tone="navy" opacity={0.028} scale={250} fade="left" />

        <div className="shell relative">
          {items.length === 0 ? (
            /* Nothing published yet is a normal state, not an error: the
               section exists before the first item does. */
            <Reveal y={16}>
              <div className="border border-line py-24 text-center">
                <p className="text-[1.05rem] text-navy">
                  No industry news has been published yet.
                </p>
                <p className="mx-auto mt-4 max-w-[46ch] text-[0.9rem] leading-[1.7] text-muted-light">
                  Zafieon&rsquo;s own writing on women&rsquo;s health,
                  manufacturing quality and responsible practice is in Zafieon
                  Insights.
                </p>
                <div className="mt-8">
                  <SecondaryButton href="/insights">
                    Read Zafieon Insights
                  </SecondaryButton>
                </div>
              </div>
            </Reveal>
          ) : (
            <>
              <Reveal y={16}>
                <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-6">
                  <h2 className="text-[length:var(--text-display-3)] text-navy">
                    Latest
                  </h2>
                  <span className="text-[0.72rem] tracking-[0.14em] text-muted-light uppercase">
                    {String(items.length).padStart(2, "0")}{" "}
                    {items.length === 1 ? "story" : "stories"}
                  </span>
                </div>
              </Reveal>

              <Stagger step={0.08} className="grid gap-6 md:grid-cols-2">
                {items.map((n) => (
                  <StaggerItem key={n.slot} className="h-full">
                    <Link
                      href={`/news/${n.slug}`}
                      className="group/card flex h-full flex-col border border-line bg-paper transition-[transform,border-color] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-navy/30"
                    >
                      <div className="relative aspect-16/10 overflow-hidden bg-paper-200">
                        <Image
                          src={n.image}
                          alt={n.title}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 92vw, 46vw"
                          className="object-cover object-center transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-[1.04]"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-6 lg:p-7">
                        <span className="eyebrow text-magenta-600">
                          Industry News
                        </span>
                        <h3 className="mt-5 text-[1.2rem] leading-[1.15] text-navy">
                          {n.title}
                        </h3>
                        {n.standfirst && (
                          <p className="mt-4 line-clamp-4 text-[0.88rem] leading-[1.7] text-muted">
                            {n.standfirst}
                          </p>
                        )}
                        <div className="mt-auto flex items-center justify-between gap-4 pt-7">
                          <span className="text-[0.7rem] tracking-[0.12em] text-muted-light uppercase">
                            {n.sourceName ? `Source: ${n.sourceName}` : ""}
                          </span>
                          <span className="flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.16em] text-navy uppercase">
                            Read
                            <Arrow className="text-magenta transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:translate-x-1" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </StaggerItem>
                ))}
              </Stagger>
            </>
          )}
        </div>
      </section>

      {/* ── Across to Zafieon's own writing ───────────────────────── */}
      <section className="relative overflow-hidden navy-field py-20 text-white lg:py-24">
        <BrandPattern tone="white" opacity={0.04} scale={250} fade="radial" />
        <div className="shell relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-[length:var(--text-display-3)] text-white">
              Zafieon Insights
            </h2>
            <p className="mt-4 max-w-[52ch] text-[0.95rem] leading-[1.75] text-white/55">
              Our own perspective on women&rsquo;s health, what qualifying a
              manufacturing partner actually involves, and why consistency is
              the product in hormonal medicine.
            </p>
          </div>
          <SecondaryButton href="/insights" tone="dark">
            Read Insights
          </SecondaryButton>
        </div>
      </section>
    </>
  );
}
