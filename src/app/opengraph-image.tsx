import { ImageResponse } from "next/og";

export const alt = "SpecSpy: specs, leaks and tech news";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social-share image for every page that doesn't set its own. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0b0f17 0%, #1e1b4b 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 800, display: "flex" }}>
          Spec<span style={{ color: "#818cf8" }}>Spy</span>
        </div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#cbd5e1" }}>
          Specs · Leaks · Comparisons for phones, laptops & watches
        </div>
      </div>
    ),
    size,
  );
}
