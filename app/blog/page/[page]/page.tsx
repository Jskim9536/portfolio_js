import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getPostSummaries } from "@/lib/blog";
import { paginatePosts, POSTS_PER_PAGE, blogPagePath } from "@/lib/blog-pagination";
import BlogIndex from "@/app/components/blog/BlogIndex";

export const dynamicParams = false;
type Props = { params: Promise<{ page: string }> };
export async function generateStaticParams() {
  const posts = await getPostSummaries();
  return Array.from({ length: Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE)) }, (_, i) => ({ page: String(i + 1) }));
}
async function readPage(params: Props["params"]) {
  const { page } = await params;
  if (!/^[1-9]\d*$/.test(page)) notFound();
  if (page === "1") permanentRedirect("/blog");
  const result = paginatePosts(await getPostSummaries(), Number(page));
  if (!result) notFound();
  return result;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { currentPage } = await readPage(params);
  const title = `Blog · ${currentPage}페이지 | 김준석`;
  const description = "기획을 시작할 때 던진 질문부터 AI로 팀의 업무 방식을 바꾼 경험까지, 일하며 배운 점을 씁니다.";
  return { title, description, alternates: { canonical: blogPagePath(currentPage), languages: {} }, openGraph: { title, description, type: "website", url: blogPagePath(currentPage) }, twitter: { card: "summary_large_image", title, description } };
}
export default async function BlogPage({ params }: Props) {
  return <BlogIndex {...await readPage(params)} />;
}
