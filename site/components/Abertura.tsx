"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

const CHAVE = "abertura-vistas";
const ENCHER_S = 1.3;
const PAUSA_MS = 200;
const ABRIR_S = 0.9;
const SUAVE = [0.65, 0, 0.35, 1] as const;

type Fase = "carregando" | "abrindo" | "fim";

const semAssinatura = () => () => {};

function lerVistas(): string[] {
  const bruto = localStorage.getItem(CHAVE); // lança se o armazenamento estiver bloqueado (modo privado): nesse caso não toca
  try {
    const lista: unknown = JSON.parse(bruto ?? "[]");
    return Array.isArray(lista) ? lista.filter((p): p is string => typeof p === "string") : [];
  } catch {
    return [];
  }
}
/** Ainda não entrou nesta página? Abrir com ?abertura no endereço força a animação, para rever. */
function deveTocar(pagina: string): boolean {
  try {
    return new URLSearchParams(location.search).has("abertura") || !lerVistas().includes(pagina);
  } catch {
    return false;
  }
}
function marcarVista(pagina: string): void {
  try {
    const vistas = lerVistas();
    if (!vistas.includes(pagina)) localStorage.setItem(CHAVE, JSON.stringify([...vistas, pagina]));
  } catch {
    // armazenamento bloqueado: nada a lembrar
  }
}

/** O brasão cinza e, por cima, o colorido que "enche" de baixo para cima. */
function Marca({ aoEncher }: { aoEncher?: () => void }) {
  return (
    <div className="relative w-64 sm:w-80 lg:w-[26rem]">
      <Image src="/img/brasao-horizontal.png" alt="" width={797} height={340} priority className="h-auto w-full opacity-30 grayscale" />
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: "inset(0% 0 0 0)" }}
        transition={{ duration: ENCHER_S, ease: "easeInOut" }}
        onAnimationComplete={aoEncher}
      >
        <Image src="/img/brasao-horizontal.png" alt="" width={797} height={340} priority className="h-auto w-full" />
      </motion.div>
    </div>
  );
}

/**
 * Metade da tela. Cada porta carrega a sua metade do brasão (o conteúdo ocupa a altura toda da tela e a porta recorta),
 * então ao abrir o brasão se parte ao meio e acompanha as portas, sem sumir antes.
 */
function Porta({ topo, abrindo, aoTerminar, children }: { topo: boolean; abrindo: boolean; aoTerminar?: () => void; children: ReactNode }) {
  return (
    <motion.div
      className={`absolute inset-x-0 h-1/2 overflow-hidden bg-parchment ${topo ? "top-0" : "bottom-0"}`}
      animate={{ y: abrindo ? (topo ? "-100%" : "100%") : 0 }}
      transition={{ duration: ABRIR_S, ease: SUAVE }}
      onAnimationComplete={aoTerminar}
    >
      <div className={`absolute inset-x-0 flex h-[200%] items-center justify-center ${topo ? "top-0" : "bottom-0"}`}>{children}</div>
    </motion.div>
  );
}

/**
 * Brasão cinza que se colore de baixo para cima; depois a tela abre ao meio, levando o brasão junto.
 * Toca só na primeira vez que a pessoa entra em cada página (`pagina` = caminho da rota, ex.: "/revista"). Clique ou tecla pula.
 *
 * O HTML do servidor sempre traz a abertura, escondida por CSS; o script do <head> (layout.tsx) a revela antes da primeira
 * pintura quando a página ainda não foi vista. Assim quem já viu não enxerga piscada nenhuma.
 */
export default function Abertura({ pagina }: { pagina: string }) {
  const reduzir = useReducedMotion();
  const hidratado = useSyncExternalStore(semAssinatura, () => true, () => false);
  const deve = useSyncExternalStore(semAssinatura, () => deveTocar(pagina), () => false);
  const [fase, setFase] = useState<Fase>("carregando");
  const ativa = hidratado && deve && !reduzir && fase !== "fim";

  useEffect(() => {
    if (fase !== "fim") return;
    marcarVista(pagina);
    document.documentElement.removeAttribute("data-abertura");
  }, [fase, pagina]);

  // Enquanto a abertura cobre a tela: a página por baixo não rola e qualquer tecla a pula.
  useEffect(() => {
    if (!ativa) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const pular = () => setFase((f) => (f === "carregando" ? "abrindo" : f));
    window.addEventListener("keydown", pular);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener("keydown", pular);
    };
  }, [ativa]);

  if (hidratado && !ativa) return null;

  const abrir = () => setFase((f) => (f === "carregando" ? "abrindo" : f));
  const abrindo = fase === "abrindo";

  return (
    <div
      data-abertura-pagina={pagina}
      role="status"
      aria-label="Carregando"
      onClick={abrir}
      style={ativa ? { visibility: "visible" } : undefined}
      className="fixed inset-0 z-[100] cursor-pointer"
    >
      <Porta topo abrindo={abrindo}>
        <Marca aoEncher={() => setTimeout(abrir, PAUSA_MS)} />
      </Porta>
      <Porta topo={false} abrindo={abrindo} aoTerminar={() => setFase((f) => (f === "abrindo" ? "fim" : f))}>
        <Marca />
      </Porta>
    </div>
  );
}
