"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { urlArquivo } from "@/lib/painelApi";
import { useApi } from "@/lib/useApiList";

interface Dissertacao {
  id: string;
  titulo: string;
  autor: string;
  orientador: string;
  ano: number;
  linhaPesquisa: string | null;
  palavrasChave: string | null;
  resumo: string;
  licenca: string;
  arquivo: string | null;
}

const POR_PAGINA = 10;

export default function DissertacoesBusca() {
  const params = useSearchParams();
  const q = (params.get("q") ?? "").trim().slice(0, 100);
  const pagina = Math.max(1, Number(params.get("pagina")) || 1);
  const busca = useApi<{ itens: Dissertacao[]; total: number }>(`/dissertacoes?q=${encodeURIComponent(q)}&limit=${POR_PAGINA}&pagina=${pagina}`);

  const total = busca?.total ?? 0;
  const paginas = Math.max(1, Math.ceil(total / POR_PAGINA));
  const irPara = (n: number) => `/dissertacoes?${new URLSearchParams({ ...(q ? { q } : {}), pagina: String(n) })}`;

  return (
    <div>
      <form action="/dissertacoes" role="search" className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="busca-dissertacoes" className="sr-only">
          Buscar dissertações
        </label>
        <input
          id="busca-dissertacoes"
          name="q"
          type="search"
          defaultValue={q}
          maxLength={100}
          placeholder="Título, autor, orientador, tema ou palavra-chave"
          className="w-full rounded-full border border-navy/20 bg-white px-5 py-3 text-ink focus:border-gold focus:ring-2 focus:ring-gold/40 focus:outline-none"
        />
        <button type="submit" className="rounded-full bg-crimson px-8 py-3 font-semibold text-white transition-colors hover:bg-crimson/90">
          Buscar
        </button>
      </form>

      {busca === null && <p className="mt-8 text-muted">Carregando…</p>}
      {busca && (
        <p className="mt-6 text-sm text-muted">
          {total === 0 ? "Nenhuma dissertação encontrada" : `${total} ${total === 1 ? "dissertação encontrada" : "dissertações encontradas"}`}
          {q && ` para “${q}”`}
          {q && (
            <>
              {" · "}
              <Link href="/dissertacoes" className="font-semibold text-crimson hover:underline">
                limpar busca
              </Link>
            </>
          )}
        </p>
      )}

      <ul className="mt-4 space-y-4">
        {busca?.itens.map((d) => (
          <li key={d.id} className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm">
            <h3 className="font-serif text-xl font-semibold text-navy">{d.titulo}</h3>
            <p className="mt-1 text-sm text-muted">
              {d.autor} · orientador: {d.orientador} · {d.ano}
              {d.linhaPesquisa && ` · ${d.linhaPesquisa}`}
            </p>
            <p className="mt-3 line-clamp-4 text-ink/80">{d.resumo}</p>
            {d.palavrasChave && <p className="mt-3 text-sm text-muted">Palavras-chave: {d.palavrasChave}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {d.arquivo && (
                <a href={urlArquivo(d.arquivo)} target="_blank" rel="noopener noreferrer" className="font-semibold text-crimson hover:underline">
                  Ler o PDF
                </a>
              )}
              <span className="text-muted">Licença: {d.licenca}</span>
            </div>
          </li>
        ))}
      </ul>

      {paginas > 1 && (
        <nav aria-label="Páginas de resultados" className="mt-8 flex items-center justify-between text-sm">
          {pagina > 1 ? (
            <Link href={irPara(pagina - 1)} className="font-semibold text-crimson hover:underline">
              ← Anterior
            </Link>
          ) : (
            <span />
          )}
          <span className="text-muted">
            Página {pagina} de {paginas}
          </span>
          {pagina < paginas ? (
            <Link href={irPara(pagina + 1)} className="font-semibold text-crimson hover:underline">
              Próxima →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}
