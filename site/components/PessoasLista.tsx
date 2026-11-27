"use client";

import { PersonCard } from "@/components/ui";
import { urlArquivo } from "@/lib/painelApi";
import { useApiList } from "@/lib/useApiList";

interface PessoaApi {
  id: string;
  nome: string;
  cargo: string;
  titulacao: string;
  disciplinas: string | null;
  lattes: string | null;
  foto: string | null;
}

const GRID = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

function Fantasma() {
  return (
    <div className="animate-pulse rounded-lg border border-navy/10 bg-white p-6" aria-hidden="true">
      <div className="h-16 w-16 rounded-full bg-navy/10" />
      <div className="mt-4 h-5 w-2/3 rounded bg-navy/10" />
      <div className="mt-2 h-3 w-1/3 rounded bg-navy/10" />
      <div className="mt-4 h-3 w-full rounded bg-navy/10" />
    </div>
  );
}

export default function PessoasLista({ tipo, fantasmas = 3 }: { tipo: "DIRECAO" | "PROFESSOR"; fantasmas?: number }) {
  const pessoas = useApiList<PessoaApi>(`/pessoas?tipo=${tipo}`);

  if (pessoas === null) {
    return (
      <div className={GRID} role="status" aria-busy="true">
        <span className="sr-only">Carregando…</span>
        {Array.from({ length: fantasmas }, (_, i) => (
          <Fantasma key={i} />
        ))}
      </div>
    );
  }

  if (pessoas.length === 0) return <p className="text-muted">Nenhuma pessoa cadastrada ainda.</p>;

  return (
    <div className={GRID}>
      {pessoas.map((p) => (
        <PersonCard
          key={p.id}
          person={{ name: p.nome, role: p.cargo, degree: p.titulacao, subjects: p.disciplinas ?? undefined, lattes: p.lattes ?? undefined, photo: p.foto ? urlArquivo(p.foto) : undefined }}
        />
      ))}
    </div>
  );
}
