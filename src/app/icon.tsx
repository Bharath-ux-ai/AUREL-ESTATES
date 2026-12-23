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
          backgroundColor: "#151713",
          border: "1px solid #B7A17A",
          color: "#B7A17A",
          fontSize: 18,
          fontFamily: "Georgia, serif",
          letterSpacing: "0.05em",
        }}
      >
        A
      </div>
    ),
    { ...size }
  );
}
