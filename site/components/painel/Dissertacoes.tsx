"use client";

import { useState } from "react";
import { api } from "@/lib/painelApi";
import CampoArquivo from "./CampoArquivo";
import { Acoes, BOTAO, BOTAO_CLARO, CAMPO, Campo, Erro, SESSAO_EXPIRADA, useEnvio } from "./ui";
import { useLista } from "./useLista";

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
  autorizacao: boolean;
  arquivo: string | null;
  publicado: boolean;
}

const LICENCAS = ["CC BY-NC 4.0", "CC BY 4.0", "CC BY-NC-ND 4.0", "Todos os direitos reservados"];
const vazioParaNulo = (v: FormDataEntryValue | null) => String(v ?? "").trim() || null;

function FormDissertacao({ item, aoSalvar, aoCancelar }: { item: Dissertacao | null; aoSalvar: () => void; aoCancelar: () => void }) {
  const { erro, enviando, aoEnviar } = useEnvio(SESSAO_EXPIRADA, async (d) => {
    const dados = {
      titulo: d.get("titulo"),
      autor: d.get("autor"),
      orientador: d.get("orientador"),
      ano: Number(d.get("ano")),
      linhaPesquisa: vazioParaNulo(d.get("linhaPesquisa")),
      palavrasChave: vazioParaNulo(d.get("palavrasChave")),
      resumo: d.get("resumo"),
      licenca: d.get("licenca"),
      autorizacao: d.get("autorizacao") === "on",
      arquivo: vazioParaNulo(d.get("arquivo")),
      publicado: d.get("publicado") === "on",
    };
    await (item ? api(`/dissertacoes/${item.id}`, { method: "PATCH", body: dados }) : api("/dissertacoes", { method: "POST", body: dados }));
    aoSalvar();
  });

  return (
    <form onSubmit={aoEnviar} className="space-y-5 rounded-lg border border-navy/10 bg-white p-6 shadow-sm">
      <h2 className="font-serif text-2xl font-semibold text-navy">{item ? "Editar dissertação" : "Nova dissertação"}</h2>
      <Campo rotulo="Título">
        <input name="titulo" required minLength={3} maxLength={300} defaultValue={item?.titulo} className={CAMPO} />
      </Campo>
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo rotulo="Autor">
          <input name="autor" required minLength={2} maxLength={200} defaultValue={item?.autor} className={CAMPO} />
        </Campo>
        <Campo rotulo="Orientador">
          <input name="orientador" required minLength={2} maxLength={200} defaultValue={item?.orientador} className={CAMPO} />
        </Campo>
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        <Campo rotulo="Ano da defesa">
          <input name="ano" type="number" required min={1900} max={2100} defaultValue={item?.ano ?? new Date().getFullYear()} className={CAMPO} />
        </Campo>
        <div className="sm:col-span-2">
          <Campo rotulo="Linha de pesquisa" dica="opcional">
            <input name="linhaPesquisa" maxLength={200} defaultValue={item?.linhaPesquisa ?? ""} className={CAMPO} />
          </Campo>
        </div>
      </div>
      <Campo rotulo="Palavras-chave" dica="opcional, separadas por vírgula">
        <input name="palavrasChave" maxLength={300} defaultValue={item?.palavrasChave ?? ""} className={CAMPO} />
      </Campo>
      <Campo rotulo="Resumo" dica="até 5000 caracteres">
        <textarea name="resumo" required maxLength={5000} rows={6} defaultValue={item?.resumo} className={CAMPO} />
      </Campo>
      <CampoArquivo name="arquivo" tipo="pdf" rotulo="Texto completo" inicial={item?.arquivo} />
      <Campo rotulo="Licença de uso">
        <input name="licenca" required list="licencas" maxLength={200} defaultValue={item?.licenca ?? LICENCAS[0]} className={CAMPO} />
        <datalist id="licencas">
          {LICENCAS.map((l) => (
            <option key={l} value={l} />
          ))}
        </datalist>
      </Campo>
      <fieldset className="space-y-2 rounded border border-gold/40 bg-gold/5 p-4">
        <legend className="px-1 text-sm font-semibold text-navy">Publicação</legend>
        <label className="flex items-start gap-2 text-sm text-navy">
          <input name="autorizacao" type="checkbox" defaultChecked={item?.autorizacao} className="mt-0.5 h-4 w-4 accent-crimson" />
          <span>O autor autorizou a publicação deste trabalho no site (obrigatório para publicar).</span>
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-navy">
          <input name="publicado" type="checkbox" defaultChecked={item?.publicado} className="h-4 w-4 accent-crimson" />
          Publicada (visível no repositório)
        </label>
      </fieldset>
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

export default function Dissertacoes() {
  const { itens, erro, recarregar, executar } = useLista<Dissertacao>("/dissertacoes/admin/todas");
  const [editando, setEditando] = useState<Dissertacao | "nova" | null>(null);

  if (editando) {
    return (
      <FormDissertacao
        item={editando === "nova" ? null : editando}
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
        <h1 className="font-serif text-3xl font-semibold text-navy">Dissertações</h1>
        <button type="button" onClick={() => setEditando("nova")} className={BOTAO}>
          Nova dissertação
        </button>
      </div>
      <Erro texto={erro} />
      {itens === null && !erro && <p className="mt-8 text-muted">Carregando…</p>}
      {itens?.length === 0 && <p className="mt-8 text-muted">Nenhuma dissertação cadastrada ainda.</p>}

      <ul className="mt-6 divide-y divide-navy/10 rounded-lg border border-navy/10 bg-white">
        {itens?.map((x) => (
          <li key={x.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div className="min-w-0">
              <p className="truncate font-semibold text-navy">{x.titulo}</p>
              <p className="mt-1 text-sm text-muted">
                <span className={x.publicado ? "font-semibold text-forest" : "font-semibold text-gold"}>{x.publicado ? "Publicada" : "Rascunho"}</span>
                {" · "}
                {x.autor} · {x.ano}
                {!x.arquivo && " · sem PDF"}
                {!x.autorizacao && " · sem autorização do autor"}
              </p>
            </div>
            <Acoes
              publicado={x.publicado}
              aoEditar={() => setEditando(x)}
              aoAlternar={() => executar(() => api(`/dissertacoes/${x.id}`, { method: "PATCH", body: { publicado: !x.publicado } }))}
              aoExcluir={() => executar(() => api(`/dissertacoes/${x.id}`, { method: "DELETE" }))}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
