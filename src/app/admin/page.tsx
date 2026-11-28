import Link from "next/link";
import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/admin-auth";
import {
  allSlotImages,
  blobAccess,
  driver,
  slotRecords,
  slotText,
  SLOTS,
} from "@/lib/insight-store";
import { insights } from "@/data/insights";
import SlotEditor from "@/components/admin/SlotEditor";
import TextEditor from "@/components/admin/TextEditor";
import SignOutButton from "@/components/admin/SignOutButton";

/**
 * ADMIN DASHBOARD
 *
 * One job: maintain the four Industry News slots — the image, and the
 * text beside it. Nothing else on the site can be changed from here, and
 * nothing else should be: the rest is content in `src/data` under version
 * control, where a change is reviewable and a mistake is revertable.
 *
 * Image and text are two separate saves against two separate endpoints, so
 * replacing artwork never disturbs copy and editing copy never disturbs
 * artwork.
 */
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAuthenticated())) redirect("/admin/login");

  const [images, records, text] = await Promise.all([
    allSlotImages(),
    slotRecords(),
    slotText(),
  ]);
  const store = driver();
  const access = blobAccess();

  return (
    <div className="shell py-14 lg:py-20">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <span className="eyebrow text-magenta-600">Industry News</span>
          <h1 className="mt-5 text-[length:var(--text-display-2)] leading-[1.02] text-navy">
            News content
          </h1>
          <p className="mt-5 max-w-[54ch] text-[0.95rem] leading-[1.75] text-muted">
            Four slots. Give one a title and it publishes to{" "}
            <Link
              href="/news"
              className="text-navy underline decoration-line-strong underline-offset-4 hover:decoration-magenta"
            >
              Industry News
            </Link>{" "}
            immediately — nothing needs rebuilding. Clear the title to take it
            down. The image and the text save separately, so changing one
            leaves the other alone.
          </p>
          <p className="mt-4 max-w-[54ch] text-[0.85rem] leading-[1.7] text-muted-light">
            Zafieon Insights — the four essays at{" "}
            <Link
              href="/insights"
              className="underline decoration-line-strong underline-offset-4 hover:decoration-magenta"
            >
              /insights
            </Link>{" "}
            — is Zafieon&rsquo;s own writing and is not edited here. It used to
            be: news published in these slots replaced those essays at their
            own web addresses, which is why news has its own section now.
          </p>
        </div>
        <SignOutButton />
      </div>

      <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
        {SLOTS.map((slot) => {
          const insight = insights.find((i) => i.slot === slot);
          const stored = text[slot];
          return (
            <div
              key={slot}
              className="flex flex-col border border-line bg-paper"
            >
              <SlotEditor
                slot={slot}
                title={stored?.title ?? `News slot ${slot} — empty`}
                currentUrl={images[slot]}
                replaced={records[slot]?.updatedAt ?? null}
                bytes={records[slot]?.bytes ?? null}
              />
              <TextEditor
                slot={slot}
                /* Placeholders only. They used to be the reset target as
                   well, when this form overwrote the essays; now clearing a
                   field simply clears it. */
                shipped={{
                  title: insight?.title ?? "",
                  standfirst: insight?.standfirst ?? "",
                  body: insight?.body ?? [],
                }}
                override={
                  stored
                    ? {
                        title: stored.title,
                        standfirst: stored.standfirst,
                        body: stored.body,
                        sourceName: stored.sourceName,
                        sourceUrl: stored.sourceUrl,
                      }
                    : null
                }
              />
            </div>
          );
        })}
      </div>

      <div className="mt-14 border border-line bg-paper p-7 lg:p-9">
        <span className="eyebrow text-muted-light">Storage</span>
        <p className="mt-4 max-w-[74ch] text-[0.88rem] leading-[1.75] text-muted">
          {store === "blob" ? (
            <>
              Images and text are stored in Vercel Blob. They survive
              redeployment.
              {access === "private" ? (
                <>
                  {" "}
                  This store is <strong className="text-navy">private</strong>,
                  so images are streamed back through the site rather than
                  served from the Blob CDN — correct, and a little slower on
                  first load. A public store would let them come straight from
                  the CDN.
                </>
              ) : access === "public" ? (
                <>
                  {" "}
                  This store is <strong className="text-navy">public</strong>,
                  so images are served straight from the Blob CDN.
                </>
              ) : (
                <> The store&apos;s access level is detected on first save.</>
              )}
            </>
          ) : (
            <>
              Uploads are stored on this server&apos;s filesystem, in{" "}
              <code className="text-navy">
                {process.env.INSIGHT_STORAGE_DIR ?? ".data/insights"}
              </code>
              . They survive redeployment as long as that directory is on
              persistent storage — a mounted volume rather than an ephemeral
              container filesystem. On a serverless host, set{" "}
              <code className="text-navy">BLOB_READ_WRITE_TOKEN</code> to switch
              to Vercel Blob instead.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
