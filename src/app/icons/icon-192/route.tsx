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
          borderRadius: 40,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 88,
            height: 88,
            borderRadius: 999,
            background: "#FFFFFF",
          }}
        />
        {/* crosshair lines */}
        <div
          style={{
            position: "absolute",
            width: 4,
            height: 36,
            background: "#CCFBF1",
            top: 28,
            borderRadius: 2,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 4,
            height: 36,
            background: "#CCFBF1",
            bottom: 28,
            borderRadius: 2,
          }}
        />
        <div
          style={{
            position: "absolute",
            height: 4,
            width: 36,
            background: "#CCFBF1",
            left: 28,
            borderRadius: 2,
          }}
        />
        <div
          style={{
            position: "absolute",
            height: 4,
            width: 36,
            background: "#CCFBF1",
            right: 28,
            borderRadius: 2,
          }}
        />
      </div>
    ),
    {
      width: 192,
      height: 192,
    }
  );
}
