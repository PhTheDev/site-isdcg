"use client";

import { useState } from "react";
import { api } from "@/lib/painelApi";
import { Acoes, BOTAO, BOTAO_CLARO, CAMPO, Campo, Erro, SESSAO_EXPIRADA, useEnvio } from "./ui";
import { useLista } from "./useLista";

interface Evento {
  id: string;
  titulo: string;
  descricao: string | null;
  local: string | null;
  inicio: string;
  fim: string | null;
  publicado: boolean;
}

// O campo datetime-local trabalha no horário do navegador, sem fuso; a API guarda ISO (UTC).
const paraCampo = (iso: string | null) => (iso ? new Date(new Date(iso).getTime() - new Date(iso).getTimezoneOffset() * 60_000).toISOString().slice(0, 16) : "");
const paraIso = (valor: FormDataEntryValue | null) => (valor ? new Date(String(valor)).toISOString() : null);
const vazioParaNulo = (v: FormDataEntryValue | null) => String(v ?? "").trim() || null;
const formatar = (iso: string) => new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });

function FormEvento({ evento, aoSalvar, aoCancelar }: { evento: Evento | null; aoSalvar: () => void; aoCancelar: () => void }) {
  const { erro, enviando, aoEnviar } = useEnvio(SESSAO_EXPIRADA, async (d) => {
    const dados = {
      titulo: d.get("titulo"),
      descricao: vazioParaNulo(d.get("descricao")),
      local: vazioParaNulo(d.get("local")),
      inicio: paraIso(d.get("inicio")),
      fim: paraIso(d.get("fim")),
      publicado: d.get("publicado") === "on",
    };
    await (evento ? api(`/eventos/${evento.id}`, { method: "PATCH", body: dados }) : api("/eventos", { method: "POST", body: dados }));
    aoSalvar();
  });

  return (
    <form onSubmit={aoEnviar} className="space-y-5 rounded-lg border border-navy/10 bg-white p-6 shadow-sm">
      <h2 className="font-serif text-2xl font-semibold text-navy">{evento ? "Editar evento" : "Novo evento"}</h2>
      <Campo rotulo="Título">
        <input name="titulo" required minLength={3} maxLength={200} defaultValue={evento?.titulo} className={CAMPO} />
      </Campo>
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo rotulo="Início">
          <input name="inicio" type="datetime-local" required defaultValue={paraCampo(evento?.inicio ?? null)} className={CAMPO} />
        </Campo>
        <Campo rotulo="Fim" dica="opcional">
          <input name="fim" type="datetime-local" defaultValue={paraCampo(evento?.fim ?? null)} className={CAMPO} />
        </Campo>
      </div>
      <Campo rotulo="Local" dica="opcional">
        <input name="local" maxLength={200} defaultValue={evento?.local ?? ""} className={CAMPO} />
      </Campo>
      <Campo rotulo="Descrição" dica="opcional, até 1000 caracteres">
        <textarea name="descricao" maxLength={1000} rows={4} defaultValue={evento?.descricao ?? ""} className={CAMPO} />
      </Campo>
      <label className="flex items-center gap-2 text-sm font-medium text-navy">
        <input name="publicado" type="checkbox" defaultChecked={evento?.publicado} className="h-4 w-4 accent-crimson" />
        Publicado (visível no site)
      </label>
      <Erro texto={erro} />
      <div className="flex gap-3">
        <button type="submit" disabled={enviando} className={BOTAO}>
          {enviando ? "Salvando…" : "Salvar"}
        </button>
        <button type="button" onClick={aoCancelar} className={BOTAO_CLARO}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default function Eventos() {
  const { itens, erro, recarregar, executar } = useLista<Evento>("/eventos/admin/todos");
  const [editando, setEditando] = useState<Evento | "novo" | null>(null);

  if (editando) {
    return (
      <FormEvento
        evento={editando === "novo" ? null : editando}
        aoSalvar={() => {
          setEditando(null);
          recarregar();
        }}
        aoCancelar={() => setEditando(null)}
      />
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-semibold text-navy">Eventos e calendário</h1>
        <button type="button" onClick={() => setEditando("novo")} className={BOTAO}>
          Novo evento
        </button>
      </div>
      <Erro texto={erro} />
      {itens === null && !erro && <p className="mt-8 text-muted">Carregando…</p>}
      {itens?.length === 0 && <p className="mt-8 text-muted">Nenhum evento cadastrado ainda.</p>}

      <ul className="mt-6 divide-y divide-navy/10 rounded-lg border border-navy/10 bg-white">
        {itens?.map((e) => (
          <li key={e.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div className="min-w-0">
              <p className="truncate font-semibold text-navy">{e.titulo}</p>
              <p className="mt-1 text-sm text-muted">
                <span className={e.publicado ? "font-semibold text-forest" : "font-semibold text-gold"}>{e.publicado ? "Publicado" : "Rascunho"}</span>
                {" · "}
                {formatar(e.inicio)}
                {e.local ? ` · ${e.local}` : ""}
              </p>
            </div>
            <Acoes
              publicado={e.publicado}
              aoEditar={() => setEditando(e)}
              aoAlternar={() => executar(() => api(`/eventos/${e.id}`, { method: "PATCH", body: { publicado: !e.publicado } }))}
              aoExcluir={() => executar(() => api(`/eventos/${e.id}`, { method: "DELETE" }))}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
