import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  // Safe zone for maskable: keep mark in the center ~60–80%
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0D9488",
        }}
      >
        <div
          style={{
            width: 200,
            height: 200,
            borderRadius: 999,
            background: "#FFFFFF",
            display: "flex",
          }}
        />
      </div>
    ),
    { width: 512, height: 512 }
  );
}
