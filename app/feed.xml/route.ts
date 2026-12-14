import { getPostSummaries } from "@/lib/blog";
import { buildFeed } from "@/lib/blog-seo";
export const dynamic = "force-static";
export async function GET() { return new Response(buildFeed(await getPostSummaries()), { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "X-Content-Type-Options": "nosniff" } }); }
