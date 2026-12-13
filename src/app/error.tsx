"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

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
          Error inesperado
        </p>
        <h1
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            margin: "0 0 12px",
          }}
        >
          Algo salió mal
        </h1>
        <p
          style={{
            fontSize: "0.92rem",
            color: "#94A3B8",
            lineHeight: 1.7,
            margin: "0 0 28px",
          }}
        >
          Ocurrió un problema al cargar esta página. Puedes intentar nuevamente o volver al inicio.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button type="button" onClick={() => unstable_retry()} className="btn-primary">
            Reintentar
          </button>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "12px 22px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.14)",
              color: "#E2E8F0",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
