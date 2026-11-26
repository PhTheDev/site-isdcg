import type { Metadata } from "next";
import Link from "next/link";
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
        {/* shortcut: placeholder until the dissertation collection (Tainacan or other) is connected */}
        <div className="rounded-lg border-2 border-dashed border-navy/20 bg-white p-12 text-center text-muted">
          [Busca no repositório: integrar com o acervo de dissertações.]
        </div>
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
