import type { Metadata } from "next";
import type { ReactNode } from "react";
import PainelShell from "@/components/painel/PainelShell";

// O endereço é público: a proteção do painel é o login. Fica fora dos buscadores por esta marca e não é ligado em nenhum menu.
export const metadata: Metadata = { title: "Painel", robots: { index: false, follow: false } };

export default function PainelLayout({ children }: { children: ReactNode }) {
  return <PainelShell>{children}</PainelShell>;
}
