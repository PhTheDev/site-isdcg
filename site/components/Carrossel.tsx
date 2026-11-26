"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { site, verse } from "@/lib/content";

const INTERVALO_MS = 6_000;
const FADE_S = 0.9;
const KEN_BURNS_S = 8;

type Cena = { tipo: "foto"; src: string; alt: string } | { tipo: "versiculo" } | { tipo: "brasao" };

// shortcut: cenas fixas no código (só há uma foto do Instituto). Com mais fotos, é só acrescentar itens "foto" aqui;
// se a secretaria for trocá-las, o próximo passo é uma galeria no painel.
const CENAS: Cena[] = [
  { tipo: "foto", src: "/img/fachada-instituto.webp", alt: "Fachada do Tribunal Eclesiástico Interdiocesano e Instituto Superior de Direito Canônico de Goiânia" },
  { tipo: "versiculo" },
  { tipo: "brasao" },
];

// Começa com a fachada inteira (placa visível) e se aproxima devagar da entrada.
function Foto({ cena, primeira, reduzir }: { cena: Extract<Cena, { tipo: "foto" }>; primeira: boolean; reduzir: boolean | null }) {
  return (
    <motion.div
      className="absolute inset-0"
      style={{ transformOrigin: "70% 55%" }}
      initial={{ scale: 1 }}
      animate={{ scale: reduzir ? 1 : 1.14 }}
      transition={{ duration: KEN_BURNS_S, ease: "linear" }}
    >
      <Image src={cena.src} alt={cena.alt} fill priority={primeira} sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
    </motion.div>
  );
}

function Brasao() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-parchment px-6 text-center">
      <Image src="/img/brasao-horizontal.png" alt="Brasão do Instituto" width={797} height={340} className="h-auto w-48 sm:w-64" />
      <div className="mt-4 h-px w-12 bg-gold" aria-hidden="true" />
      <p className="mt-3 font-serif text-lg tracking-widest text-navy italic sm:text-xl">{site.motto}</p>
    </div>
  );
}

function Versiculo() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-navy to-navy-deep px-6 text-center text-white sm:px-10">
      <div className="h-px w-12 bg-gold" aria-hidden="true" />
      <blockquote className="mt-4 font-serif text-lg leading-snug italic sm:text-2xl" lang="la">
        “{verse.latin}”
      </blockquote>
      <p className="mt-3 text-xs text-white/75 sm:text-sm">
        {verse.pt} <cite className="not-italic text-gold-light">— {verse.ref}</cite>
      </p>
    </div>
  );
}

const BOTAO = "flex h-7 w-7 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-gold";

export default function Carrossel() {
  const reduzir = useReducedMotion();
  const [atual, setAtual] = useState(0);
  const [pausadoPeloUsuario, setPausadoPeloUsuario] = useState(false);
  const [paradoTemporario, setParadoTemporario] = useState(false);
  const rodando = !reduzir && !pausadoPeloUsuario && !paradoTemporario;

  const ir = (n: number) => setAtual((n + CENAS.length) % CENAS.length);

  // `atual` nas dependências reinicia a contagem quando alguém troca de cena manualmente.
  useEffect(() => {
    if (!rodando) return;
    const id = setInterval(() => setAtual((n) => (n + 1) % CENAS.length), INTERVALO_MS);
    return () => clearInterval(id);
  }, [rodando, atual]);

  const cena = CENAS[atual];

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label="Imagens do Instituto"
      className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl bg-navy-deep shadow-2xl shadow-black/40"
      onMouseEnter={() => setParadoTemporario(true)}
      onMouseLeave={() => setParadoTemporario(false)}
      onFocus={() => setParadoTemporario(true)}
      onBlur={() => setParadoTemporario(false)}
    >
      <AnimatePresence>
        <motion.div
          key={atual}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduzir ? 0 : FADE_S }}
          aria-live={rodando ? "off" : "polite"}
        >
          {cena.tipo === "foto" && <Foto cena={cena} primeira={atual === 0} reduzir={reduzir} />}
          {cena.tipo === "versiculo" && <Versiculo />}
          {cena.tipo === "brasao" && <Brasao />}
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full bg-navy-deep/70 px-2 py-1 backdrop-blur">
        <button type="button" onClick={() => ir(atual - 1)} className={BOTAO} aria-label="Imagem anterior">
          <span aria-hidden="true">‹</span>
        </button>
        {CENAS.map((_, n) => (
          <button key={n} type="button" onClick={() => ir(n)} className="flex h-7 w-4 items-center justify-center" aria-label={`Ir para a imagem ${n + 1}`} aria-current={n === atual}>
            <span className={`h-1.5 rounded-full transition-all ${n === atual ? "w-5 bg-gold" : "w-1.5 bg-white/60"}`} />
          </button>
        ))}
        <button type="button" onClick={() => ir(atual + 1)} className={BOTAO} aria-label="Próxima imagem">
          <span aria-hidden="true">›</span>
        </button>
        {!reduzir && (
          <button type="button" onClick={() => setPausadoPeloUsuario((p) => !p)} className={BOTAO} aria-label={pausadoPeloUsuario ? "Retomar a troca automática" : "Pausar a troca automática"}>
            <span aria-hidden="true" className="text-xs">
              {pausadoPeloUsuario ? "▶" : "❚❚"}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
