/**
 * One block of JSON-LD.
 *
 * Structured data has to be in the server-rendered HTML: Google will execute
 * JavaScript, but entity resolution should not wait on a render queue, and
 * every page that carries schema here is statically prerendered anyway.
 *
 * `JSON.stringify` escapes nothing that can close a script tag except `<`, so
 * the one sequence that could is neutralised below. The data is ours, not a
 * visitor's, but the escape costs nothing and removes the question.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
