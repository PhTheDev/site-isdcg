"use client";

import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
const RETRY_MIN_MS = 3_000;
const RETRY_MAX_MS = 30_000;

/**
 * Busca um recurso na API. Devolve `null` enquanto não houver resposta (carregando ou API fora do ar):
 * em caso de falha tenta de novo com espera crescente, até a página fechar.
 */
export function useApi<T>(path: string): T | null {
  const [items, setItems] = useState<T | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    let delay = RETRY_MIN_MS;

    async function load() {
      try {
        const res = await fetch(`${API}${path}`, { signal: controller.signal });
        if (!res.ok) throw new Error(String(res.status));
        setItems((await res.json()) as T);
      } catch {
        if (controller.signal.aborted) return;
        timer = setTimeout(load, delay);
        delay = Math.min(delay * 2, RETRY_MAX_MS);
      }
    }

    load();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [path]);

  return items;
}

export const useApiList = <T,>(path: string) => useApi<T[]>(path);
