"use client";

import Link from "next/link";
import PaginaDeAviso from "@/components/PaginaDeAviso";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <PaginaDeAviso codigo="Erro" titulo="Algo deu errado">
      <p>Não foi possível carregar esta página agora. Tente de novo; se continuar, fale com a secretaria.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded bg-crimson px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
        >
          Tentar de novo
        </button>
        <Link href="/contato" className="rounded border border-navy px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white">
          Falar com a secretaria
        </Link>
      </div>
    </PaginaDeAviso>
  );
}
