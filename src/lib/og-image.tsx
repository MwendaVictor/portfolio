import { personal } from "@/data/content";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

export function OgImageCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        backgroundColor: "#05070f",
        backgroundImage:
          "linear-gradient(135deg, #05070f 0%, #0b0f1e 55%, #05070f 100%)",
        fontFamily: "sans-serif",
        color: "#e7ecf7",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{
            display: "flex",
            width: 18,
            height: 18,
            borderRadius: 9,
            backgroundColor: "#22c55e",
            marginRight: 16,
          }}
        />
        <div style={{ display: "flex", fontSize: 28, color: "#93a0c2" }}>
          {personal.location.split(",").pop()?.trim()} · Available for work
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>
          {personal.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 44,
            marginTop: 20,
            backgroundImage: "linear-gradient(90deg, #60a5fa, #22c55e)",
            backgroundClip: "text",
            color: "transparent",
            fontWeight: 600,
          }}
        >
          {personal.title}
        </div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 24, color: "#93a0c2", maxWidth: 900 }}>
          {personal.tagline}
        </div>
      </div>

      <div style={{ display: "flex", fontSize: 26, color: "#60a5fa" }}>
        github.com/MwendaVictor · linkedin.com/in/victor-mwenda-mururu
      </div>
    </div>
  );
}
