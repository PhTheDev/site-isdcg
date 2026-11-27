"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/painelApi";
import Icone, { type NomeIcone } from "@/components/painel/Icone";
import { CabecalhoPagina } from "@/components/painel/ui";

const BASE = "/painel-admin-login";

interface Item {
  publicado?: boolean;
  ativo?: boolean;
}

const SECOES: { href: string; titulo: string; texto: string; lista: string; singular: string; plural: string; icone: NomeIcone }[] = [
  { href: "noticias", titulo: "Notícias", texto: "Aparecem na página inicial.", lista: "/noticias/admin/todas", singular: "notícia", plural: "notícias", icone: "noticias" },
  { href: "docentes", titulo: "Corpo docente", texto: "Direção e professores, com foto e Lattes.", lista: "/pessoas/admin/todas", singular: "pessoa", plural: "pessoas", icone: "docentes" },
  { href: "dissertacoes", titulo: "Dissertações", texto: "Repositório, com PDF e autorização do autor.", lista: "/dissertacoes/admin/todas", singular: "dissertação", plural: "dissertações", icone: "dissertacoes" },
  { href: "eventos", titulo: "Eventos e calendário", texto: "Datas e atividades do Instituto.", lista: "/eventos/admin/todos", singular: "evento", plural: "eventos", icone: "eventos" },
];

const noAr = (i: Item) => i.publicado ?? i.ativo ?? false;

function Contagem({ lista, singular, plural }: { lista: string; singular: string; plural: string }) {
  const [itens, setItens] = useState<Item[] | null>(null);

  useEffect(() => {
    let ativo = true;
    api<Item[]>(lista)
      .then((l) => ativo && setItens(l))
      .catch(() => undefined); // sem contagem o cartão continua servindo de atalho
    return () => {
      ativo = false;
    };
  }, [lista]);

  if (!itens) return <p className="mt-6 h-9 text-sm text-muted">&nbsp;</p>;
  const publicados = itens.filter(noAr).length;
  const rascunhos = itens.length - publicados;
  return (
    <div className="mt-6 flex items-end gap-6">
      <div>
        <p className="font-serif text-4xl font-semibold text-navy">{publicados}</p>
        <p className="text-xs text-muted">{publicados === 1 ? singular : plural} no ar</p>
      </div>
      {rascunhos > 0 && (
        <p className="pb-1 text-sm font-semibold text-gold">
          {rascunhos} {rascunhos === 1 ? "rascunho" : "rascunhos"}
        </p>
      )}
    </div>
  );
}

export default function PainelInicio() {
  return (
    <div>
      <CabecalhoPagina titulo="Painel" descricao="Escolha o que deseja editar no site." />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {SECOES.map((s) => (
          <Link key={s.href} href={`${BASE}/${s.href}`} className="group rounded-3xl border border-navy/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy/10">
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-navy/10 text-navy">
              <Icone nome={s.icone} />
            </span>
            <h2 className="font-serif text-xl font-semibold text-navy">{s.titulo}</h2>
            <p className="mt-1 text-sm text-muted">{s.texto}</p>
            <Contagem lista={s.lista} singular={s.singular} plural={s.plural} />
            <span className="mt-4 inline-block text-sm font-semibold text-crimson">
              Abrir <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
