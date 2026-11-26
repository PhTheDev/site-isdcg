"use client";

import { useState } from "react";
import { api } from "@/lib/painelApi";
import CampoArquivo from "./CampoArquivo";
import { Acoes, BOTAO, BOTAO_CLARO, CAMPO, Campo, Erro, SESSAO_EXPIRADA, useEnvio } from "./ui";
import { useLista } from "./useLista";

interface Pessoa {
  id: string;
  nome: string;
  tipo: "DIRECAO" | "PROFESSOR";
  cargo: string;
  titulacao: string;
  disciplinas: string | null;
  lattes: string | null;
  foto: string | null;
  ordem: number;
  ativo: boolean;
}

const vazioParaNulo = (v: FormDataEntryValue | null) => String(v ?? "").trim() || null;

function FormPessoa({ pessoa, aoSalvar, aoCancelar }: { pessoa: Pessoa | null; aoSalvar: () => void; aoCancelar: () => void }) {
  const { erro, enviando, aoEnviar } = useEnvio(SESSAO_EXPIRADA, async (d) => {
    const dados = {
      nome: d.get("nome"),
      tipo: d.get("tipo"),
      cargo: d.get("cargo"),
      titulacao: d.get("titulacao"),
      disciplinas: vazioParaNulo(d.get("disciplinas")),
      lattes: vazioParaNulo(d.get("lattes")),
      foto: vazioParaNulo(d.get("foto")),
      ordem: Number(d.get("ordem") || 0),
      ativo: d.get("ativo") === "on",
    };
    await (pessoa ? api(`/pessoas/${pessoa.id}`, { method: "PATCH", body: dados }) : api("/pessoas", { method: "POST", body: dados }));
    aoSalvar();
  });

  return (
    <form onSubmit={aoEnviar} className="space-y-5 rounded-lg border border-navy/10 bg-white p-6 shadow-sm">
      <h2 className="font-serif text-2xl font-semibold text-navy">{pessoa ? "Editar pessoa" : "Nova pessoa"}</h2>
      <Campo rotulo="Nome">
        <input name="nome" required minLength={2} maxLength={200} defaultValue={pessoa?.nome} className={CAMPO} />
      </Campo>
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo rotulo="Grupo">
          <select name="tipo" defaultValue={pessoa?.tipo ?? "PROFESSOR"} className={CAMPO}>
            <option value="DIRECAO">Direção</option>
            <option value="PROFESSOR">Professor</option>
          </select>
        </Campo>
        <Campo rotulo="Cargo" dica="ex.: Diretor, Professor">
          <input name="cargo" required maxLength={100} defaultValue={pessoa?.cargo} className={CAMPO} />
        </Campo>
      </div>
      <Campo rotulo="Titulação" dica="e instituição">
        <input name="titulacao" required maxLength={300} defaultValue={pessoa?.titulacao} className={CAMPO} />
      </Campo>
      <Campo rotulo="Disciplinas" dica="opcional">
        <input name="disciplinas" maxLength={500} defaultValue={pessoa?.disciplinas ?? ""} className={CAMPO} />
      </Campo>
      <Campo rotulo="Currículo Lattes" dica="opcional, começa com https://">
        <input name="lattes" type="url" pattern="https://.*" maxLength={500} defaultValue={pessoa?.lattes ?? ""} className={CAMPO} />
      </Campo>
      <CampoArquivo name="foto" tipo="imagem" rotulo="Foto" inicial={pessoa?.foto} />
      <p className="text-xs text-muted">Publique a foto apenas com o consentimento da pessoa.</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo rotulo="Ordem de exibição" dica="menor aparece primeiro">
          <input name="ordem" type="number" min={0} max={9999} defaultValue={pessoa?.ordem ?? 0} className={CAMPO} />
        </Campo>
        <label className="flex items-center gap-2 pt-7 text-sm font-medium text-navy">
          <input name="ativo" type="checkbox" defaultChecked={pessoa?.ativo ?? true} className="h-4 w-4 accent-crimson" />
          Ativo (aparece no site)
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

export default function Pessoas() {
  const { itens, erro, recarregar, executar } = useLista<Pessoa>("/pessoas/admin/todas");
  const [editando, setEditando] = useState<Pessoa | "nova" | null>(null);

  if (editando) {
    return (
      <FormPessoa
        pessoa={editando === "nova" ? null : editando}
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
        <h1 className="font-serif text-3xl font-semibold text-navy">Corpo docente</h1>
        <button type="button" onClick={() => setEditando("nova")} className={BOTAO}>
          Nova pessoa
        </button>
      </div>
      <Erro texto={erro} />
      {itens === null && !erro && <p className="mt-8 text-muted">Carregando…</p>}
      {itens?.length === 0 && <p className="mt-8 text-muted">Ninguém cadastrado ainda.</p>}

      <ul className="mt-6 divide-y divide-navy/10 rounded-lg border border-navy/10 bg-white">
        {itens?.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div className="min-w-0">
              <p className="truncate font-semibold text-navy">{p.nome}</p>
              <p className="mt-1 text-sm text-muted">
                {p.tipo === "DIRECAO" ? "Direção" : "Professor"} · {p.cargo} · ordem {p.ordem}
                {!p.ativo && <span className="ml-2 font-semibold text-gold">inativo (oculto no site)</span>}
              </p>
            </div>
            <Acoes aoEditar={() => setEditando(p)} aoExcluir={() => executar(() => api(`/pessoas/${p.id}`, { method: "DELETE" }))} />
          </li>
        ))}
      </ul>
    </div>
  );
}
