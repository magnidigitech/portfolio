import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#F6F5F1",
          color: "#202020",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            <span>VVG</span>
            <span style={{ color: "#1e3a5f" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              color: "#616161",
              border: "1px solid #E8E7E3",
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
            }}
          >
            Edinburgh, UK · Open to UK Opportunities
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            I grow brands and build digital products.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#616161",
              lineHeight: 1.4,
            }}
          >
            Venkata Vivek Ghanta — Digital Marketing &amp; Growth Strategist
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 48,
            borderTop: "1px solid #E8E7E3",
            paddingTop: 28,
            fontSize: 20,
            color: "#202020",
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            <span style={{ fontWeight: 700, color: "#1e3a5f" }}>6.17M</span>
            <span>Organic Views</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <span style={{ fontWeight: 700, color: "#1e3a5f" }}>523</span>
            <span>Campaign Leads</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <span style={{ fontWeight: 700, color: "#1e3a5f" }}>30+</span>
            <span>Clients</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <span style={{ fontWeight: 700, color: "#1e3a5f" }}>7</span>
            <span>Team Members</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
