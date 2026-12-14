import type { Metadata } from "next";
import { getPostSummaries } from "@/lib/blog";
import BlogIndex from "../components/blog/BlogIndex";
import { paginatePosts } from "@/lib/blog-pagination";

export const metadata: Metadata = {
  title: "Blog | 김준석", description: "김준석의 인사이트와 기록을 모은 블로그입니다.",
  alternates: { canonical: "/blog", languages: {} },
  openGraph: { title: "Blog | 김준석", description: "김준석의 인사이트와 기록", url: "/blog", type: "website", locale: "ko_KR", siteName: "Junseok Kim Blog" },
  twitter: { card: "summary_large_image", title: "Blog | 김준석", description: "김준석의 인사이트와 기록" },
};
export default async function BlogPage() {
  const page = paginatePosts(await getPostSummaries(), 1)!;
  return <BlogIndex {...page} />;
}
