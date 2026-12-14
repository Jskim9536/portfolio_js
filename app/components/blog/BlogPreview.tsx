import Link from "next/link";
import type { PostSummary } from "@/lib/blog";
import PostList from "./PostList";

export default function BlogPreview({ posts, locale }: { posts: PostSummary[]; locale: "ko" | "en" }) {
  return <section className="blog-preview section-shell" id="blog" aria-labelledby="blog-preview-title">
    <div className="blog-preview-heading"><div><h2 id="blog-preview-title">{locale === "ko" ? "생각을 글로 남깁니다." : "Ideas, put into words."}</h2><p>{locale === "ko" ? "경험에서 발견한 인사이트와 그 과정의 기록입니다." : "Insights and notes along the way. Articles are written in Korean."}</p></div></div>
    {posts.length ? <PostList posts={posts.slice(0, 3)} /> : <p className="blog-preview-empty">{locale === "ko" ? "첫 번째 글을 준비하고 있습니다." : "The first article is on its way."}</p>}
    <div className="blog-preview-more"><Link className="text-link" href="/blog">{locale === "ko" ? "블로그 더보기" : "Read more on the blog"}<span aria-hidden="true"> ↗</span></Link></div>
  </section>;
}
