"use client";

import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ErroApi } from "@/lib/painelApi";
import Icone from "./Icone";

export const CAMPO = "mt-1 block w-full rounded-xl border border-navy/20 bg-white px-4 py-2.5 text-ink shadow-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40";
const BASE_BOTAO = "rounded-full px-6 py-2.5 text-sm font-semibold transition-colors disabled:opacity-60";
export const BOTAO = `${BASE_BOTAO} bg-crimson text-white shadow-sm hover:bg-crimson/90`;
export const BOTAO_CLARO = `${BASE_BOTAO} border border-navy/30 bg-white text-navy hover:bg-navy hover:text-white`;
export const LINK = "rounded px-2 py-1 text-sm font-semibold text-navy hover:bg-navy/5 hover:text-crimson";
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
    <div className="mx-auto max-w-md rounded-3xl border border-navy/10 bg-white p-8 shadow-lg shadow-navy/5">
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

/** Rótulo + campo. Em textos longos (textarea com maxlength) mostra quantos caracteres já foram usados. */
export function Campo({ rotulo, dica, children }: { rotulo: string; dica?: string; children: ReactNode }) {
  const ref = useRef<HTMLLabelElement>(null);
  const [uso, setUso] = useState<{ n: number; max: number } | null>(null);
  const medir = () => {
    const el = ref.current?.querySelector<HTMLTextAreaElement>("textarea[maxlength]");
    setUso(el ? { n: el.value.length, max: el.maxLength } : null);
  };
  useEffect(medir, []);

  return (
    <label ref={ref} onInput={medir} className="block text-sm font-medium text-navy">
      {rotulo}
      {dica && <span className="font-normal text-muted"> ({dica})</span>}
      {children}
      {uso && (
        <span className={`mt-1 block text-right text-xs font-normal ${uso.n > uso.max * 0.9 ? "text-crimson" : "text-muted"}`}>
          {uso.n}/{uso.max}
        </span>
      )}
    </label>
  );
}

/** Interruptor (liga/desliga) que se comporta como um checkbox do formulário. */
export function Interruptor({ name, rotulo, dica, padrao }: { name: string; rotulo: string; dica?: string; padrao?: boolean }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input name={name} type="checkbox" defaultChecked={padrao} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="mt-0.5 h-6 w-11 shrink-0 rounded-full bg-navy/20 transition-colors after:m-0.5 after:block after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-forest peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-gold"
      />
      <span>
        <span className="block text-sm font-medium text-navy">{rotulo}</span>
        {dica && <span className="block text-xs text-muted">{dica}</span>}
      </span>
    </label>
  );
}

export function Secao({ titulo, descricao, children }: { titulo: string; descricao?: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">{titulo}</h3>
      {descricao && <p className="mt-1 text-sm text-muted">{descricao}</p>}
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}

/** Moldura dos formulários: cabeçalho com “voltar”, conteúdo em seções e barra de ações que acompanha a rolagem. */
export function Formulario({ titulo, descricao, aoEnviar, aoCancelar, enviando, erro, children }: { titulo: string; descricao?: string; aoEnviar: (e: FormEvent<HTMLFormElement>) => void; aoCancelar: () => void; enviando: boolean; erro: string | null; children: ReactNode }) {
  return (
    <form onSubmit={aoEnviar} className="mx-auto max-w-4xl rounded-3xl border border-navy/10 bg-white shadow-sm">
      <div className="border-b border-navy/10 px-6 py-6 sm:px-8">
        <button type="button" onClick={aoCancelar} className={`${LINK} -ml-2`}>
          ← Voltar para a lista
        </button>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">{titulo}</h2>
        {descricao && <p className="mt-1 text-muted">{descricao}</p>}
      </div>
      <div className="space-y-10 px-6 py-8 sm:px-8">{children}</div>
      <div className="sticky bottom-0 flex flex-wrap items-center gap-3 rounded-b-3xl border-t border-navy/10 bg-white/90 px-6 py-4 backdrop-blur sm:px-8">
        <button type="submit" disabled={enviando} className={BOTAO}>
          {enviando ? "Salvando…" : "Salvar"}
        </button>
        <button type="button" onClick={aoCancelar} className={BOTAO_CLARO}>
          Cancelar
        </button>
        <div className="min-w-0 flex-1 [&>p]:mt-0">
          <Erro texto={erro} />
        </div>
      </div>
    </form>
  );
}

export function Aviso({ texto }: { texto: string | null }) {
  return texto ? (
    <p role="status" className="mt-4 rounded-2xl border border-forest/30 bg-forest/10 px-4 py-3 text-sm font-medium text-forest">
      ✓ {texto}
    </p>
  ) : null;
}

const TONS = { ok: "bg-forest/10 text-forest", aviso: "bg-gold/20 text-navy", neutro: "bg-navy/10 text-navy" };

export function Selo({ tom, children }: { tom: keyof typeof TONS; children: ReactNode }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${TONS[tom]}`}>{children}</span>;
}

interface CartaoItemProps {
  titulo: string;
  selo?: ReactNode;
  detalhes?: ReactNode;
  acoes: ReactNode;
  /** Endereço da imagem. `null` mostra um espaço vazio no lugar; sem a propriedade, o card não tem imagem. */
  imagem?: string | null;
  /** Imagem em círculo (foto de pessoa) em vez de faixa no topo. */
  redonda?: boolean;
}

/** Um item da lista, em card: imagem (opcional), selo de situação, título, detalhes e as ações no rodapé. */
export function CartaoItem({ titulo, selo, detalhes, acoes, imagem, redonda }: CartaoItemProps) {
  const temImagem = imagem !== undefined;
  const iniciais = titulo.replace(/[^A-Za-zÀ-ÿ ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  return (
    <li className="flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy/10">
      {temImagem && !redonda &&
        (imagem ? (
          // eslint-disable-next-line @next/next/no-img-element -- a imagem vem da API, fora do domínio do site
          <img src={imagem} alt="" loading="lazy" className="aspect-video w-full object-cover" />
        ) : (
          <div className="flex aspect-video w-full items-center justify-center bg-navy/5 text-sm text-muted">Sem imagem</div>
        ))}
      <div className="flex flex-1 flex-col p-5">
        {temImagem && redonda &&
          (imagem ? (
            // eslint-disable-next-line @next/next/no-img-element -- a foto vem da API, fora do domínio do site
            <img src={imagem} alt="" loading="lazy" className="mb-4 h-16 w-16 rounded-full object-cover ring-2 ring-gold/60" />
          ) : (
            <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-navy font-serif text-xl text-gold-light" aria-hidden="true">
              {iniciais || "·"}
            </span>
          ))}
        {selo && <div className="mb-2">{selo}</div>}
        <p className="line-clamp-2 font-semibold text-navy">{titulo}</p>
        {detalhes && <p className="mt-1 text-sm text-muted">{detalhes}</p>}
        <div className="mt-auto pt-4">
          <div className="border-t border-navy/10 pt-4 [&>div]:-mx-2">{acoes}</div>
        </div>
      </div>
    </li>
  );
}

export function CabecalhoPagina({ titulo, descricao, acao }: { titulo: string; descricao?: string; acao?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-navy">{titulo}</h1>
        {descricao && <p className="mt-1 text-muted">{descricao}</p>}
      </div>
      {acao}
    </div>
  );
}

interface ListaAdminProps<T> {
  titulo: string;
  descricao?: string;
  rotuloNovo: string;
  aoNovo: () => void;
  itens: T[] | null;
  erro: string | null;
  aviso?: string | null;
  vazio: string;
  texto: (item: T) => string; // o que o filtro compara
  linha: (item: T) => ReactNode;
}

const LIMITE_FILTRO = 5;

/** Página de lista do painel: cabeçalho, botão de criar, filtro (quando a lista cresce), contador e estados vazio/carregando. */
export function ListaAdmin<T extends { id: string }>({ titulo, descricao, rotuloNovo, aoNovo, itens, erro, aviso, vazio, texto, linha }: ListaAdminProps<T>) {
  const [busca, setBusca] = useState("");
  const termo = busca.trim().toLowerCase();
  const visiveis = itens && termo ? itens.filter((i) => texto(i).toLowerCase().includes(termo)) : itens;

  return (
    <div>
      <CabecalhoPagina
        titulo={titulo}
        descricao={descricao}
        acao={
          <button type="button" onClick={aoNovo} className={BOTAO}>
            <Icone nome="mais" className="mr-1 -ml-1 inline h-4 w-4 align-[-3px]" />{rotuloNovo}
          </button>
        }
      />
      <Erro texto={erro} />
      <Aviso texto={aviso ?? null} />
      {itens === null && !erro && <p className="mt-8 text-muted">Carregando…</p>}
      {itens?.length === 0 && <p className="mt-6 rounded-3xl border border-dashed border-navy/20 bg-white p-10 text-center text-muted">{vazio}</p>}

      {itens && itens.length > 0 && (
        <>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            {itens.length > LIMITE_FILTRO ? (
              <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Filtrar a lista…" aria-label="Filtrar a lista" className={`${CAMPO} mt-0 max-w-xs`} />
            ) : (
              <span />
            )}
            <p className="text-sm text-muted">
              {visiveis?.length} de {itens.length}
            </p>
          </div>
          <ul className="mt-3 grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">{visiveis?.map((i) => <Fragment key={i.id}>{linha(i)}</Fragment>)}</ul>
          {visiveis?.length === 0 && <p className="mt-6 text-center text-muted">Nada encontrado para “{busca}”.</p>}
        </>
      )}
    </div>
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
