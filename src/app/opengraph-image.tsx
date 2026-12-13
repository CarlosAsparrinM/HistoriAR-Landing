import { ImageResponse } from "next/og";

export const alt = "HistoriAR — Explora el Patrimonio Cultural del Perú en Realidad Aumentada";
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
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 80% 20%, rgba(249,115,22,0.28) 0%, rgba(13,13,26,0) 55%), linear-gradient(135deg, #0D0D1A 0%, #14142B 100%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "linear-gradient(135deg, #F97316, #EA580C)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            H
          </div>
          <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.02em", display: "flex" }}>
            <span>Histori</span>
            <span style={{ color: "#F97316" }}>AR</span>
          </div>
          <div
            style={{
              marginLeft: "auto",
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(74,222,128,0.35)",
              background: "rgba(34,197,94,0.12)",
              color: "#4ADE80",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            Disponible en Google Play
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            Explora el patrimonio arqueológico del Perú en Realidad Aumentada
          </div>
          <div style={{ fontSize: 28, color: "#94A3B8", lineHeight: 1.4 }}>
            Descubre el pasado. Vívelo en el presente. Modelos 3D con ARCore, mapa interactivo, tours guiados y quizzes educativos.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 24,
            fontSize: 22,
            color: "#CBD5E1",
          }}
        >
          <span>Android · ARCore · Web App</span>
          <span style={{ color: "#F97316", fontWeight: 700 }}>histori-ar-landing.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
