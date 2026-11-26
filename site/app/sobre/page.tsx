import type { Metadata } from "next";
import Image from "next/image";
import { Button, PageHeader, Section } from "@/components/ui";
import { crest, site, values } from "@/lib/content";

export const metadata: Metadata = { title: "Sobre" };

export default function SobrePage() {
  return (
    <>
      <PageHeader eyebrow="Sobre" title="O Instituto" intro="Instituto da Arquidiocese de Goiânia, agregado à Pontifícia Universidade Gregoriana, em Roma." />

      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-navy">Nossa história</h2>
            <p className="mt-4 text-muted">[Resumo da história do Instituto.]</p>
            <div className="mt-6">
              <Button href="/historico" variant="outline">
                Ver o histórico
              </Button>
            </div>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold text-navy">Missão</h2>
            <p className="mt-4 text-muted">
              Ampliar o conhecimento da ciência canônica no país, qualificando canonistas para a pesquisa, o ensino, a aplicação da legislação eclesiástica e o
              serviço à Igreja.
            </p>
          </div>
        </div>
      </Section>

      <section className="bg-white">
        <Section eyebrow="Valores" title={site.motto}>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-lg border border-navy/10 p-8 text-center">
                <p className="font-serif text-4xl font-semibold text-navy italic" lang="la">
                  {v.title}
                </p>
                <p className="eyebrow mt-2">{v.subtitle}</p>
                <p className="mt-4 text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </Section>
      </section>

      <Section eyebrow="Identidade" title="O brasão">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1.2fr]">
          <Image src="/img/brasao-horizontal.png" alt="Brasão do Instituto" width={797} height={340} className="w-full" />
          <ul className="space-y-5">
            {crest.map((c) => (
              <li key={c.label} className="flex gap-4">
                <span className={`mt-1.5 h-4 w-4 shrink-0 rounded-sm ${c.color}`} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-navy">{c.label}</p>
                  <p className="text-muted">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section eyebrow="Biblioteca" title="Acervo de Direito Canônico">
        <p className="max-w-3xl text-muted">
          A biblioteca é parte do Instituto e atende os alunos e a comunidade. Reúne pouco mais de 3.000 obras, entre livros e revistas, quase todas de Direito
          Canônico, incluindo algumas obras raras. O acervo começou com livros adquiridos pela Arquidiocese e doados por bispos do Regional Centro-Oeste.
        </p>
      </Section>

      <section className="bg-white">
        <Section eyebrow="Direção" title="Quem conduz o Instituto">
          <p className="max-w-2xl text-muted">[Breve apresentação da direção.]</p>
          <div className="mt-6">
            <Button href="/corpo-docente" variant="outline">
              Conhecer a direção e os professores
            </Button>
          </div>
        </Section>
      </section>
    </>
  );
}
