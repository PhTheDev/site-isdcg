"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { ErroApi, api } from "@/lib/painelApi";
import { BOTAO, CAMPO, Cartao, Erro, LINK, useEnvio } from "./ui";

type Estado = { fase: "verificando" } | { fase: "indisponivel" } | { fase: "senha" } | { fase: "painel"; email: string };

const BASE = "/painel-admin-login";
const SECOES = [
  { href: BASE, label: "Início" },
  { href: `${BASE}/noticias`, label: "Notícias" },
  { href: `${BASE}/docentes`, label: "Corpo docente" },
  { href: `${BASE}/dissertacoes`, label: "Dissertações" },
  { href: `${BASE}/revista`, label: "Revista" },
  { href: `${BASE}/eventos`, label: "Eventos" },
];

function FormSenha({ aoAbrirSessao }: { aoAbrirSessao: (email: string) => void }) {
  const { erro, enviando, aoEnviar } = useEnvio("Credenciais inválidas ou acesso temporariamente bloqueado.", async (dados) => {
    await api("/auth/login", { method: "POST", body: { email: dados.get("email"), senha: dados.get("senha") } });
    const { email } = await api<{ email: string }>("/auth/eu");
    aoAbrirSessao(email);
  });

  return (
    <Cartao titulo="Acesso restrito">
      <form onSubmit={aoEnviar} className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-navy">
          E-mail
          <input name="email" type="email" required autoComplete="username" maxLength={255} className={CAMPO} />
        </label>
        <label className="block text-sm font-medium text-navy">
          Senha
          <input name="senha" type="password" required autoComplete="current-password" maxLength={200} className={CAMPO} />
        </label>
        <Erro texto={erro} />
        <button type="submit" disabled={enviando} className={`${BOTAO} w-full py-3`}>
          {enviando ? "Verificando…" : "Entrar"}
        </button>
      </form>
    </Cartao>
  );
}

function Barra({ email, aoSair }: { email: string; aoSair: () => void }) {
  const pathname = usePathname();
  const [erro, setErro] = useState<string | null>(null);

  async function sair() {
    try {
      await api("/auth/logout", { method: "POST" });
      aoSair();
    } catch {
      setErro("Não foi possível encerrar a sessão. Tente novamente.");
    }
  }

  return (
    <div className="border-b border-navy/10 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
        <nav aria-label="Painel" className="flex gap-1">
          {SECOES.map((s) => {
            const ativa = pathname === s.href;
            return (
              <Link
                key={s.href}
                href={s.href}
                aria-current={ativa ? "page" : undefined}
                className={`rounded px-3 py-2 text-sm font-medium ${ativa ? "bg-navy text-white" : "text-navy hover:bg-navy/5"}`}
              >
                {s.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-4 text-sm text-muted">
          <span>{email}</span>
          <button type="button" onClick={sair} className={LINK}>
            Sair
          </button>
        </div>
      </div>
      {erro && (
        <div className="mx-auto max-w-5xl px-5 pb-3">
          <Erro texto={erro} />
        </div>
      )}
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
      <>
        <Barra email={estado.email} aoSair={() => setEstado({ fase: "senha" })} />
        <section className="mx-auto max-w-5xl px-5 py-10">{children}</section>
      </>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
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
      {estado.fase === "senha" && <FormSenha aoAbrirSessao={(email) => setEstado({ fase: "painel", email })} />}
    </section>
  );
}
