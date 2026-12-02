import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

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
          backgroundColor: "#170d12",
          borderRadius: "8px",
          position: "relative",
        }}
      >
        {/* Geometric Document Mark */}
        <div
          style={{
            width: "16px",
            height: "20px",
            borderRadius: "3px",
            border: "2.5px solid #3bc4bd",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "3px",
            padding: "3px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "2px",
              backgroundColor: "#3bc4bd",
              borderRadius: "1px",
            }}
          />
          <div
            style={{
              width: "70%",
              height: "2px",
              backgroundColor: "#3bc4bd",
              borderRadius: "1px",
            }}
          />
        </div>
        {/* Corner Accent */}
        <div
          style={{
            position: "absolute",
            top: "4px",
            right: "4px",
            width: "6px",
            height: "6px",
            borderRadius: "9999px",
            backgroundColor: "#f15a0e",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}

