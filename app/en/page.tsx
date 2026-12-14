import type { Metadata } from "next";
import PortfolioPage from "../components/PortfolioPage";
import { getPostSummaries } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Junseok Kim | Product Owner",
  description: "Product Owner who reduces business operating costs and grows revenue through product planning, launches, and AI-assisted development and operations.",
  alternates: { canonical: "/en", languages: { ko: "/", en: "/en" } },
  openGraph: {
    title: "Junseok Kim | Product Owner",
    description: "Product planning, launches, and operational improvements that reduce business costs and support revenue growth.",
    url: "/en",
    locale: "en_US",
    type: "website",
    siteName: "Junseok Kim Portfolio",
  },
};

export default async function EnglishHome() {
  return <PortfolioPage locale="en" posts={await getPostSummaries()} />;
}
