import Abertura from "@/components/Abertura";
import Carrossel from "@/components/Carrossel";
import Destaques from "@/components/Destaques";
import { Reveal } from "@/components/motion";
import NoticiasHome from "@/components/NoticiasHome";
import { Button, Section, Verse } from "@/components/ui";
import { site, verse } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Abertura pagina="/" />
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(195,154,62,0.2),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[1.05fr_1fr] md:py-24">
          <div>
            <Reveal y={12}>
              <p className="eyebrow">{site.latinName}</p>
            </Reveal>
            <Reveal delay={0.1} y={32}>
              <h1 className="mt-5 font-serif text-5xl leading-[1.05] font-semibold md:text-6xl">{site.name}</h1>
            </Reveal>
            <Reveal delay={0.25} y={0} className="mt-8 h-px w-24 bg-gold" />
            <Reveal delay={0.35}>
              <p className="mt-8 max-w-xl text-xl text-white/80">{site.tagline}</p>
            </Reveal>
            <Reveal delay={0.5} className="mt-10 flex flex-wrap gap-4">
              <Button href="/formacao">Conheça a formação</Button>
              <Button href="/sobre" variant="light">
                Sobre o Instituto
              </Button>
            </Reveal>
          </div>
          <Reveal delay={0.3} y={24} className="relative">
            <div className="absolute -inset-3 translate-x-3 translate-y-3 rounded-2xl border border-gold/50" aria-hidden="true" />
            <Carrossel />
          </Reveal>
        </div>
      </section>

      <Section eyebrow="O Instituto" title="Ensino, docência e pesquisa">
        <Destaques />
      </Section>

      <section className="bg-navy py-20">
        <div className="px-5">
          <Verse latin={verse.latin} pt={verse.pt} refText={verse.ref} />
        </div>
      </section>

      <Section eyebrow="Notícias" title="Acontece no Instituto">
        <NoticiasHome />
      </Section>

      <section className="border-t border-navy/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-navy">Quer estudar no Instituto?</h2>
            <p className="mt-2 text-muted">A secretaria informa sobre ingresso, documentos e calendário.</p>
          </div>
          <Button href="/contato">Falar com a secretaria</Button>
        </div>
      </section>
    </>
  );
}
