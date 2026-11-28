"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const LIMITS = { title: 140, standfirst: 400, sourceName: 120 };
/* Google shows roughly this much of a title and this much of a description,
   and cuts the rest. Neither is a limit — a headline is allowed to be long —
   so this reads as a warning, not a refusal. */
const SHOWN = { title: 70, standfirst: 155 };

/**
 * One news slot: headline, summary, body, and who reported it.
 *
 * What is published here appears at /news/<headline-slug> as industry news,
 * not at /insights — those four essays are Zafieon's own writing and are no
 * longer overwritten by this form.
 *
 * Separate component, separate endpoint, separate save. Nothing here sends an
 * image and nothing in `SlotEditor` sends text, which is what makes the two
 * genuinely independent — replacing artwork cannot disturb copy, and editing
 * copy cannot disturb artwork.
 *
 * An empty field means "use what shipped with the build", not "publish
 * nothing". That is stated on the form rather than left to be discovered, and
 * it is why **Restore original text** and clearing every field do the same
 * thing.
 */
export default function TextEditor({
  slot,
  shipped,
  override,
}: {
  slot: number;
  /** What the build ships, shown as the placeholder and the reset target. */
  shipped: { title: string; standfirst: string; body: string[] };
  /** What is currently stored, if anything. */
  override: {
    title?: string;
    standfirst?: string;
    body?: string[];
    sourceName?: string;
    sourceUrl?: string;
  } | null;
}) {
  const router = useRouter();

  const [title, setTitle] = useState(override?.title ?? "");
  const [standfirst, setStandfirst] = useState(override?.standfirst ?? "");
  const [body, setBody] = useState((override?.body ?? []).join("\n\n"));
  const [sourceName, setSourceName] = useState(override?.sourceName ?? "");
  const [sourceUrl, setSourceUrl] = useState(override?.sourceUrl ?? "");
  const [busy, setBusy] = useState<false | "save" | "reset">(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  // A save elsewhere on the page triggers router.refresh(), which re-renders
  // this component with new props. Adopt them rather than holding a stale
  // draft — but only when the stored value actually changed.
  const storedKey = JSON.stringify(override ?? {});
  const [seen, setSeen] = useState(storedKey);
  if (seen !== storedKey) {
    setSeen(storedKey);
    setTitle(override?.title ?? "");
    setStandfirst(override?.standfirst ?? "");
    setBody((override?.body ?? []).join("\n\n"));
    setSourceName(override?.sourceName ?? "");
    setSourceUrl(override?.sourceUrl ?? "");
  }

  const dirty =
    title !== (override?.title ?? "") ||
    standfirst !== (override?.standfirst ?? "") ||
    body !== (override?.body ?? []).join("\n\n") ||
    sourceName !== (override?.sourceName ?? "") ||
    sourceUrl !== (override?.sourceUrl ?? "");

  // Warn before losing an unsaved edit — this is the one place on the site
  // where somebody might type a paragraph and navigate away.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  async function save() {
    setBusy("save");
    setError(null);
    setDone(null);
    try {
      const res = await fetch("/api/admin/insight-text", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          slot,
          title,
          standfirst,
          body,
          sourceName,
          sourceUrl,
        }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!json.ok) throw new Error(json.error ?? "Save failed.");
      setDone("Saved. The website is showing this text now.");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed.");
    } finally {
      setBusy(false);
    }
  }

  async function reset() {
    setBusy("reset");
    setError(null);
    setDone(null);
    try {
      const res = await fetch(`/api/admin/insight-text?slot=${slot}`, {
        method: "DELETE",
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!json.ok) throw new Error(json.error ?? "Could not restore.");
      setTitle("");
      setStandfirst("");
      setBody("");
      setSourceName("");
      setSourceUrl("");
      setDone("Restored the text that ships with the build.");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not restore.");
    } finally {
      setBusy(false);
    }
  }

  const counter = (value: string, max: number, shown?: number) => (
    <span
      className={`text-[0.68rem] tabular-nums ${
        value.length > max
          ? "text-magenta-600"
          : shown && value.length > shown
            ? "text-navy"
            : "text-muted-light"
      }`}
      title={
        shown && value.length > shown
          ? `Google shows about ${shown} characters and cuts the rest.`
          : undefined
      }
    >
      {value.length}/{max}
      {shown && value.length > shown && value.length <= max ? (
        <span className="ml-2 tracking-[0.1em] uppercase">
          over {shown} shown
        </span>
      ) : null}
    </span>
  );

  const field =
    "mt-2.5 w-full border border-line bg-paper px-3.5 py-2.5 text-[0.88rem] leading-[1.6] text-navy placeholder:text-muted-light focus:border-navy focus:outline-none";

  return (
    <div className="border-t border-line px-6 py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-[0.7rem] font-semibold tracking-[0.16em] text-navy uppercase">
          Text
        </h3>
        <span className="text-[0.7rem] text-muted-light">
          {override ? "Edited" : "Original text"}
        </span>
      </div>

      <p className="mt-3 text-[0.78rem] leading-[1.6] text-muted-light">
        A title publishes this slot to{" "}
        <span className="text-navy">Industry News</span>; its web address comes
        from the title, so renaming a published story changes its link. Clear
        the title to unpublish it. The image above is saved separately.
      </p>

      <label className="mt-5 block">
        <span className="flex items-baseline justify-between">
          <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted-light uppercase">
            Title
          </span>
          {counter(title, LIMITS.title, SHOWN.title)}
        </span>
        <input
          type="text"
          value={title}
          maxLength={LIMITS.title + 40}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={shipped.title}
          className={field}
        />
      </label>

      <label className="mt-5 block">
        <span className="flex items-baseline justify-between">
          <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted-light uppercase">
            Description
          </span>
          {counter(standfirst, LIMITS.standfirst, SHOWN.standfirst)}
        </span>
        <textarea
          value={standfirst}
          rows={3}
          maxLength={LIMITS.standfirst + 100}
          onChange={(e) => setStandfirst(e.target.value)}
          placeholder={shipped.standfirst}
          className={`${field} resize-y`}
        />
      </label>

      <label className="mt-5 block">
        <span className="flex items-baseline justify-between">
          <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted-light uppercase">
            Article body
          </span>
          <span className="text-[0.68rem] text-muted-light">
            Blank line between paragraphs
          </span>
        </span>
        <textarea
          value={body}
          rows={8}
          onChange={(e) => setBody(e.target.value)}
          placeholder={shipped.body.join("\n\n")}
          className={`${field} resize-y`}
        />
      </label>

      <div className="mt-6 border-t border-line pt-5">
        <p className="text-[0.78rem] leading-[1.6] text-muted-light">
          Where this came from. A summary of someone else&rsquo;s reporting
          should say whose it is — it is printed on the story and sent to
          search engines as the citation.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="mt-4 block">
            <span className="flex items-baseline justify-between">
              <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted-light uppercase">
                Source
              </span>
              {counter(sourceName, LIMITS.sourceName)}
            </span>
            <input
              type="text"
              value={sourceName}
              maxLength={LIMITS.sourceName + 20}
              onChange={(e) => setSourceName(e.target.value)}
              placeholder="e.g. Reuters"
              className={field}
            />
          </label>

          <label className="mt-4 block">
            <span className="flex items-baseline justify-between">
              <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted-light uppercase">
                Source link
              </span>
              <span className="text-[0.68rem] text-muted-light">Optional</span>
            </span>
            <input
              type="url"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://"
              className={field}
            />
          </label>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-[0.82rem] leading-[1.6] text-magenta-600">
          {error}
        </p>
      )}
      {done && !error && (
        <p role="status" className="mt-4 text-[0.82rem] leading-[1.6] text-muted">
          {done}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={save}
          disabled={busy !== false || !dirty}
          className="bg-navy px-6 py-3 text-[0.66rem] font-semibold tracking-[0.16em] text-white uppercase transition-colors duration-400 hover:bg-navy-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {busy === "save" ? "Saving…" : "Save text"}
        </button>

        {override && (
          <button
            type="button"
            onClick={reset}
            disabled={busy !== false}
            className="border border-line px-6 py-3 text-[0.66rem] font-semibold tracking-[0.16em] text-muted uppercase transition-colors duration-400 hover:border-navy/40 hover:text-navy disabled:opacity-40"
          >
            {busy === "reset" ? "Restoring…" : "Restore original text"}
          </button>
        )}

        {dirty && (
          <span className="text-[0.72rem] text-magenta-600">Unsaved changes</span>
        )}
      </div>
    </div>
  );
}
