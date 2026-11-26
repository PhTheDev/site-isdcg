"use client";

import { useState, type ChangeEvent } from "react";
import { ErroApi, enviarArquivo, urlArquivo } from "@/lib/painelApi";
import { Erro, LINK } from "./ui";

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

  return (
    <div data-enviando={enviando}>
      <span className="block text-sm font-medium text-navy">
        {rotulo} <span className="font-normal text-muted">({AJUDA[tipo]})</span>
      </span>
      <input type="hidden" name={name} value={nome} />
      {nome && (
        <p className="mt-1 text-sm">
          <a href={urlArquivo(nome)} target="_blank" rel="noopener noreferrer" className={LINK}>
            Ver arquivo atual
          </a>
          {" · "}
          <button type="button" onClick={() => setNome("")} className={LINK}>
            Remover
          </button>
        </p>
      )}
      <input type="file" accept={ACEITA[tipo]} onChange={aoEscolher} disabled={enviando} className="mt-2 block text-sm" />
      {enviando && <p className="mt-1 text-sm text-muted">Enviando…</p>}
      <Erro texto={erro} />
    </div>
  );
}
