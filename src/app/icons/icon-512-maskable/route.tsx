import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  // Maskable icons need safe zone — keep content in center ~80%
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
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 200,
            height: 200,
            borderRadius: 999,
            background: "#FFFFFF",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 10,
            height: 80,
            background: "#CCFBF1",
            top: 100,
            borderRadius: 5,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 10,
            height: 80,
            background: "#CCFBF1",
            bottom: 100,
            borderRadius: 5,
          }}
        />
        <div
          style={{
            position: "absolute",
            height: 10,
            width: 80,
            background: "#CCFBF1",
            left: 100,
            borderRadius: 5,
          }}
        />
        <div
          style={{
            position: "absolute",
            height: 10,
            width: 80,
            background: "#CCFBF1",
            right: 100,
            borderRadius: 5,
          }}
        />
      </div>
    ),
    {
      width: 512,
      height: 512,
    }
  );
}
