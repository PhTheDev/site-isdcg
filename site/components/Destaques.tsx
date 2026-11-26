"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Stagger, StaggerItem } from "@/components/motion";
import { useApi } from "@/lib/useApiList";

interface Evento {
  id: string;
  titulo: string;
  local: string | null;
  inicio: string;
}
interface Edicao {
  id: string;
  volume: number;
  numero: number;
  ano: number;
  tema: string;
  atual: boolean;
}

const CARTAO = "group flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-navy/10";

function Fantasma({ larguras }: { larguras: string[] }) {
  return (
    <div className="mt-4 animate-pulse space-y-3" aria-hidden="true">
      {larguras.map((w, i) => (
        <div key={i} className={`h-4 rounded bg-navy/10 ${w}`} />
      ))}
    </div>
  );
}

function Cartao({ href, rotulo, chamada, children, className = "" }: { href: string; rotulo: string; chamada: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`${CARTAO} ${className}`}>
      <p className="eyebrow">{rotulo}</p>
      {children}
      <span className="mt-auto pt-6 text-sm font-semibold text-crimson">
        {chamada} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}

function ProximoEvento() {
  const eventos = useApi<Evento[]>("/eventos?limit=1");
  const evento = eventos?.[0];
  return (
    <Cartao href="/contato" rotulo="Próximo evento" chamada="Falar com a secretaria">
      {eventos === null && <Fantasma larguras={["w-3/4", "w-1/2"]} />}
      {eventos && !evento && <p className="mt-4 text-muted">Nenhum evento agendado no momento.</p>}
      {evento && (
        <>
          <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">{evento.titulo}</h3>
          <p className="mt-2 text-sm text-muted">
            {new Date(evento.inicio).toLocaleString("pt-BR", { dateStyle: "long", timeStyle: "short" })}
            {evento.local ? ` · ${evento.local}` : ""}
          </p>
        </>
      )}
    </Cartao>
  );
}

function RevistaAtual() {
  const edicoes = useApi<Edicao[]>("/revista/edicoes");
  const edicao = edicoes?.find((e) => e.atual) ?? edicoes?.[0];
  return (
    <Cartao href="/revista" rotulo="Revista" chamada="Ver a revista">
      {edicoes === null && <Fantasma larguras={["w-2/3", "w-full"]} />}
      {edicoes && !edicao && <p className="mt-4 text-muted">Em breve, a primeira edição.</p>}
      {edicao && (
        <>
          <p className="mt-3 text-sm font-semibold text-navy">
            Vol. {edicao.volume}, n. {edicao.numero}, {edicao.ano}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-navy italic">{edicao.tema}</h3>
        </>
      )}
    </Cartao>
  );
}

function Repositorio() {
  const busca = useApi<{ total: number }>("/dissertacoes?limit=1");
  return (
    <Cartao href="/dissertacoes" rotulo="Pesquisa" chamada="Abrir o repositório">
      {busca === null ? (
        <Fantasma larguras={["w-1/3", "w-full"]} />
      ) : (
        <>
          <p className="mt-3 font-serif text-5xl font-semibold text-navy">{busca.total}</p>
          <p className="mt-1 text-muted">{busca.total === 1 ? "dissertação disponível para consulta" : "dissertações disponíveis para consulta"}</p>
        </>
      )}
    </Cartao>
  );
}

export default function Destaques() {
  return (
    <Stagger className="grid gap-6 md:grid-cols-3">
      <StaggerItem className="md:col-span-2">
        <Link
          href="/formacao"
          className="group relative flex h-full min-h-64 flex-col overflow-hidden rounded-2xl bg-navy p-8 text-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-navy/20 md:p-10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(195,154,62,0.25),transparent_60%)]" aria-hidden="true" />
          <p className="eyebrow relative">Formação</p>
          <h3 className="relative mt-3 max-w-md font-serif text-3xl leading-tight font-semibold md:text-4xl">Direito Canônico a serviço da Igreja</h3>
          <p className="relative mt-3 max-w-md text-white/80">Conheça o curso, a estrutura curricular e como ingressar.</p>
          <span className="relative mt-auto pt-8 text-sm font-semibold text-gold-light">
            Conheça a formação <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </span>
        </Link>
      </StaggerItem>
      <StaggerItem>
        <ProximoEvento />
      </StaggerItem>
      <StaggerItem>
        <RevistaAtual />
      </StaggerItem>
      <StaggerItem>
        <Repositorio />
      </StaggerItem>
      <StaggerItem>
        <Cartao href="/corpo-docente" rotulo="Corpo docente" chamada="Conhecer os professores">
          <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">Quem ensina no Instituto</h3>
          <p className="mt-2 text-muted">Direção e professores, com titulação e currículo.</p>
        </Cartao>
      </StaggerItem>
    </Stagger>
  );
}
