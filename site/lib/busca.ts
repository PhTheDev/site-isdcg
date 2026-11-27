import { course, crest, journal, site, values } from "./content";

export interface PaginaBuscavel {
  titulo: string;
  href: string;
  texto: string;
}

// Índice das páginas fixas do site, montado a partir do conteúdo já existente em content.ts.
const { contact } = site;
export const PAGINAS: PaginaBuscavel[] = [
  { titulo: "Sobre o Instituto", href: "/sobre", texto: [site.tagline, ...values.map((v) => `${v.title} ${v.text}`), ...crest.map((c) => c.text), "missão biblioteca acervo brasão"].join(" ") },
  { titulo: "Histórico", href: "/historico", texto: "história linha do tempo origens fundação diretores" },
  { titulo: "Formação: Mestrado em Direito Canônico", href: "/formacao", texto: [course.intro, ...course.sections.map((s) => `${s.title} ${s.text}`), ...course.faq.map((f) => `${f.q} ${f.a}`)].join(" ") },
  { titulo: "Corpo docente", href: "/corpo-docente", texto: "direção professores titulação currículo lattes disciplinas" },
  { titulo: "Revista", href: "/revista", texto: `${journal.intro} artigos publicações ISSN periódico` },
  { titulo: "Repositório de Dissertações", href: "/dissertacoes", texto: "dissertações trabalhos defendidos orientador pesquisa como citar depósito" },
  { titulo: "Contato", href: "/contato", texto: [contact.address, contact.city, contact.phone, contact.whatsapp, contact.email, contact.hours, "secretaria financeiro endereço telefone"].join(" ") },
];

/** Minúsculas e sem acento: "formação" casa com "formacao". */
export const normalizar = (texto: string) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Cada palavra da busca precisa aparecer em algum dos campos. */
export function casa(termo: string, ...campos: (string | null | undefined)[]): boolean {
  const alvo = normalizar(campos.filter(Boolean).join(" "));
  return normalizar(termo)
    .split(/\s+/)
    .filter(Boolean)
    .every((palavra) => alvo.includes(palavra));
}
