import assert from "node:assert/strict";
import test from "node:test";
import { articleMetadata, articleJsonLd, serializeJsonLd, buildFeed } from "../lib/blog-seo";
const post = { slug: "first-post", title: 'A < B & "C"', description: "짧은 글 요약", publishedAt: "2026-12-14", tags: [], content: "## 본문" };

test("article metadata points to its own canonical and provides an image without requiring a cover", () => {
  const metadata = articleMetadata(post);
  assert.equal(metadata.alternates?.canonical, "https://junseok.vercel.app/blog/first-post");
  assert.deepEqual(metadata.alternates?.languages, {});
  assert.equal(metadata.description, "짧은 글 요약");
  assert.deepEqual(metadata.openGraph?.images, [{ url: "https://junseok.vercel.app/blog/opengraph-image", width: 1200, height: 630, alt: post.title }]);
});
test("structured data has the article URL, author and dates and cannot terminate a script", () => {
  const data = articleJsonLd({ ...post, title: "</script><script>alert(1)</script>" });
  const encoded = serializeJsonLd(data);
  assert.ok(!encoded.includes("</script>"));
  const decoded = JSON.parse(encoded);
  assert.equal(decoded[0].mainEntityOfPage, "https://junseok.vercel.app/blog/first-post");
  assert.equal(decoded[0].author.name, "김준석");
  assert.equal(decoded[0].datePublished, "2026-12-14");
});
test("RSS escapes XML characters and uses stable article URLs", () => {
  const feed = buildFeed([post]);
  assert.match(feed, /A &lt; B &amp; &quot;C&quot;/);
  assert.match(feed, /<guid isPermaLink="true">https:\/\/junseok.vercel.app\/blog\/first-post<\/guid>/);
});
test("unknown publication times are omitted rather than presented as midnight", () => {
  const metadata = articleMetadata(post);
  assert.ok(!("publishedTime" in (metadata.openGraph ?? {})));
  assert.doesNotMatch(buildFeed([post]), /<pubDate>/);
});
test("known publication times are retained in metadata and RSS", () => {
  const timedPost = { ...post, publishedTime: "2026-12-14T14:30:00+09:00" };
  const data = JSON.parse(serializeJsonLd(articleJsonLd(timedPost)));
  assert.equal(data[0].datePublished, "2026-12-14T14:30:00+09:00");
  assert.match(buildFeed([timedPost]), /Mon, 14 Dec 2026 05:30:00 GMT/);
});
