import type { Metadata } from "next";
import Link from "next/link";
import BlogHeader from "../components/blog/BlogHeader";
import "./blog.css";

export const metadata: Metadata = { alternates: { languages: {}, types: { "application/rss+xml": "/feed.xml" } } };
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <div className="blog-site"><a href="#blog-main" className="blog-skip-link">본문으로 이동</a><BlogHeader />{children}<footer className="blog-footer"><Link href="/">JUNSEOK KIM</Link><div><Link href="/blog">Blog</Link><a href="/feed.xml">RSS</a><a href="mailto:jskim9536@gmail.com">Email</a></div></footer></div>;
}
