import { ImageResponse } from "next/og";

import { getSite } from "@/lib/data";
import { OG_IMAGE_SIZE } from "@/lib/seo/og";
import { withPreset } from "@/theme/tokens";

export const dynamic = "force-static";

export async function GET() {
  const site = await getSite();
  const og = withPreset(site.theme.colorPreset).og;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: `linear-gradient(135deg, ${og.from} 0%, ${og.to} 100%)`,
          color: og.text,
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, opacity: 0.85 }}>
          {site.contact.address.city}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 400, lineHeight: 1.05 }}>
            {site.business.name}
          </div>
          <div style={{ display: "flex", fontSize: 38, opacity: 0.9, lineHeight: 1.25 }}>
            {site.business.tagline}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, opacity: 0.85 }}>
          {site.url.replace(/^https?:\/\//, "")}
        </div>
      </div>
    ),
    OG_IMAGE_SIZE,
  );
}
