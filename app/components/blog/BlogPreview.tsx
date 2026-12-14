import Link from "next/link";
import type { PostSummary } from "@/lib/blog";
import PostList from "./PostList";

export default function BlogPreview({ posts, locale }: { posts: PostSummary[]; locale: "ko" | "en" }) {
  return <section className="blog-preview section-shell" id="blog" aria-labelledby="blog-preview-title">
    <div className="blog-preview-heading"><div><h2 id="blog-preview-title">Blog</h2><p>{locale === "ko" ? "기획을 시작할 때 던진 질문부터 AI로 팀의 업무 방식을 바꾼 경험까지, 일하며 배운 점을 씁니다." : "Notes in Korean on product decisions, AI experiments and teamwork."}</p></div></div>
    {posts.length ? <PostList posts={posts.slice(0, 3)} /> : <p className="blog-preview-empty">{locale === "ko" ? "첫 번째 글을 준비하고 있습니다." : "The first article is on its way."}</p>}
    <div className="blog-preview-more"><Link className="text-link" href="/blog">{locale === "ko" ? "블로그 더보기" : "Read more on the blog"}<span aria-hidden="true"> ↗</span></Link></div>
  </section>;
}
