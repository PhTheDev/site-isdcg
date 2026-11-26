"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { ErroApi } from "@/lib/painelApi";

export const CAMPO = "mt-1 block w-full rounded border border-navy/20 bg-white px-3 py-2 text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40";
const BASE_BOTAO = "rounded px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-60";
export const BOTAO = `${BASE_BOTAO} bg-crimson text-white hover:bg-crimson/90`;
export const BOTAO_CLARO = `${BASE_BOTAO} border border-navy/30 text-navy hover:bg-navy hover:text-white`;
export const LINK = "text-sm font-semibold text-crimson hover:underline";
export const SESSAO_EXPIRADA = "Sessão expirada. Recarregue a página para entrar de novo.";

export function mensagemDeErro(erro: unknown, mensagem401: string): string {
  if (erro instanceof ErroApi) {
    if (erro.status === 401) return mensagem401;
    if (erro.status === 429) return "Muitas tentativas. Aguarde um minuto e tente de novo.";
    if (erro.status === 400) return "Confira os dados informados.";
  }
  return "Não foi possível falar com o servidor. Tente novamente em instantes.";
}

export function Cartao({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-md rounded-lg border border-navy/10 bg-white p-8 shadow-sm">
      <h1 className="font-serif text-2xl font-semibold text-navy">{titulo}</h1>
      {children}
    </div>
  );
}

export function Erro({ texto }: { texto: string | null }) {
  return texto ? (
    <p role="alert" className="mt-4 rounded border border-crimson/30 bg-crimson/5 px-3 py-2 text-sm text-crimson">
      {texto}
    </p>
  ) : null;
}

export function Campo({ rotulo, dica, children }: { rotulo: string; dica?: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-medium text-navy">
      {rotulo}
      {dica && <span className="font-normal text-muted"> ({dica})</span>}
      {children}
    </label>
  );
}

/** Editar, publicar/despublicar (quando faz sentido) e excluir com confirmação em dois passos. */
export function Acoes({ publicado, aoEditar, aoAlternar, aoExcluir }: { publicado?: boolean; aoEditar: () => void; aoAlternar?: () => void; aoExcluir: () => void }) {
  const [confirmando, setConfirmando] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={aoEditar} className={LINK}>
        Editar
      </button>
      {aoAlternar && (
        <button type="button" onClick={aoAlternar} className={LINK}>
          {publicado ? "Despublicar" : "Publicar"}
        </button>
      )}
      {confirmando ? (
        <>
          <button type="button" onClick={aoExcluir} className={BOTAO}>
            Confirmar exclusão
          </button>
          <button type="button" onClick={() => setConfirmando(false)} className={LINK}>
            Cancelar
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setConfirmando(true)} className={LINK}>
          Excluir
        </button>
      )}
    </div>
  );
}

/** Envia o formulário para a API, mostra o erro se houver e deixa o botão desativado enquanto espera. */
export function useEnvio(mensagem401: string, enviar: (dados: FormData) => Promise<void>) {
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function aoEnviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Um arquivo ainda subindo (CampoArquivo) ficaria de fora do registro: espera terminar.
    if (e.currentTarget.querySelector('[data-enviando="true"]')) {
      setErro("Aguarde o envio do arquivo terminar.");
      return;
    }
    const dados = new FormData(e.currentTarget);
    setEnviando(true);
    setErro(null);
    try {
      await enviar(dados);
    } catch (falha) {
      setErro(mensagemDeErro(falha, mensagem401));
      setEnviando(false);
    }
  }
  return { erro, enviando, aoEnviar };
}
