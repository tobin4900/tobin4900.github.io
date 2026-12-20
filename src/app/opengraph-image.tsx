export const dynamic = "force-static";

import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: websites for local businesses`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f6f3ec", color: "#1c1a16", padding: 80 }}>
        <div style={{ fontSize: 30, color: "#5c574d" }}>{site.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -2 }}>Landing page websites for local businesses.</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#b23a1c" }}>{`As low as ${site.startingPrice} · Price is negotiable`}</div>
        </div>
      </div>
    ),
    size,
  );
}
