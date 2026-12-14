import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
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
            width: 220,
            height: 220,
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
