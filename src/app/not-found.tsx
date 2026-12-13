import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#0D0D1A",
        color: "#F8FAFC",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        className="glass-card"
        style={{
          maxWidth: 480,
          width: "100%",
          padding: "40px 32px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "0.82rem",
            fontWeight: 700,
            color: "#F97316",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Error 404
        </p>
        <h1
          style={{
            fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            margin: "0 0 12px",
          }}
        >
          Página no encontrada
        </h1>
        <p
          style={{
            fontSize: "0.92rem",
            color: "#94A3B8",
            lineHeight: 1.7,
            margin: "0 0 28px",
          }}
        >
          La ruta que buscas no existe o fue movida. Vuelve al inicio para explorar HistoriAR.
        </p>
        <Link href="/" className="btn-primary" style={{ display: "inline-flex" }}>
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
