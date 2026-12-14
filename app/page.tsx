import PortfolioPage from "./components/PortfolioPage";
import { getPostSummaries } from "@/lib/blog";

export default async function Home() {
  return <PortfolioPage locale="ko" posts={await getPostSummaries()} />;
}
