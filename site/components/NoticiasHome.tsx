"use client";

import { urlArquivo } from "@/lib/painelApi";
import { useApiList } from "@/lib/useApiList";

interface Noticia {
  id: string;
  titulo: string;
  resumo: string;
  publicadoEm: string;
  imagem: string | null;
}

function Fantasma() {
  return (
    <div className="animate-pulse border-l-2 border-gold/40 pl-5" aria-hidden="true">
      <div className="h-3 w-24 rounded bg-navy/10" />
      <div className="mt-3 h-5 w-3/4 rounded bg-navy/10" />
      <div className="mt-4 h-3 w-full rounded bg-navy/10" />
      <div className="mt-2 h-3 w-5/6 rounded bg-navy/10" />
    </div>
  );
}

export default function NoticiasHome({ limit = 3 }: { limit?: number }) {
  const items = useApiList<Noticia>(`/noticias?limit=${limit}`);

  if (items === null) {
    return (
      <div className="grid gap-6 md:grid-cols-3" role="status" aria-busy="true">
        <span className="sr-only">Carregando notícias…</span>
        {Array.from({ length: limit }, (_, i) => (
          <Fantasma key={i} />
        ))}
      </div>
    );
  }

  if (items.length === 0) return <p className="text-muted">Nenhuma notícia publicada ainda.</p>;

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((n) => (
        <article key={n.id} className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-navy/10">
          {n.imagem ? (
            // eslint-disable-next-line @next/next/no-img-element -- a imagem vem da API, fora do domínio do site
            <img src={urlArquivo(n.imagem)} alt="" width={640} height={360} loading="lazy" className="aspect-video w-full object-cover" />
          ) : (
            <div className="flex aspect-video w-full items-center justify-center bg-navy/5" aria-hidden="true">
              <img src="/img/brasao.png" alt="" width={246} height={342} className="h-3/5 w-auto opacity-30" />
            </div>
          )}
          <div className="p-6">
            <p className="text-sm text-muted">{new Date(n.publicadoEm).toLocaleDateString("pt-BR")}</p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-navy">{n.titulo}</h3>
            <p className="mt-2 text-muted">{n.resumo}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
