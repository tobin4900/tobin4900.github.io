export const dynamic = "force-static";

import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#b23a1c" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 118, height: 96, border: "9px solid #f6f3ec", borderRadius: 14, alignItems: "center" }}>
          <div style={{ display: "flex", width: "100%", height: 9, background: "#f6f3ec", marginTop: 18 }} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 12 }}>
            <div style={{ display: "flex", width: 42, height: 10, background: "#f6f3ec", borderRadius: 5 }} />
            <div style={{ display: "flex", width: 10, height: 26, background: "#f6f3ec", marginTop: -1 }} />
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
