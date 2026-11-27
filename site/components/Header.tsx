"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CampoBusca from "@/components/CampoBusca";
import { navPrincipal, site, type GrupoNav } from "@/lib/content";

// Histerese: encolhe depois de SHRINK_AT e só volta a expandir abaixo de EXPAND_AT. A folga entre os dois é maior que a mudança de
// altura do cabeçalho; com um limite só, o deslocamento do conteúdo recolocava a rolagem antes dele e o cabeçalho ficava piscando.
const SHRINK_AT = 64;
const EXPAND_AT = 16;
const FECHAR_APOS_MS = 150;
const EASE = [0.22, 1, 0.36, 1] as const;

const LINK_TOPO = "relative block rounded-md px-3 py-2 text-[15px] font-medium transition-colors";
const CTA = "rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson/90 hover:shadow-md";
const SPRING = { type: "spring", stiffness: 400, damping: 32 } as const;
const digitos = (texto: string) => texto.replace(/\D/g, "");

function Seta({ aberta }: { aberta: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`ml-1 inline transition-transform duration-200 ${aberta ? "rotate-180" : ""}`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { contact } = site;
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [aberto, setAberto] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  useMotionValueEvent(scrollY, "change", (y) => setScrolled((atual) => (y > SHRINK_AT ? true : y < EXPAND_AT ? false : atual)));

  const abrir = (chave: string) => {
    clearTimeout(timer.current);
    setAberto(chave);
  };
  const agendarFechar = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAberto(null), FECHAR_APOS_MS);
  };
  const fecharTudo = () => {
    clearTimeout(timer.current);
    setAberto(null);
    setMobile(false);
  };

  // Com um submenu aberto: Esc ou um toque/clique fora dele o fecha.
  useEffect(() => {
    if (aberto === null) return;
    const teclado = (e: KeyboardEvent) => e.key === "Escape" && setAberto(null);
    const fora = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setAberto(null);
    };
    window.addEventListener("keydown", teclado);
    window.addEventListener("pointerdown", fora);
    return () => {
      window.removeEventListener("keydown", teclado);
      window.removeEventListener("pointerdown", fora);
    };
  }, [aberto]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const ativoEm = (g: GrupoNav) => ("itens" in g ? g.itens.some((i) => i.href === pathname) : g.href === pathname);
  const pilula = (chave: string) =>
    hovered === chave && <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-md bg-navy/5" transition={SPRING} />;
  const sublinhado = <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-gold" transition={SPRING} />;

  return (
    <>
      {/* Faixa de informações práticas. Fica FORA do cabeçalho fixo: rola junto com a página, sem mudar a altura dele (isso causava o pisca). */}
      <div className="hidden bg-navy-deep text-xs text-white/80 lg:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-5">
          <p>{contact.hours}</p>
          <p className="flex items-center gap-5">
            <a href={`tel:+55${digitos(contact.phone)}`} className="transition-colors hover:text-gold-light">
              {contact.phone}
            </a>
            <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold-light">
              WhatsApp
            </a>
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold-light">
              Instagram
            </a>
          </p>
        </div>
      </div>

    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={`sticky top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled ? "border-navy/10 bg-white/80 shadow-lg shadow-navy/5 backdrop-blur-xl" : "border-transparent bg-white/95 backdrop-blur"
      }`}
    >
      <div className="h-1 bg-gradient-to-r from-navy via-crimson to-forest" />

      <div className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-[padding] duration-300 ${scrolled ? "py-1.5" : "py-3"}`}>
        <Link href="/" aria-label={`${site.name}: início`} onClick={fecharTudo}>
          <Image
            src="/img/brasao-horizontal.png"
            alt={site.latinName}
            width={797}
            height={340}
            priority
            className={`w-auto transition-[height] duration-300 ${scrolled ? "h-10 md:h-12" : "h-14 md:h-16"}`}
          />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block" ref={navRef} onMouseLeave={() => setHovered(null)}>
          <ul className="flex items-center gap-1">
            {navPrincipal.map((g, n) => {
              const ativo = ativoEm(g);
              const cor = ativo ? "text-crimson" : "text-navy hover:text-crimson";

              if (!("itens" in g)) {
                return (
                  <li
                    key={g.href}
                    className="relative"
                    onMouseEnter={() => {
                      setHovered(g.label);
                      setAberto(null);
                    }}
                  >
                    {pilula(g.label)}
                    <Link href={g.href} aria-current={ativo ? "page" : undefined} onClick={fecharTudo} className={`${LINK_TOPO} ${cor}`}>
                      {g.label}
                      {ativo && sublinhado}
                    </Link>
                  </li>
                );
              }

              const idSubmenu = `submenu-${n}`;
              const estaAberto = aberto === g.label;
              return (
                <li
                  key={g.label}
                  className="relative"
                  onMouseEnter={() => {
                    setHovered(g.label);
                    abrir(g.label);
                  }}
                  onMouseLeave={agendarFechar}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setAberto(null);
                  }}
                >
                  {pilula(g.label)}
                  <button
                    type="button"
                    aria-expanded={estaAberto}
                    aria-controls={idSubmenu}
                    onClick={() => setAberto(estaAberto ? null : g.label)}
                    className={`${LINK_TOPO} ${cor}`}
                  >
                    {g.label}
                    <Seta aberta={estaAberto} />
                    {ativo && sublinhado}
                  </button>
                  <AnimatePresence>
                    {estaAberto && (
                      <motion.div
                        id={idSubmenu}
                        className="absolute top-full left-0 z-50 pt-2"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                      >
                        <ul className="min-w-56 rounded-xl border border-navy/10 bg-white p-2 shadow-xl shadow-navy/10">
                          {g.itens.map((item) => {
                            const itemAtivo = item.href === pathname;
                            return (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  aria-current={itemAtivo ? "page" : undefined}
                                  onClick={fecharTudo}
                                  className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                                    itemAtivo ? "bg-navy/5 text-crimson" : "text-navy hover:bg-navy/5 hover:text-crimson"
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
            <li className="ml-2" onMouseEnter={() => setAberto(null)}>
              <CampoBusca className="w-36 xl:w-48" />
            </li>
            <li className="ml-1" onMouseEnter={() => setAberto(null)}>
              <Link href="/contato" aria-current={pathname === "/contato" ? "page" : undefined} onClick={fecharTudo} className={CTA}>
                Contato
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="rounded p-2 text-navy lg:hidden"
          aria-expanded={mobile}
          aria-controls="menu-mobile"
          aria-label={mobile ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMobile(!mobile)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <motion.path animate={{ d: mobile ? "M6 6L18 18" : "M3 6h18" }} />
            <motion.path animate={{ opacity: mobile ? 0 : 1 }} d="M3 12h18" />
            <motion.path animate={{ d: mobile ? "M6 18L18 6" : "M3 18h18" }} />
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div
            id="menu-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden border-t border-navy/10 bg-white lg:hidden"
          >
            <nav aria-label="Principal (celular)" className="mx-auto max-h-[calc(100dvh-5rem)] max-w-7xl overflow-y-auto px-5 py-4">
              <CampoBusca className="mb-2" aoEnviar={fecharTudo} />
              {navPrincipal.map((g, i) => (
                <motion.div key={g.label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i, duration: 0.3 }} className="py-1">
                  {"itens" in g ? (
                    <>
                      <p className="eyebrow pt-3">{g.label}</p>
                      <ul>
                        {g.itens.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={fecharTudo}
                              aria-current={pathname === item.href ? "page" : undefined}
                              className={`block py-2.5 text-lg font-medium ${pathname === item.href ? "text-crimson" : "text-navy"}`}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link
                      href={g.href}
                      onClick={fecharTudo}
                      aria-current={pathname === g.href ? "page" : undefined}
                      className={`block pt-3 pb-1 text-lg font-medium ${pathname === g.href ? "text-crimson" : "text-navy"}`}
                    >
                      {g.label}
                    </Link>
                  )}
                </motion.div>
              ))}
              <div className="mt-4 grid gap-3 border-t border-navy/10 pt-4 sm:grid-cols-2">
                <Link href="/contato" onClick={fecharTudo} className={`${CTA} py-3 text-center`}>
                  Contato
                </Link>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-navy/30 px-5 py-3 text-center text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold" style={{ scaleX: progress }} aria-hidden="true" />
    </motion.header>
    </>
  );
}
