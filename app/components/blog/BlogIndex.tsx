import Link from "next/link";
import type { PostSummary } from "@/lib/blog";
import { blogPagePath } from "@/lib/blog-pagination";
import PostList from "./PostList";

export default function BlogIndex({ posts, currentPage, totalPages }: { posts: PostSummary[]; currentPage: number; totalPages: number }) {
  return <main id="blog-main" className="blog-index">
    <header className="blog-index-heading"><h1>생각을 글로 남깁니다.</h1><p>경험에서 발견한 인사이트와 그 과정의 기록입니다.</p></header>
    {posts.length ? <PostList posts={posts} /> : <div className="blog-empty"><h2>첫 번째 글을 준비하고 있습니다.</h2><p>생각이 한 편의 글이 되면 이곳에서 만나실 수 있습니다.</p></div>}
    {totalPages > 1 && <nav className="blog-pagination" aria-label="블로그 페이지">
      {currentPage > 1 && <Link href={blogPagePath(currentPage - 1)} rel="prev">이전</Link>}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => <Link key={page} href={blogPagePath(page)} aria-current={page === currentPage ? "page" : undefined} aria-label={`${page}페이지`}>{page}</Link>)}
      {currentPage < totalPages && <Link href={blogPagePath(currentPage + 1)} rel="next">다음</Link>}
    </nav>}
  </main>;
}
