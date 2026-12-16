import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Tayyab Ahmed Janjua, Full Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#F3F0E8", color: "#15171A" }}>
        <div style={{ fontSize: 34, fontWeight: 600 }}>Tayyab Ahmed Janjua</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05, maxWidth: 980 }}>
            Full stack engineer who ships AI products, from interface to infrastructure.
          </div>
          <div style={{ fontSize: 30, color: "#0B6E66" }}>React · TypeScript · Python · Multi-agent LLMs · Docker · CI/CD</div>
        </div>
      </div>
    ),
    size,
  );
}
