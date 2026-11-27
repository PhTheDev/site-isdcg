"use client";

// Substitui o layout raiz, então traz o próprio <html> e estilos inline (as fontes e o CSS global não chegam aqui).
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#0b1f3f", color: "#fff", fontFamily: "Georgia, serif", textAlign: "center", padding: "1.25rem" }}>
        <main>
          <h1 style={{ fontSize: "2rem", margin: 0 }}>Algo deu errado</h1>
          <p style={{ fontFamily: "system-ui, sans-serif", opacity: 0.8, margin: "1rem 0 2rem" }}>O site não conseguiu carregar. Tente de novo em instantes.</p>
          <button
            type="button"
            onClick={() => retry()}
            style={{ background: "#a51f24", color: "#fff", border: 0, borderRadius: 4, padding: "0.75rem 1.25rem", fontWeight: 600, cursor: "pointer" }}
          >
            Tentar de novo
          </button>
        </main>
      </body>
    </html>
  );
}
