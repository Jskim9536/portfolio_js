import type { Metadata } from "next";
import PortfolioPage from "../components/PortfolioPage";
import { getPostSummaries } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Junseok Kim | Product Owner",
  description: "Product Owner working on EV charging services and using AI to improve product development and operations. Explore my work in product delivery, entrepreneurship, and global commerce.",
  alternates: { canonical: "/en", languages: { ko: "/", en: "/en" } },
};

export default async function EnglishHome() {
  return <PortfolioPage locale="en" posts={await getPostSummaries()} />;
}
