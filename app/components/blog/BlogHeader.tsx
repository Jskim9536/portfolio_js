import Link from "next/link";

export default function BlogHeader() {
  return <header className="site-header blog-header"><nav className="site-nav" aria-label="주요 메뉴">
    <Link href="/" className="wordmark">JUNSEOK KIM</Link>
    <div className="blog-nav-links"><Link href="/">Portfolio</Link><Link href="/blog" aria-current="page">Blog</Link></div>
  </nav></header>;
}
