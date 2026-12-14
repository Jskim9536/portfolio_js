import Image from "next/image";
import Link from "next/link";
import type { PostSummary } from "@/lib/blog";

export default function PostList({ posts }: { posts: PostSummary[] }) {
  return <div className="blog-post-list">{posts.map(post => (
    <article className={`blog-post-row${post.image ? " has-image" : ""}`} key={post.slug}>
      <Link href={`/blog/${post.slug}`} className="blog-post-link">
        <div className="blog-post-copy">
          <h2>{post.title}</h2>
          <p>{post.description}</p>
          <div className="blog-post-meta"><time dateTime={post.publishedAt}>{post.publishedAt.replaceAll("-", ".")}</time>{post.tags.length > 0 && <span>{post.tags.join(" · ")}</span>}</div>
        </div>
        {post.image && <div className="blog-post-thumbnail"><Image src={post.image} alt={post.imageAlt ?? ""} fill sizes="(max-width: 600px) calc(100vw - 48px), 260px" /></div>}
      </Link>
    </article>
  ))}</div>;
}
