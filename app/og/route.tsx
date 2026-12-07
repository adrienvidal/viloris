import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { META } from "@/lib/data";

const T = META.image;
const COLORS = {
  background: "#1b232d",
  foreground: "#f6f3ef",
  primary: "#60a7d6",
  muted: "#9ba6b2",
};

export async function GET() {
  const photo = await readFile(join(process.cwd(), "app/og/adrien.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "1200px",
        height: "630px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px",
        backgroundColor: COLORS.background,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {/* Top: domain */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: COLORS.primary,
          }}
        />
        <span
          style={{
            color: COLORS.primary,
            fontSize: "18px",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          {T.domain}
        </span>
      </div>

      {/* Middle: headline */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            color: COLORS.foreground,
            fontSize: "72px",
            fontWeight: 700,
            lineHeight: 1.05,
          }}
        >
          <span>{T.headline}</span>
          <span style={{ color: COLORS.primary }}>{T.headline_accent}</span>
        </div>
        <div style={{ color: COLORS.muted, fontSize: "28px", lineHeight: 1.4 }}>{T.sub}</div>
      </div>

      {/* Bottom: founder */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <img
            src={photoSrc}
            alt=""
            width={72}
            height={72}
            style={{ borderRadius: "16px", objectFit: "cover" }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ color: COLORS.foreground, fontSize: "22px", fontWeight: 600 }}>
              {T.name}
            </span>
            <span style={{ color: COLORS.muted, fontSize: "18px" }}>{T.role}</span>
          </div>
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
