import type { Metadata } from "next";
import { Button, PageHeader, Section } from "@/components/ui";
import { directorsHistory, timeline } from "@/lib/content";

export const metadata: Metadata = { title: "Histórico" };

export default function HistoricoPage() {
  return (
    <>
      <PageHeader eyebrow="Sobre" title="Histórico" intro="[Frase de abertura sobre a trajetória do Instituto.]" />

      <Section title="Linha do tempo">
        <ol className="relative ml-3 border-l-2 border-gold/50">
          {timeline.map((t, i) => (
            <li key={i} className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute top-1.5 -left-[9px] h-4 w-4 rounded-full border-2 border-gold bg-parchment" aria-hidden="true" />
              <p className="eyebrow">{t.year}</p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-navy">{t.title}</h3>
              <p className="mt-1 text-muted">{t.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <section className="bg-white">
        <Section title="Diretores ao longo da história">
          <ul className="divide-y divide-navy/10 rounded-lg border border-navy/10">
            {directorsHistory.map((d, i) => (
              <li key={i} className="flex justify-between gap-4 p-5">
                <span className="font-semibold text-navy">{d.name}</span>
                <span className="text-muted">{d.period}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/sobre" variant="outline">
              Conheça o Instituto hoje
            </Button>
          </div>
        </Section>
      </section>
    </>
  );
}
