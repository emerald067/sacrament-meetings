import { ImageResponse } from "next/og";

export const alt = "Sacrament Meeting Planner";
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#172554",
          color: "white",
          padding: "60px",
        }}
      >
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            textAlign: "center",
          }}
        >
          Sacrament Meeting Planner
        </div>

        <div
          style={{
            marginTop: 30,
            fontSize: 30,
            color: "#dbeafe",
            textAlign: "center",
          }}
        >
          Plan. Organize. Serve.
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}