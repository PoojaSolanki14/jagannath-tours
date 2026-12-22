import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Browser tab icon: haldi "J" on kumkum (until a real logo file is provided). */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#7A1F1F", borderRadius: 14, color: "#F2A51A", fontSize: 44, fontWeight: 700, fontFamily: "serif" }}>
        J
      </div>
    ),
    size,
  );
}
