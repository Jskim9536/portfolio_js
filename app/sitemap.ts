import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/blog-seo";
import { POSTS_PER_PAGE, blogPagePath } from "@/lib/blog-pagination";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [{ url: SITE_URL, alternates: { languages: { ko: SITE_URL, en: `${SITE_URL}/en` } } }, { url: `${SITE_URL}/en`, alternates: { languages: { ko: SITE_URL, en: `${SITE_URL}/en` } } }, { url: `${SITE_URL}/blog` }, ...Array.from({ length: Math.max(0, Math.ceil(posts.length / POSTS_PER_PAGE) - 1) }, (_, i) => ({ url: `${SITE_URL}${blogPagePath(i + 2)}` })), ...posts.map(post => ({ url: `${SITE_URL}/blog/${post.slug}`, lastModified: `${post.updatedAt ?? post.publishedAt}T00:00:00+09:00` }))];
}
