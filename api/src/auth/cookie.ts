const EM_PRODUCAO = process.env.NODE_ENV === 'production';

// O prefixo __Host- só vale com Secure, por isso só é usado em produção (HTTPS).
export const COOKIE_SESSAO = EM_PRODUCAO ? '__Host-sessao' : 'sessao';
export const SESSAO_MS = 2 * 60 * 60 * 1000;

export const opcoesCookie = {
  httpOnly: true,
  secure: EM_PRODUCAO,
  sameSite: 'strict' as const,
  path: '/',
};

export function lerCookie(cabecalho: string | undefined, nome: string): string | undefined {
  return cabecalho
    ?.split(';')
    .map((par) => par.trim().split('='))
    .find(([chave]) => chave === nome)?.[1];
}
