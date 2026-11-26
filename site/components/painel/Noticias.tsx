"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/painelApi";
import { BOTAO, BOTAO_CLARO, CAMPO, Erro, LINK, SESSAO_EXPIRADA, mensagemDeErro, useEnvio } from "./ui";

interface Noticia {
  id: string;
  titulo: string;
  resumo: string;
  corpo: string;
  imagemUrl: string | null;
  publicado: boolean;
  publicadoEm: string | null;
  criadoEm: string;
}

const data = (iso: string) => new Date(iso).toLocaleDateString("pt-BR");

function FormNoticia({ noticia, aoSalvar, aoCancelar }: { noticia: Noticia | null; aoSalvar: () => void; aoCancelar: () => void }) {
  const { erro, enviando, aoEnviar } = useEnvio(SESSAO_EXPIRADA, async (d) => {
    const dados = {
      titulo: d.get("titulo"),
      resumo: d.get("resumo"),
      corpo: d.get("corpo"),
      imagemUrl: String(d.get("imagemUrl")).trim() || null,
      publicado: d.get("publicado") === "on",
    };
    await (noticia ? api(`/noticias/${noticia.id}`, { method: "PATCH", body: dados }) : api("/noticias", { method: "POST", body: dados }));
    aoSalvar();
  });

  return (
    <form onSubmit={aoEnviar} className="space-y-5 rounded-lg border border-navy/10 bg-white p-6 shadow-sm">
      <h2 className="font-serif text-2xl font-semibold text-navy">{noticia ? "Editar notícia" : "Nova notícia"}</h2>
      <label className="block text-sm font-medium text-navy">
        Título
        <input name="titulo" required minLength={3} maxLength={200} defaultValue={noticia?.titulo} className={CAMPO} />
      </label>
      <label className="block text-sm font-medium text-navy">
        Resumo <span className="font-normal text-muted">(aparece na página inicial, até 400 caracteres)</span>
        <textarea name="resumo" required maxLength={400} rows={3} defaultValue={noticia?.resumo} className={CAMPO} />
      </label>
      <label className="block text-sm font-medium text-navy">
        Texto completo
        <textarea name="corpo" required maxLength={20000} rows={10} defaultValue={noticia?.corpo} className={CAMPO} />
      </label>
      <label className="block text-sm font-medium text-navy">
        Endereço da imagem <span className="font-normal text-muted">(opcional, começa com https://)</span>
        <input name="imagemUrl" type="url" pattern="https://.*" maxLength={500} defaultValue={noticia?.imagemUrl ?? ""} className={CAMPO} />
      </label>
      <label className="flex items-center gap-2 text-sm font-medium text-navy">
        <input name="publicado" type="checkbox" defaultChecked={noticia?.publicado} className="h-4 w-4 accent-crimson" />
        Publicada (visível no site)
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

export default function Noticias() {
  const [itens, setItens] = useState<Noticia[] | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [editando, setEditando] = useState<Noticia | "nova" | null>(null);
  const [confirmando, setConfirmando] = useState<string | null>(null);
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    let ativo = true;
    api<Noticia[]>("/noticias/admin/todas")
      .then((lista) => ativo && setItens(lista))
      .catch((falha: unknown) => ativo && setErro(mensagemDeErro(falha, SESSAO_EXPIRADA)));
    return () => {
      ativo = false;
    };
  }, [recarga]);

  async function executar(acao: () => Promise<unknown>) {
    setErro(null);
    try {
      await acao();
      setConfirmando(null);
      setRecarga((n) => n + 1);
    } catch (falha) {
      setErro(mensagemDeErro(falha, SESSAO_EXPIRADA));
    }
  }

  if (editando) {
    return (
      <FormNoticia
        noticia={editando === "nova" ? null : editando}
        aoSalvar={() => {
          setEditando(null);
          setRecarga((n) => n + 1);
        }}
        aoCancelar={() => setEditando(null)}
      />
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-semibold text-navy">Notícias</h1>
        <button type="button" onClick={() => setEditando("nova")} className={BOTAO}>
          Nova notícia
        </button>
      </div>
      <Erro texto={erro} />

      {itens === null && !erro && <p className="mt-8 text-muted">Carregando…</p>}
      {itens?.length === 0 && <p className="mt-8 text-muted">Nenhuma notícia cadastrada ainda.</p>}

      <ul className="mt-6 divide-y divide-navy/10 rounded-lg border border-navy/10 bg-white">
        {itens?.map((n) => (
          <li key={n.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div className="min-w-0">
              <p className="truncate font-semibold text-navy">{n.titulo}</p>
              <p className="mt-1 text-sm text-muted">
                <span className={n.publicado ? "font-semibold text-forest" : "font-semibold text-gold"}>{n.publicado ? "Publicada" : "Rascunho"}</span>
                {" · "}
                {n.publicadoEm ? `publicada em ${data(n.publicadoEm)}` : `criada em ${data(n.criadoEm)}`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => setEditando(n)} className={LINK}>
                Editar
              </button>
              <button type="button" onClick={() => executar(() => api(`/noticias/${n.id}`, { method: "PATCH", body: { publicado: !n.publicado } }))} className={LINK}>
                {n.publicado ? "Despublicar" : "Publicar"}
              </button>
              {confirmando === n.id ? (
                <>
                  <button type="button" onClick={() => executar(() => api(`/noticias/${n.id}`, { method: "DELETE" }))} className={BOTAO}>
                    Confirmar exclusão
                  </button>
                  <button type="button" onClick={() => setConfirmando(null)} className={LINK}>
                    Cancelar
                  </button>
                </>
              ) : (
                <button type="button" onClick={() => setConfirmando(n.id)} className={LINK}>
                  Excluir
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
