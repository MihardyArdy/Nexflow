import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Nexflow — AI Agent &amp; Otomasi untuk UMKM Indonesia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social share card (auto-wired by Next's file convention into og:image &
 * twitter:image). Rendered at build time — no runtime cost. Satori-safe:
 * flexbox only, no blur/filter.
 */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/icon-192.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(900px 500px at 80% -10%, rgba(16,185,129,0.35), transparent 60%), linear-gradient(180deg, #070707, #050505)",
          color: "#ededed",
          fontFamily: "sans-serif",
        }}
      >
        {/* brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders its own image. */}
          <img src={logoSrc} alt="" width={64} height={64} />
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>
            Nexflow
          </div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            <div style={{ display: "flex" }}>AI Agent &amp; Otomasi</div>
            <div style={{ display: "flex" }}>
              <span>untuk&nbsp;</span>
              <span style={{ color: "#34d399" }}>UMKM Indonesia</span>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#a3a3a3", maxWidth: 880 }}>
            AI Agent WhatsApp untuk menjawab pelanggan, serta otomasi
            harian — langsung di WhatsApp.
          </div>
        </div>

        {/* footer tags */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {["Katalog", "Stok", "Penawaran"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid rgba(16,185,129,0.4)",
                backgroundColor: "rgba(16,185,129,0.1)",
                color: "#34d399",
                fontSize: 24,
                fontWeight: 600,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
