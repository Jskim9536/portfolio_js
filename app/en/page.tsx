import type { Metadata } from "next";
import PortfolioPage from "../components/PortfolioPage";
import { getPostSummaries } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Junseok Kim | Product Owner",
  description: "Junseok Kim, Product Owner and former founder. Explore products I built and how they changed customer behavior, sales and team workflows.",
  alternates: { canonical: "/en", languages: { ko: "/", en: "/en" } },
  openGraph: {
    title: "Junseok Kim | Product Owner",
    description: "Junseok Kim, Product Owner and former founder. Explore products I built and how they changed customer behavior, sales and team workflows.",
    url: "/en",
    locale: "en_US",
    type: "website",
    siteName: "Junseok Kim Portfolio",
  },
};

export default async function EnglishHome() {
  return <PortfolioPage locale="en" posts={await getPostSummaries()} />;
}
