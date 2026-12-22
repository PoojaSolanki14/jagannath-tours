import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Preview image when a page is shared on WhatsApp, Facebook, etc. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 90px", background: "#7A1F1F", color: "#ffffff" }}>
        <div style={{ display: "flex", color: "#F2A51A", fontSize: 30, letterSpacing: 6, textTransform: "uppercase" }}>Dwarka · Gujarat</div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, marginTop: 24, lineHeight: 1.1 }}>{site.name}</div>
        <div style={{ display: "flex", width: 140, height: 6, background: "#F2A51A", marginTop: 34 }} />
        <div style={{ display: "flex", fontSize: 40, marginTop: 34, color: "rgba(255,255,255,0.85)" }}>{site.tagline}</div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 18, color: "rgba(255,255,255,0.6)" }}>Tempo Traveller · Tour Packages · Airport Transfers · Outstation Taxi</div>
      </div>
    ),
    size,
  );
}
