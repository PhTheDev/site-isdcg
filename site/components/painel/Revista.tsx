"use client";

import { useState } from "react";
import { api } from "@/lib/painelApi";
import CampoArquivo from "./CampoArquivo";
import { Acoes, BOTAO, BOTAO_CLARO, CAMPO, Campo, Erro, SESSAO_EXPIRADA, useEnvio } from "./ui";
import { useLista } from "./useLista";

interface Artigo {
  id: string;
  titulo: string;
  autores: string;
  resumo: string | null;
  arquivo: string | null;
  ordem: number;
}

interface Edicao {
  id: string;
  volume: number;
  numero: number;
  ano: number;
  tema: string;
  atual: boolean;
  publicado: boolean;
  artigos: Artigo[];
}

type Tela = { tipo: "lista" } | { tipo: "edicao"; edicao: Edicao | null } | { tipo: "artigo"; edicao: Edicao; artigo: Artigo | null };

const vazioParaNulo = (v: FormDataEntryValue | null) => String(v ?? "").trim() || null;
const rotulo = (e: Edicao) => `Vol. ${e.volume}, n. ${e.numero}, ${e.ano}`;

function FormEdicao({ edicao, aoSalvar, aoCancelar }: { edicao: Edicao | null; aoSalvar: () => void; aoCancelar: () => void }) {
  const { erro, enviando, aoEnviar } = useEnvio(SESSAO_EXPIRADA, async (d) => {
    const dados = {
      volume: Number(d.get("volume")),
      numero: Number(d.get("numero")),
      ano: Number(d.get("ano")),
      tema: d.get("tema"),
      atual: d.get("atual") === "on",
      publicado: d.get("publicado") === "on",
    };
    await (edicao ? api(`/revista/edicoes/${edicao.id}`, { method: "PATCH", body: dados }) : api("/revista/edicoes", { method: "POST", body: dados }));
    aoSalvar();
  });

  return (
    <form onSubmit={aoEnviar} className="space-y-5 rounded-lg border border-navy/10 bg-white p-6 shadow-sm">
      <h2 className="font-serif text-2xl font-semibold text-navy">{edicao ? "Editar edição" : "Nova edição"}</h2>
      <div className="grid gap-5 sm:grid-cols-3">
        <Campo rotulo="Volume">
          <input name="volume" type="number" required min={1} max={999} defaultValue={edicao?.volume} className={CAMPO} />
        </Campo>
        <Campo rotulo="Número">
          <input name="numero" type="number" required min={1} max={99} defaultValue={edicao?.numero} className={CAMPO} />
        </Campo>
        <Campo rotulo="Ano">
          <input name="ano" type="number" required min={1900} max={2100} defaultValue={edicao?.ano ?? new Date().getFullYear()} className={CAMPO} />
        </Campo>
      </div>
      <Campo rotulo="Tema da edição">
        <input name="tema" required maxLength={300} defaultValue={edicao?.tema} className={CAMPO} />
      </Campo>
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-navy">
          <input name="atual" type="checkbox" defaultChecked={edicao?.atual} className="h-4 w-4 accent-crimson" />
          Edição atual (destaque na página da revista; só uma pode ser a atual)
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-navy">
          <input name="publicado" type="checkbox" defaultChecked={edicao?.publicado} className="h-4 w-4 accent-crimson" />
          Publicada (visível no site)
        </label>
      </div>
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

function FormArtigo({ edicao, artigo, aoSalvar, aoCancelar }: { edicao: Edicao; artigo: Artigo | null; aoSalvar: () => void; aoCancelar: () => void }) {
  const { erro, enviando, aoEnviar } = useEnvio(SESSAO_EXPIRADA, async (d) => {
    const dados = {
      titulo: d.get("titulo"),
      autores: d.get("autores"),
      resumo: vazioParaNulo(d.get("resumo")),
      arquivo: vazioParaNulo(d.get("arquivo")),
      ordem: Number(d.get("ordem") || 0),
    };
    await (artigo ? api(`/revista/artigos/${artigo.id}`, { method: "PATCH", body: dados }) : api("/revista/artigos", { method: "POST", body: { ...dados, edicaoId: edicao.id } }));
    aoSalvar();
  });

  return (
    <form onSubmit={aoEnviar} className="space-y-5 rounded-lg border border-navy/10 bg-white p-6 shadow-sm">
      <h2 className="font-serif text-2xl font-semibold text-navy">{artigo ? "Editar artigo" : "Novo artigo"}</h2>
      <p className="text-sm text-muted">{rotulo(edicao)} · {edicao.tema}</p>
      <Campo rotulo="Título">
        <input name="titulo" required minLength={3} maxLength={300} defaultValue={artigo?.titulo} className={CAMPO} />
      </Campo>
      <Campo rotulo="Autores" dica="separados por vírgula">
        <input name="autores" required minLength={2} maxLength={300} defaultValue={artigo?.autores} className={CAMPO} />
      </Campo>
      <Campo rotulo="Resumo" dica="opcional">
        <textarea name="resumo" maxLength={5000} rows={5} defaultValue={artigo?.resumo ?? ""} className={CAMPO} />
      </Campo>
      <CampoArquivo name="arquivo" tipo="pdf" rotulo="Texto do artigo" inicial={artigo?.arquivo} />
      <Campo rotulo="Posição na edição" dica="menor aparece primeiro">
        <input name="ordem" type="number" min={0} max={999} defaultValue={artigo?.ordem ?? edicao.artigos.length + 1} className={CAMPO} />
      </Campo>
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

export default function Revista() {
  const { itens, erro, recarregar, executar } = useLista<Edicao>("/revista/admin/edicoes");
  const [tela, setTela] = useState<Tela>({ tipo: "lista" });
  const voltar = () => {
    setTela({ tipo: "lista" });
    recarregar();
  };

  if (tela.tipo === "edicao") return <FormEdicao edicao={tela.edicao} aoSalvar={voltar} aoCancelar={() => setTela({ tipo: "lista" })} />;
  if (tela.tipo === "artigo") return <FormArtigo edicao={tela.edicao} artigo={tela.artigo} aoSalvar={voltar} aoCancelar={() => setTela({ tipo: "lista" })} />;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-semibold text-navy">Revista</h1>
        <button type="button" onClick={() => setTela({ tipo: "edicao", edicao: null })} className={BOTAO}>
          Nova edição
        </button>
      </div>
      <Erro texto={erro} />
      {itens === null && !erro && <p className="mt-8 text-muted">Carregando…</p>}
      {itens?.length === 0 && <p className="mt-8 text-muted">Nenhuma edição cadastrada ainda.</p>}

      <div className="mt-6 space-y-6">
        {itens?.map((e) => (
          <section key={e.id} className="rounded-lg border border-navy/10 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy/10 p-4">
              <div className="min-w-0">
                <p className="font-semibold text-navy">
                  {rotulo(e)}
                  {e.atual && <span className="ml-2 rounded bg-gold/20 px-2 py-0.5 text-xs font-semibold text-navy">atual</span>}
                </p>
                <p className="mt-1 text-sm text-muted">
                  <span className={e.publicado ? "font-semibold text-forest" : "font-semibold text-gold"}>{e.publicado ? "Publicada" : "Rascunho"}</span>
                  {" · "}
                  {e.tema}
                </p>
              </div>
              <Acoes
                publicado={e.publicado}
                aoEditar={() => setTela({ tipo: "edicao", edicao: e })}
                aoAlternar={() => executar(() => api(`/revista/edicoes/${e.id}`, { method: "PATCH", body: { publicado: !e.publicado } }))}
                aoExcluir={() => executar(() => api(`/revista/edicoes/${e.id}`, { method: "DELETE" }))}
              />
            </div>
            <ul className="divide-y divide-navy/5">
              {e.artigos.map((a) => (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-4 px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-ink">{a.titulo}</p>
                    <p className="text-sm text-muted">
                      {a.autores}
                      {!a.arquivo && " · sem PDF"}
                    </p>
                  </div>
                  <Acoes aoEditar={() => setTela({ tipo: "artigo", edicao: e, artigo: a })} aoExcluir={() => executar(() => api(`/revista/artigos/${a.id}`, { method: "DELETE" }))} />
                </li>
              ))}
              {e.artigos.length === 0 && <li className="px-4 py-3 text-sm text-muted">Nenhum artigo nesta edição.</li>}
            </ul>
            <div className="border-t border-navy/10 p-3">
              <button type="button" onClick={() => setTela({ tipo: "artigo", edicao: e, artigo: null })} className={BOTAO_CLARO}>
                Adicionar artigo
              </button>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
