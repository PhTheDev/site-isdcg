"use client";

import { useState, type ChangeEvent } from "react";
import { ErroApi, enviarArquivo, urlArquivo } from "@/lib/painelApi";
import { BOTAO_CLARO, Erro, LINK } from "./ui";

const ACEITA = { pdf: "application/pdf", imagem: "image/jpeg,image/png,image/webp" };
const AJUDA = { pdf: "PDF de até 25 MB", imagem: "JPG, PNG ou WebP de até 5 MB" };

function mensagem(falha: unknown, tipo: "pdf" | "imagem"): string {
  if (falha instanceof ErroApi) {
    if (falha.status === 400) return `Arquivo não aceito. Envie ${AJUDA[tipo]}.`;
    if (falha.status === 413) return `Arquivo grande demais. Envie ${AJUDA[tipo]}.`;
    if (falha.status === 401) return "Sessão expirada. Recarregue a página para entrar de novo.";
  }
  return "Não foi possível enviar o arquivo. Tente novamente.";
}

/** Sobe o arquivo assim que é escolhido; o formulário recebe só o nome (campo oculto `name`). */
export default function CampoArquivo({ name, tipo, rotulo, inicial }: { name: string; tipo: "pdf" | "imagem"; rotulo: string; inicial?: string | null }) {
  const [nome, setNome] = useState(inicial ?? "");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function aoEscolher(e: ChangeEvent<HTMLInputElement>) {
    const campo = e.target;
    const arquivo = campo.files?.[0];
    if (!arquivo) return;
    setEnviando(true);
    setErro(null);
    try {
      setNome((await enviarArquivo(arquivo, tipo)).nome);
    } catch (falha) {
      setErro(mensagem(falha, tipo));
    } finally {
      setEnviando(false);
      campo.value = "";
    }
  }

  const oQue = tipo === "pdf" ? "PDF" : "Imagem";
  return (
    <div data-enviando={enviando}>
      <span className="block text-sm font-medium text-navy">
        {rotulo} <span className="font-normal text-muted">({AJUDA[tipo]})</span>
      </span>
      <input type="hidden" name={name} value={nome} />
      <div className="mt-2 flex flex-wrap items-center gap-4 rounded-2xl border border-dashed border-navy/25 bg-navy/[0.02] p-4">
        {nome && tipo === "imagem" && (
          // eslint-disable-next-line @next/next/no-img-element -- miniatura do arquivo que acabou de ser enviado
          <img src={urlArquivo(nome)} alt="Imagem atual" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
        )}
        {nome && tipo === "pdf" && <span className="flex h-20 w-16 shrink-0 items-center justify-center rounded-xl bg-crimson/10 text-sm font-bold text-crimson">PDF</span>}
        <div className="min-w-0 flex-1 text-sm">
          {nome ? (
            <>
              <p className="font-medium text-navy">{oQue} enviado</p>
              <p className="mt-1">
                <a href={urlArquivo(nome)} target="_blank" rel="noopener noreferrer" className={`${LINK} -ml-2`}>
                  Abrir
                </a>
                <button type="button" onClick={() => setNome("")} className={LINK}>
                  Remover
                </button>
              </p>
            </>
          ) : (
            <p className="text-muted">{enviando ? "Enviando…" : "Nenhum arquivo enviado."}</p>
          )}
        </div>
        <label className={`${BOTAO_CLARO} cursor-pointer ${enviando ? "pointer-events-none opacity-60" : ""}`}>
          {enviando ? "Enviando…" : nome ? "Trocar" : "Escolher arquivo"}
          <input type="file" accept={ACEITA[tipo]} onChange={aoEscolher} disabled={enviando} className="sr-only" />
        </label>
      </div>
      <Erro texto={erro} />
    </div>
  );
}
