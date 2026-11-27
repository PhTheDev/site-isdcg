import type { Metadata } from "next";
import { Suspense } from "react";
import BuscaResultados from "@/components/BuscaResultados";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Busca", robots: { index: false } };

export default function BuscaPage() {
  return (
    <>
      <PageHeader eyebrow="Busca" title="Buscar no site" />
      <Suspense>
        <BuscaResultados />
      </Suspense>
    </>
  );
}
