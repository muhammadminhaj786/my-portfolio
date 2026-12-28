import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#14201a",
          borderRadius: 14,
          color: "#f0a31b",
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: -2,
        }}
      >
        MM
      </div>
    ),
    { ...size },
  );
}
