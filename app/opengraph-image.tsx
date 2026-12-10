import { ImageResponse } from "next/og";

export const alt = "Ecolic — Partenaire de l’enseignant(e) et de l’école";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#faf6ec",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -140,
            top: -140,
            width: 460,
            height: 460,
            borderRadius: 999,
            backgroundColor: "#f3e2b8",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 52,
              backgroundColor: "#12211f",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "flex-start",
              padding: 8,
              borderTopRightRadius: 14,
            }}
          >
            <div style={{ width: 26, height: 3, backgroundColor: "#faf6ec", marginBottom: 5 }} />
            <div style={{ width: 26, height: 3, backgroundColor: "#d99a3e" }} />
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, color: "#12211f", letterSpacing: -1 }}>
            Ecolic
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div
            style={{
              fontSize: 20,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#5c6b66",
              marginBottom: 24,
            }}
          >
            Partenaire de l’enseignant(e) et de l’école
          </div>
          <div
            style={{
              fontSize: 74,
              lineHeight: 1.05,
              fontWeight: 700,
              color: "#12211f",
              letterSpacing: -2.5,
            }}
          >
            Des supports qui font la différence, en classe.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(18,33,31,0.18)",
            paddingTop: 24,
            fontSize: 22,
            color: "#3d4a46",
          }}
        >
          <div>Librairie · Fiches de leçons · Documents d’exploitation · Formation · Conseil</div>
          <div style={{ color: "#8a6a2f" }}>Ressources pédagogiques en français</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
