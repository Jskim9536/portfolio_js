import { ImageResponse } from "next/og";
export const alt = "Junseok Kim Blog — Notes & insights";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#f7f9fc", color: "#13203b" }}><div style={{ fontSize: 28, fontWeight: 700 }}>JUNSEOK KIM</div><div style={{ display: "flex", flexDirection: "column", gap: 16 }}><div style={{ fontSize: 104, fontWeight: 700 }}>Blog</div><div style={{ fontSize: 32, color: "#5c6880" }}>Notes & insights.</div></div><div style={{ fontSize: 24, color: "#2358d7" }}>junseok.vercel.app/blog</div></div>, size);
}
