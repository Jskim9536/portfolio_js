import assert from "node:assert/strict";
import test from "node:test";
import { paginatePosts, blogPagePath } from "../lib/blog-pagination";

test("pagination preserves newest-first input and covers every post exactly once", () => {
  const posts = Array.from({ length: 40 }, (_, i) => 40 - i);
  const pages = [1, 2, 3, 4].map(page => paginatePosts(posts, page));
  assert.deepEqual(pages.map(p => p!.posts.length), [12, 12, 12, 4]);
  assert.deepEqual(pages.flatMap(p => p!.posts), posts);
  assert.equal(pages[0]!.totalPages, 4);
});
test("invalid page numbers have no content, and the first page has one canonical URL", () => {
  for (const page of [0, -1, 1.5, NaN, 5]) assert.equal(paginatePosts(Array(40).fill(0), page), undefined);
  assert.equal(blogPagePath(1), "/blog");
  assert.equal(blogPagePath(2), "/blog/page/2");
  assert.deepEqual(paginatePosts([], 1), { posts: [], totalPages: 1, currentPage: 1 });
});
