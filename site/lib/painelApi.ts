const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export class ErroApi extends Error {
  constructor(readonly status: number) {
    super(`HTTP ${status}`);
  }
}

export const urlArquivo = (nome: string) => `${API}/arquivos/${nome}`;

/** Envia um PDF ou imagem. A API confere o conteúdo e devolve o nome gerado, que o formulário guarda no registro. */
export async function enviarArquivo(arquivo: File, tipo: "pdf" | "imagem"): Promise<{ nome: string }> {
  const form = new FormData();
  form.append("arquivo", arquivo);
  const res = await fetch(`${API}/arquivos?tipo=${tipo}`, { method: "POST", credentials: "include", body: form });
  if (!res.ok) throw new ErroApi(res.status);
  return (await res.json()) as { nome: string };
}

/** Chamada à API com o cookie de sessão (httpOnly, definido pela própria API). Falha de rede lança TypeError; resposta de erro lança ErroApi. */
export async function api<T>(path: string, opcoes: { method?: string; body?: unknown } = {}): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    method: opcoes.method ?? "GET",
    credentials: "include",
    headers: opcoes.body ? { "Content-Type": "application/json" } : undefined,
    body: opcoes.body ? JSON.stringify(opcoes.body) : undefined,
  });
  if (!res.ok) throw new ErroApi(res.status);
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}
