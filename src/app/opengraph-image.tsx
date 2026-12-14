import { ImageResponse } from "next/og";

export const alt = "QAlém do Código — Laboratório Vivo de Qualidade Humana & QAlém Kids";
export const size = { width: 1200, height: 630 };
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
          padding: "64px",
          background: "linear-gradient(135deg, #0b1320 0%, #111f36 60%, #0d2b2a 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "24px",
            fontWeight: 700,
            color: "#34d399",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "16px",
              background: "#34d399",
              color: "#042016",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 900,
            }}
          >
            QA
          </div>
          <span>QAlém do Código • Newsletter &amp; Laboratório Vivo</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "62px", fontWeight: 900, lineHeight: 1.1 }}>
            Qualidade além do código: tecnologia, pessoas e propósitos.
          </div>
          <div style={{ fontSize: "28px", color: "#cbd5e1", lineHeight: 1.35 }}>
            Acervo de edições • Labs interativos de QA • QAlém Kids Arcade
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(52, 211, 153, 0.3)",
            paddingTop: "24px",
            fontSize: "24px",
            color: "#94a3b8",
          }}
        >
          <span>Por Diogo Augusto — QA Sênior</span>
          <span style={{ color: "#fbbf24", fontWeight: 700 }}>
            Psicologia Cognitiva • Acessibilidade • Ética • IA
          </span>
        </div>
      </div>
    ),
    size
  );
}
