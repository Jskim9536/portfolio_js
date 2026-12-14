import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { getPosts, getPost } from "../lib/blog";

async function fixture(files: Record<string, string>, run: (dir: string) => Promise<void>) {
  const dir = await mkdtemp(path.join(tmpdir(), "portfolio-blog-"));
  try {
    await Promise.all(Object.entries(files).map(([name, content]) => writeFile(path.join(dir, name), content)));
    await run(dir);
  } finally { await rm(dir, { recursive: true }); }
}
const post = (date: string, extra = "") => `---\ntitle: 테스트 글\ndescription: 글 요약입니다.\npublishedAt: "${date}"\n${extra}\n---\n## 본문\n\n내용입니다.\n`;

test("draft posts are absent from listings and direct lookup", async () => {
  await fixture({ "draft.mdx": post("2026-12-14", "draft: true"), "public.mdx": post("2026-12-13") }, async dir => {
    assert.deepEqual((await getPosts(dir)).map(p => p.slug), ["public"]);
    assert.equal(await getPost("draft", dir), undefined);
  });
});
test("posts sort newest first and images are optional", async () => {
  await fixture({ "old.mdx": post("2026-11-01"), "new.mdx": post("2026-12-14", 'image: "/blog/cover.png"\nimageAlt: "설명"') }, async dir => {
    const posts = await getPosts(dir);
    assert.deepEqual(posts.map(p => p.slug), ["new", "old"]);
    assert.equal(posts[0].image, "/blog/cover.png");
    assert.equal(posts[1].image, undefined);
    assert.match((await getPost("old", dir))!.content, /## 본문/);
  });
});
test("impossible dates fail rather than silently publishing incorrect metadata", async () => {
  await fixture({ "bad.mdx": post("2026-02-30") }, async dir => {
    await assert.rejects(getPosts(dir), /publishedAt/);
  });
});
test("unsafe slugs cannot read outside the post directory", async () => {
  for (const slug of ["../secret", "a/b", "%2e%2e", ""]) assert.equal(await getPost(slug), undefined);
});
test("YAML cannot silently normalize an unquoted impossible date", async () => {
  for (const value of ["2026-02-30", "2026-13-01"]) {
    await fixture({ "bad.mdx": post(value).replace(`"${value}"`, value) }, async dir => {
      await assert.rejects(getPosts(dir), /publishedAt/);
    });
  }
});
test("posts published on the same date sort by original publication time", async () => {
  await fixture({
    "a-morning.mdx": post("2026-04-07", 'publishedTime: "2026-04-07T00:48:55+09:00"'),
    "z-evening.mdx": post("2026-04-07", 'publishedTime: "2026-04-07T22:33:00+09:00"'),
  }, async dir => {
    assert.deepEqual((await getPosts(dir)).map(p => p.slug), ["z-evening", "a-morning"]);
  });
});

test("plain originals retain literal text and reject unsupported formats", async () => {
  await fixture({ "original.mdx": post("2026-12-14", 'bodyFormat: "plain"') + '\n<script>literal</script> {text} #tag\n' }, async dir => {
    const original = await getPost("original", dir);
    assert.equal(original!.bodyFormat, "plain");
    assert.match(original!.content, /<script>literal<\/script> \{text\} #tag/);
  });
  await fixture({ "bad.mdx": post("2026-12-14", 'bodyFormat: "html"') }, async dir => {
    await assert.rejects(getPosts(dir), /bodyFormat/);
  });
});
