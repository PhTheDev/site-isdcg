import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import DissertacoesBusca from "@/components/DissertacoesBusca";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Dissertações" };

export default function DissertacoesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pesquisa"
        title="Repositório de Dissertações"
        intro="Consulta pública das dissertações defendidas no Instituto, com busca por autor, orientador, ano, linha de pesquisa ou palavra-chave."
      />

      <Section>
        <Suspense>
          <DissertacoesBusca />
        </Suspense>
      </Section>

      <section className="bg-white">
        <Section>
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy">Como citar</h2>
              <p className="mt-3 text-muted">
                Indique autor, título, ano de defesa, nome do Instituto e endereço da página do trabalho, conforme a norma adotada.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy">Direitos de uso</h2>
              <p className="mt-3 text-muted">
                Cada trabalho informa a sua licença. Salvo indicação em contrário, os textos podem ser lidos e citados, mas não reproduzidos
                integralmente sem autorização do autor.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy">Depósito de trabalhos</h2>
              <p className="mt-3 text-muted">
                [Orientações para depósito.] Dúvidas? Fale com a{" "}
                <Link href="/contato" className="font-semibold text-crimson hover:underline">
                  secretaria
                </Link>
                .
              </p>
            </div>
          </div>
        </Section>
      </section>
    </>
  );
}
