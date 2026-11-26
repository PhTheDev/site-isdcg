import type { Metadata } from "next";
import PessoasLista from "@/components/PessoasLista";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Corpo Docente" };

export default function CorpoDocentePage() {
  return (
    <>
      <PageHeader eyebrow="Corpo Docente" title="Direção e professores" intro="[Frase de apresentação do corpo docente.]" />

      <Section title="Direção">
        <PessoasLista tipo="DIRECAO" />
      </Section>

      <section className="bg-white">
        <Section title="Professores">
          <PessoasLista tipo="PROFESSOR" fantasmas={6} />
        </Section>
      </section>
    </>
  );
}
