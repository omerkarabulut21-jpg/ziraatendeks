import { ImageResponse } from "next/og";

export const alt = "Hal Fiyatları | Güncel Sebze ve Meyve Fiyatları";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ alignItems: "center", background: "linear-gradient(135deg, #14532d, #166534)", color: "white", display: "flex", height: "100%", padding: "72px", width: "100%" }}><div style={{ display: "flex", flexDirection: "column" }}><div style={{ color: "#bbf7d0", fontSize: 30, fontWeight: 700, letterSpacing: 5 }}>GUNLUK HAL FIYATLARI</div><div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -3, lineHeight: 1.05, marginTop: 26 }}>Piyasayi net gorun.</div><div style={{ color: "#dcfce7", fontSize: 34, marginTop: 28 }}>Sebze ve meyve fiyatlari, tek bakista.</div></div></div>, size);
}
