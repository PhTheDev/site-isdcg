"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { ErroApi, api } from "@/lib/painelApi";
import Icone, { type NomeIcone } from "./Icone";
import { BOTAO, CAMPO, Cartao, Erro, useEnvio } from "./ui";

type Estado = { fase: "verificando" } | { fase: "indisponivel" } | { fase: "senha" } | { fase: "painel"; email: string };

const BASE = "/painel-admin-login";
const SECOES: { href: string; label: string; icone: NomeIcone }[] = [
  { href: BASE, label: "Início", icone: "inicio" },
  { href: `${BASE}/noticias`, label: "Notícias", icone: "noticias" },
  { href: `${BASE}/docentes`, label: "Corpo docente", icone: "docentes" },
  { href: `${BASE}/dissertacoes`, label: "Dissertações", icone: "dissertacoes" },
  { href: `${BASE}/eventos`, label: "Eventos", icone: "eventos" },
];
const ABERTO = 280;
const FECHADO = 80;
const ITEM_PX = 52; // altura do item (44) + espaço (8): é o passo da pílula que desliza
const CHAVE_MENU = "painel-menu-aberto";

function FormSenha({ aoAbrirSessao }: { aoAbrirSessao: (email: string) => void }) {
  const { erro, enviando, aoEnviar } = useEnvio("Credenciais inválidas ou acesso temporariamente bloqueado.", async (dados) => {
    await api("/auth/login", { method: "POST", body: { email: dados.get("email"), senha: dados.get("senha") } });
    const { email } = await api<{ email: string }>("/auth/eu");
    aoAbrirSessao(email);
  });

  const [mostrar, setMostrar] = useState(false);
  const campo = `${CAMPO} mt-0 rounded-2xl py-3 pl-11`;
  const icone = "pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-navy/60";

  return (
    <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-xl shadow-navy/5 sm:p-8">
      <div className="mb-8 text-center">
        <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-navy text-gold-light">
          <Icone nome="escudo" className="h-8 w-8" />
        </span>
        <h1 className="font-serif text-3xl font-semibold text-navy sm:text-4xl">Acesso restrito</h1>
        <p className="mt-2 text-sm text-muted">Entre para editar o conteúdo do site.</p>
      </div>
      <form onSubmit={aoEnviar} className="space-y-5">
        <label className="block text-sm font-semibold text-navy">
          E-mail
          <span className="relative mt-2 block">
            <Icone nome="usuario" className={icone} />
            <input name="email" type="email" required autoComplete="username" maxLength={255} className={`${campo} pr-4`} />
          </span>
        </label>
        <label className="block text-sm font-semibold text-navy">
          Senha
          <span className="relative mt-2 block">
            <Icone nome="cadeado" className={icone} />
            <input name="senha" type={mostrar ? "text" : "password"} required autoComplete="current-password" maxLength={200} className={`${campo} pr-12`} />
            <button
              type="button"
              onClick={() => setMostrar(!mostrar)}
              aria-label={mostrar ? "Ocultar senha" : "Mostrar senha"}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 text-navy/60 hover:text-navy"
            >
              <Icone nome={mostrar ? "olhoRiscado" : "olho"} className="h-5 w-5" />
            </button>
          </span>
        </label>
        <Erro texto={erro} />
        <button type="submit" disabled={enviando} className={`${BOTAO} w-full py-3.5 text-base shadow-lg shadow-crimson/20`}>
          {enviando ? "Verificando…" : "Acessar painel →"}
        </button>
      </form>
      <p className="mt-6 text-center text-xs text-muted">Esqueceu a senha? Fale com quem administra o site.</p>
    </div>
  );
}

/** Tela dividida: painel do brasão à esquerda (só em telas largas) e o formulário à direita. */
function TelaLogin({ aoAbrirSessao }: { aoAbrirSessao: (email: string) => void }) {
  return (
    <div className="min-h-screen lg:flex">
      <div className="relative hidden flex-1 items-center justify-center overflow-hidden bg-navy-deep lg:flex" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(195,154,62,0.28),transparent_60%)]" />
        <div className="relative px-12 text-center text-white">
          <Image src="/img/brasao.png" alt="" width={246} height={342} className="mx-auto h-48 w-auto drop-shadow-2xl" />
          <p className="mt-8 font-serif text-3xl font-semibold">Instituto Superior de Direito Canônico Goianiense</p>
          <p className="mt-3 font-serif text-lg text-gold-light italic">Lex, Veritas, Iustitia</p>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center p-6 sm:p-12 lg:p-16">
        <div className="w-full max-w-md">
          <div className="mb-8 flex justify-center lg:hidden">
            <Image src="/img/brasao-horizontal.png" alt="Instituto Superior de Direito Canônico Goianiense" width={797} height={340} className="h-16 w-auto" />
          </div>
          <FormSenha aoAbrirSessao={aoAbrirSessao} />
          <p className="mt-8 text-center text-xs text-muted">&copy; {new Date().getFullYear()} ISDCGO. Todos os direitos reservados.</p>
        </div>
      </div>
    </div>
  );
}

function Menu({ aberto, aoNavegar }: { aberto: boolean; aoNavegar?: () => void }) {
  const pathname = usePathname();
  const ativo = SECOES.findIndex((x) => (x.href === BASE ? pathname === BASE : pathname.startsWith(x.href)));

  return (
    <nav aria-label="Painel" className="relative space-y-2 px-2 py-6">
      {ativo >= 0 && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-6 right-4 left-4 h-11 rounded-2xl bg-navy/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateY(${ativo * ITEM_PX}px)` }}
        />
      )}
      {SECOES.map((x, i) => (
        <Link
          key={x.href}
          href={x.href}
          onClick={aoNavegar}
          title={aberto ? undefined : x.label}
          aria-current={i === ativo ? "page" : undefined}
          className={`relative mx-2 flex h-11 items-center gap-3 rounded-2xl px-4 text-sm font-medium transition-colors ${i === ativo ? "text-navy" : "text-muted hover:text-navy"}`}
        >
          <Icone nome={x.icone} className="h-5 w-5 shrink-0" />
          <span className={`whitespace-nowrap transition-opacity duration-200 ${aberto ? "opacity-100" : "opacity-0"}`}>{x.label}</span>
        </Link>
      ))}
    </nav>
  );
}

function Marca({ aberto }: { aberto: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy font-serif text-lg font-semibold text-gold-light">I</span>
      {aberto && (
        <span className="flex flex-col leading-tight">
          <span className="font-semibold text-navy">Painel admin</span>
          <span className="text-[0.65rem] font-medium tracking-[0.2em] text-muted uppercase">ISDCGO</span>
        </span>
      )}
    </div>
  );
}

function RodapeMenu({ aberto, aoSair, erro }: { aberto: boolean; aoSair: () => void; erro: string | null }) {
  const classe = "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-muted transition-colors";
  return (
    <div className="space-y-1 border-t border-navy/10 p-3">
      <Link href="/" target="_blank" title={aberto ? undefined : "Ver o site"} className={`${classe} hover:bg-navy/5 hover:text-navy`}>
        <Icone nome="site" className="h-5 w-5 shrink-0" />
        {aberto && "Ver o site"}
      </Link>
      <button type="button" onClick={aoSair} title={aberto ? undefined : "Sair"} className={`${classe} hover:bg-crimson/10 hover:text-crimson`}>
        <Icone nome="sair" className="h-5 w-5 shrink-0" />
        {aberto && "Sair"}
      </button>
      {erro && <p className="px-4 text-xs text-crimson">{erro}</p>}
    </div>
  );
}

function Moldura({ email, aoSair, children }: { email: string; aoSair: () => void; children: ReactNode }) {
  const [aberto, setAberto] = useState(true);
  const [gaveta, setGaveta] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const pathname = usePathname();

  // Lembra se o menu ficou recolhido (só conveniência: sem localStorage, abre).
  useEffect(() => {
    try {
      if (localStorage.getItem(CHAVE_MENU) === "0") setAberto(false);
    } catch {}
  }, []);
  useEffect(() => setGaveta(false), [pathname]);

  function alternar() {
    setAberto(!aberto);
    try {
      localStorage.setItem(CHAVE_MENU, aberto ? "0" : "1");
    } catch {}
  }

  async function sair() {
    try {
      await api("/auth/logout", { method: "POST" });
      aoSair();
    } catch {
      setErro("Não foi possível encerrar a sessão. Tente novamente.");
    }
  }

  return (
    <div className="min-h-screen">
      <motion.aside
        initial={false}
        animate={{ width: aberto ? ABERTO : FECHADO }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="fixed top-0 left-0 z-40 hidden h-screen flex-col overflow-hidden border-r border-navy/10 bg-white lg:flex"
      >
        <div className="flex h-20 items-center justify-between border-b border-navy/10 px-4">
          <Marca aberto={aberto} />
          <button type="button" onClick={alternar} aria-label={aberto ? "Recolher menu" : "Expandir menu"} className="rounded-xl border border-navy/10 p-2 text-muted transition-colors hover:bg-navy/5">
            <Icone nome={aberto ? "recolher" : "expandir"} className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <Menu aberto={aberto} />
        </div>
        <RodapeMenu aberto={aberto} aoSair={sair} erro={erro} />
      </motion.aside>

      <AnimatePresence>
        {gaveta && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setGaveta(false)} className="fixed inset-0 z-40 bg-navy-deep/50 lg:hidden" />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="fixed top-0 left-0 z-50 flex h-screen w-72 flex-col bg-white shadow-2xl lg:hidden"
            >
              <div className="flex h-20 items-center justify-between border-b border-navy/10 px-4">
                <Marca aberto />
                <button type="button" onClick={() => setGaveta(false)} aria-label="Fechar menu" className="rounded-xl p-2 text-muted hover:bg-navy/5">
                  <Icone nome="fechar" className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <Menu aberto aoNavegar={() => setGaveta(false)} />
              </div>
              <RodapeMenu aberto aoSair={sair} erro={erro} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className={`transition-[padding] duration-300 ease-in-out ${aberto ? "lg:pl-[280px]" : "lg:pl-20"}`}>
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-navy/10 bg-parchment/85 px-4 backdrop-blur lg:h-20 lg:px-8">
          <button type="button" onClick={() => setGaveta(true)} aria-label="Abrir menu" className="rounded-xl p-2 text-navy hover:bg-navy/5 lg:hidden">
            <Icone nome="menu" />
          </button>
          <p className="hidden text-sm text-muted lg:block">Instituto Superior de Direito Canônico Goianiense</p>
          <span className="rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-medium text-navy">{email}</span>
        </header>
        <section className="px-4 py-8 lg:px-8 lg:py-10">
          <div>{children}</div>
        </section>
      </div>
    </div>
  );
}

/** Garante sessão válida: sem ela mostra o login (em qualquer rota do painel); com ela mostra a barra e a página. */
export default function PainelShell({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>({ fase: "verificando" });
  const [tentativa, setTentativa] = useState(0);

  // Ao abrir, pergunta à API se já existe sessão válida (o cookie é httpOnly, o navegador não o enxerga).
  useEffect(() => {
    let ativo = true;
    api<{ email: string }>("/auth/eu")
      .then(({ email }) => ativo && setEstado({ fase: "painel", email }))
      .catch((erro: unknown) => ativo && setEstado(erro instanceof ErroApi && erro.status === 401 ? { fase: "senha" } : { fase: "indisponivel" }));
    return () => {
      ativo = false;
    };
  }, [tentativa]);

  if (estado.fase === "painel") {
    return (
      <Moldura email={estado.email} aoSair={() => setEstado({ fase: "senha" })}>
        {children}
      </Moldura>
    );
  }

  if (estado.fase === "senha") return <TelaLogin aoAbrirSessao={(email) => setEstado({ fase: "painel", email })} />;

  return (
    <section className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 py-16">
      {estado.fase === "verificando" && <p className="text-center text-muted">Verificando…</p>}
      {estado.fase === "indisponivel" && (
        <Cartao titulo="Servidor indisponível">
          <p className="mt-2 text-sm text-muted">Não foi possível falar com o servidor.</p>
          <button
            type="button"
            className={`${BOTAO} mt-6 w-full py-3`}
            onClick={() => {
              setEstado({ fase: "verificando" });
              setTentativa((n) => n + 1);
            }}
          >
            Tentar de novo
          </button>
        </Cartao>
      )}
    </section>
  );
}
