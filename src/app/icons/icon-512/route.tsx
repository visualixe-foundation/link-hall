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
          borderRadius: 96,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 220,
            height: 220,
            borderRadius: 999,
            background: "#FFFFFF",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 10,
            height: 90,
            background: "#CCFBF1",
            top: 70,
            borderRadius: 5,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 10,
            height: 90,
            background: "#CCFBF1",
            bottom: 70,
            borderRadius: 5,
          }}
        />
        <div
          style={{
            position: "absolute",
            height: 10,
            width: 90,
            background: "#CCFBF1",
            left: 70,
            borderRadius: 5,
          }}
        />
        <div
          style={{
            position: "absolute",
            height: 10,
            width: 90,
            background: "#CCFBF1",
            right: 70,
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
