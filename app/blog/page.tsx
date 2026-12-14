import type { Metadata } from "next";
import { getPostSummaries } from "@/lib/blog";
import BlogIndex from "../components/blog/BlogIndex";
import { paginatePosts } from "@/lib/blog-pagination";

export const metadata: Metadata = {
  title: "Blog | 김준석", description: "기획을 시작할 때 던진 질문부터 AI로 팀의 업무 방식을 바꾼 경험까지, 일하며 배운 점을 씁니다.",
  alternates: { canonical: "/blog", languages: {} },
  openGraph: { title: "Blog | 김준석", description: "기획을 시작할 때 던진 질문부터 AI로 팀의 업무 방식을 바꾼 경험까지, 일하며 배운 점을 씁니다.", url: "/blog", type: "website", locale: "ko_KR", siteName: "Junseok Kim Blog" },
  twitter: { card: "summary_large_image", title: "Blog | 김준석", description: "기획을 시작할 때 던진 질문부터 AI로 팀의 업무 방식을 바꾼 경험까지, 일하며 배운 점을 씁니다." },
};
export default async function BlogPage() {
  const page = paginatePosts(await getPostSummaries(), 1)!;
  return <BlogIndex {...page} />;
}
