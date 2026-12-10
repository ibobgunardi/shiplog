import { ImageResponse } from "next/og";

export const alt = "Bobi Gunardi, full-stack engineer: builds it, ships it, keeps it running";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stats = [
  ["45+", "releases in 4 weeks"],
  ["60", "extension versions"],
  ["30", "merged OSS PRs"],
  ["6", "prod services run"],
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0c0b",
          backgroundImage: "radial-gradient(circle at 15% 0%, rgba(91,227,143,0.22), transparent 55%)",
          color: "#e7ece9",
          padding: "64px 72px",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#5be38f" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#5be38f" }} />
          shiplog / bobi-gunardi
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, fontFamily: "sans-serif" }}>Bobi Gunardi</div>
          <div style={{ fontSize: 38, color: "#8d9a93", marginTop: 8, fontFamily: "sans-serif" }}>
            Full-stack engineer. Builds it, ships it, keeps it running.
          </div>
          <div style={{ fontSize: 26, color: "#5d6a63", marginTop: 18 }}>Laravel · React/TypeScript · Go · Docker · AI agents</div>
        </div>
        <div style={{ display: "flex", gap: 18 }}>
          {stats.map(([v, l]) => (
            <div
              key={l}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                border: "1px solid #2a3530",
                borderRadius: 14,
                padding: "18px 22px",
                background: "#101412",
              }}
            >
              <div style={{ fontSize: 46, fontWeight: 700, color: "#e7ece9", fontFamily: "sans-serif" }}>{v}</div>
              <div style={{ fontSize: 20, color: "#8d9a93" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
