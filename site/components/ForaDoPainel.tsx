"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// O painel tem a própria moldura (menu lateral): cabeçalho, rodapé e botão de topo do site público não aparecem nele.
export default function ForaDoPainel({ children }: { children: ReactNode }) {
  return usePathname().startsWith("/painel-admin-login") ? null : children;
}
