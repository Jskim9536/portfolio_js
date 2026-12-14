import type { Metadata } from "next";
import type { PostSummary } from "./blog";
export const SITE_URL = "https://junseok.vercel.app";
export function articleMetadata(post: PostSummary): Metadata {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const imageUrl = `${SITE_URL}${post.image ?? "/blog/opengraph-image"}`;
  const images = [{ url: imageUrl, ...(!post.image ? { width: 1200, height: 630 } : {}), alt: post.imageAlt ?? post.title }];
  return {
    title: `${post.title} | 김준석`, description: post.description,
    authors: [{ name: "김준석", url: SITE_URL }],
    alternates: { canonical: url, languages: {} },
    openGraph: { type: "article", title: post.title, description: post.description, url, siteName: "Junseok Kim Blog", locale: "ko_KR", ...(post.publishedTime ? { publishedTime: post.publishedTime, ...(!post.updatedAt ? { modifiedTime: post.publishedTime } : {}) } : {}), authors: [SITE_URL], images },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [imageUrl] },
  };
}
export function articleJsonLd(post: PostSummary): unknown {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return [
    { "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${url}#article`, headline: post.title, description: post.description,
      mainEntityOfPage: url, url, inLanguage: "ko-KR", datePublished: post.publishedTime ?? post.publishedAt, dateModified: post.updatedAt ?? post.publishedTime ?? post.publishedAt,
      author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "김준석", url: SITE_URL },
      image: `${SITE_URL}${post.image ?? "/blog/opengraph-image"}`, keywords: post.tags.join(", "),
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ] },
  ];
}
export function serializeJsonLd(data: unknown): string { return JSON.stringify(data).replace(/</g, "\\u003c"); }
function xml(value: string): string {
  return value.replace(/[<>&"']/g, char => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[char]!);
}
export function buildFeed(posts: PostSummary[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>김준석의 블로그</title><link>${SITE_URL}/blog</link><description>김준석의 인사이트와 기록</description><language>ko-KR</language><atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>${posts.map(post => {
    const url = `${SITE_URL}/blog/${post.slug}`;
    return `<item><title>${xml(post.title)}</title><description>${xml(post.description)}</description><link>${url}</link><guid isPermaLink="true">${url}</guid>${post.publishedTime ? `<pubDate>${new Date(post.publishedTime).toUTCString()}</pubDate>` : ""}</item>`;
  }).join("")}</channel></rss>`;
}
