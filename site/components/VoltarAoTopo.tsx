"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useState } from "react";

const APARECE_APOS_PX = 480;

/** Botão fixo no canto inferior direito que aparece depois de rolar a página e leva de volta ao topo. */
export default function VoltarAoTopo() {
  const reduzir = useReducedMotion();
  const { scrollY } = useScroll();
  const [visivel, setVisivel] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisivel(y > APARECE_APOS_PX));

  return (
    <AnimatePresence>
      {visivel && (
        <motion.button
          type="button"
          aria-label="Voltar ao topo"
          onClick={() => window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" })}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: reduzir ? 0 : 0.25 }}
          whileHover={reduzir ? undefined : { y: -3 }}
          className="fixed right-4 bottom-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-navy text-gold-light shadow-lg shadow-navy/30 transition-colors hover:bg-crimson hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-6 sm:bottom-6"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 15l6-6 6 6" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
