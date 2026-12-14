import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { cache } from "react";
import { getPost, getPosts, formatPostDate } from "@/lib/blog";
import { articleMetadata, articleJsonLd, serializeJsonLd } from "@/lib/blog-seo";
import { mdxComponents, Cover } from "../../components/blog/MdxComponents";

const readPost = cache(getPost);
export const dynamicParams = false;
export async function generateStaticParams() { return (await getPosts()).map(post => ({ slug: post.slug })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await readPost((await params).slug);
  if (!post) notFound();
  return articleMetadata(post);
}
export default async function ArticlePage({ params }: Props) {
  const post = await readPost((await params).slug);
  if (!post) notFound();
  return <main id="blog-main" className="blog-article-shell">
    <nav className="blog-breadcrumb" aria-label="경로"><Link href="/blog">모든 글</Link><span aria-hidden="true">/</span><span>Blog</span></nav>
    <article><header className="blog-article-header"><h1>{post.title}</h1><p className="blog-description">{post.description}</p><div className="blog-byline"><time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time></div>{post.updatedAt && <p className="blog-updated">수정 <time dateTime={post.updatedAt}>{formatPostDate(post.updatedAt)}</time></p>}{post.tags.length > 0 && <ul className="blog-tags" aria-label="주제">{post.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}</header>
      {post.image && <Cover src={post.image} alt={post.imageAlt!} />}
      <div className="blog-prose">{post.bodyFormat === "plain" ? post.content.trim().split(/\n\s*\n/).map((paragraph, index) => <p className="blog-original-paragraph" key={index}>{paragraph}</p>) : <MDXRemote source={post.content} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />}</div>
      <footer className="blog-article-end"><Link href="/blog">모든 글 보기</Link></footer>
    </article>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd(post)) }} />
  </main>;
}
