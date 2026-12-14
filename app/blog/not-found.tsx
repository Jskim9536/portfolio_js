import Link from "next/link";
export default function PostNotFound() {
  return <main id="blog-main" className="blog-index blog-empty"><h1>글을 찾을 수 없습니다.</h1><p>주소가 변경되었거나 아직 공개되지 않은 글입니다.</p><Link className="text-link" href="/blog">모든 글 보기</Link></main>;
}
