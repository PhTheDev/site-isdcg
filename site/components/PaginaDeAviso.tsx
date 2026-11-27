import type { ReactNode } from "react";

// Moldura comum das páginas de 404 e de erro (renderizadas dentro do layout, com cabeçalho e rodapé).
export default function PaginaDeAviso({ codigo, titulo, children }: { codigo: string; titulo: string; children: ReactNode }) {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center">
      <p className="font-serif text-8xl font-semibold text-gold">{codigo}</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold text-navy md:text-4xl">{titulo}</h1>
      <div className="mt-4 max-w-xl text-lg text-muted">{children}</div>
    </section>
  );
}
