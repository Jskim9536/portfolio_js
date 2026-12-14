import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://junseok.vercel.app"),
  title: "김준석 | 프로덕트 오너",
  description:
    "회사 운영 비용을 줄이고 매출을 성장시키는 프로덕트 오너 김준석입니다. 창업과 글로벌 커머스 운영 경험, AI를 활용한 제품 개발·운영 개선 사례를 소개합니다.",
  alternates: { canonical: "/", languages: { ko: "/", en: "/en" } },
  openGraph: {
    title: "김준석 | 프로덕트 오너",
    description: "회사 운영 비용 절감과 매출 성장으로 이어진 제품 기획·출시·운영 개선 사례를 소개합니다.",
    url: "https://junseok.vercel.app",
    siteName: "Junseok Kim Portfolio",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("portfolio-theme")||"system";var r=t==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):t;document.documentElement.dataset.theme=t;document.documentElement.dataset.resolvedTheme=r}catch(e){document.documentElement.dataset.theme="system"}`,
          }}
        />
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "wb1ucwj65s");`,
          }}
        />
      </head>
      <body className="bg-surface text-on-surface">
        {children}
      </body>
    </html>
  );
}
