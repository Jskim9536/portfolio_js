import Image from "next/image";
import type { ComponentPropsWithoutRef } from "react";

function PostImage({ src, alt = "", ...props }: ComponentPropsWithoutRef<"img">) {
  if (typeof src !== "string") return null;
  // Article assets live in public/blog. Intrinsic dimensions preserve the source aspect ratio.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} src={src} alt={alt} loading="lazy" decoding="async" className="blog-inline-image" />;
}
function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return <figure><PostImage src={src} alt={alt} />{caption && <figcaption>{caption}</figcaption>}</figure>;
}
function Cover({ src, alt }: { src: string; alt: string }) {
  return <div className="blog-cover"><Image src={src} alt={alt} fill sizes="(max-width: 748px) calc(100vw - 48px), 700px" priority /></div>;
}
export { Cover };
export const mdxComponents = {
  img: PostImage, Figure,
  h1: (props: ComponentPropsWithoutRef<"h2">) => <h2 {...props} />,
  table: (props: ComponentPropsWithoutRef<"table">) => <div className="blog-table-scroll" tabIndex={0} role="region" aria-label="표"><table {...props} /></div>,
};
