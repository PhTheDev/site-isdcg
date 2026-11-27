"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import CampoBusca from "@/components/CampoBusca";
import { PAGINAS, casa } from "@/lib/busca";
import { useApi } from "@/lib/useApiList";

interface Noticia {
  id: string;
  titulo: string;
  resumo: string;
}
interface Pessoa {
  id: string;
  nome: string;
  cargo: string;
  titulacao: string;
  disciplinas: string | null;
}
interface Dissertacao {
  id: string;
  titulo: string;
  autor: string;
  ano: number;
}

const LIMITE_DISSERTACOES = 5;

function Grupo({ titulo, total, children }: { titulo: string; total?: number; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-serif text-2xl font-semibold text-navy">
        {titulo} {total !== undefined && <span className="text-base font-normal text-muted">({total})</span>}
      </h2>
      <ul className="mt-3 divide-y divide-navy/10 overflow-hidden rounded-2xl border border-navy/10 bg-white">{children}</ul>
    </section>
  );
}

function Resultado({ href, titulo, texto }: { href: string; titulo: string; texto?: string }) {
  return (
    <li>
      <Link href={href} className="block px-5 py-4 transition-colors hover:bg-navy/[0.03]">
        <span className="font-semibold text-navy">{titulo}</span>
        {texto && <span className="mt-1 block text-sm text-muted">{texto}</span>}
      </Link>
    </li>
  );
}

function Resultados({ q }: { q: string }) {
  const noticias = useApi<Noticia[]>("/noticias?limit=50");
  const pessoas = useApi<Pessoa[]>("/pessoas");
  const dissertacoes = useApi<{ itens: Dissertacao[]; total: number }>(`/dissertacoes?q=${encodeURIComponent(q)}&limit=${LIMITE_DISSERTACOES}`);

  const paginas = PAGINAS.filter((p) => casa(q, p.titulo, p.texto));
  const novas = noticias?.filter((n) => casa(q, n.titulo, n.resumo)) ?? [];
  const docentes = pessoas?.filter((p) => casa(q, p.nome, p.cargo, p.titulacao, p.disciplinas)) ?? [];
  const trabalhos = dissertacoes?.itens ?? [];
  const carregando = noticias === null || pessoas === null || dissertacoes === null;
  const vazio = !carregando && !paginas.length && !novas.length && !docentes.length && !trabalhos.length;

  return (
    <>
      {paginas.length > 0 && (
        <Grupo titulo="Páginas do site" total={paginas.length}>
          {paginas.map((p) => (
            <Resultado key={p.href} href={p.href} titulo={p.titulo} />
          ))}
        </Grupo>
      )}
      {trabalhos.length > 0 && dissertacoes && (
        <Grupo titulo="Dissertações" total={dissertacoes.total}>
          {trabalhos.map((d) => (
            <Resultado key={d.id} href={`/dissertacoes?q=${encodeURIComponent(q)}`} titulo={d.titulo} texto={`${d.autor} · ${d.ano}`} />
          ))}
          {dissertacoes.total > trabalhos.length && <Resultado href={`/dissertacoes?q=${encodeURIComponent(q)}`} titulo={`Ver todas as ${dissertacoes.total} dissertações →`} />}
        </Grupo>
      )}
      {docentes.length > 0 && (
        <Grupo titulo="Corpo docente" total={docentes.length}>
          {docentes.map((p) => (
            <Resultado key={p.id} href="/corpo-docente" titulo={p.nome} texto={`${p.cargo} · ${p.titulacao}`} />
          ))}
        </Grupo>
      )}
      {novas.length > 0 && (
        <Grupo titulo="Notícias" total={novas.length}>
          {novas.map((n) => (
            <Resultado key={n.id} href="/" titulo={n.titulo} texto={n.resumo} />
          ))}
        </Grupo>
      )}
      {carregando && <p className="mt-10 text-muted">Buscando…</p>}
      {vazio && (
        <p className="mt-10 rounded-2xl border border-dashed border-navy/20 bg-white p-10 text-center text-muted">
          Nada encontrado para “{q}”. Tente outra palavra ou fale com a <Link href="/contato" className="font-semibold text-crimson hover:underline">secretaria</Link>.
        </p>
      )}
    </>
  );
}

export default function BuscaResultados() {
  const q = (useSearchParams().get("q") ?? "").trim().slice(0, 100);
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <CampoBusca valorInicial={q} className="[&_input]:py-3 [&_input]:text-base" />
      {q ? <Resultados key={q} q={q} /> : <p className="mt-10 text-muted">Digite o que procura: um tema, um nome, um serviço.</p>}
    </div>
  );
}
