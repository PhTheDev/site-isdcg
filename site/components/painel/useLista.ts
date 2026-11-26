"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/painelApi";
import { SESSAO_EXPIRADA, mensagemDeErro } from "./ui";

/** Carrega uma lista da API (rotas /admin/...) e oferece `executar` para ações que mudam dados e recarregam a lista. */
export function useLista<T>(caminho: string) {
  const [itens, setItens] = useState<T[] | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    let ativo = true;
    api<T[]>(caminho)
      .then((lista) => ativo && setItens(lista))
      .catch((falha: unknown) => ativo && setErro(mensagemDeErro(falha, SESSAO_EXPIRADA)));
    return () => {
      ativo = false;
    };
  }, [caminho, recarga]);

  const recarregar = () => setRecarga((n) => n + 1);

  async function executar(acao: () => Promise<unknown>) {
    setErro(null);
    try {
      await acao();
      recarregar();
    } catch (falha) {
      setErro(mensagemDeErro(falha, SESSAO_EXPIRADA));
    }
  }

  return { itens, erro, recarregar, executar };
}
