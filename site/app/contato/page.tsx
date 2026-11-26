import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Contato" };

const LINK = "font-semibold text-crimson hover:underline";

export default function ContatoPage() {
  const c = site.contact;
  const blocks = [
    { title: "Endereço", lines: [c.address, c.city] },
    { title: "Secretaria", lines: [`Telefone: ${c.phone}`, `WhatsApp: ${c.whatsapp}`, c.email, c.academicEmail] },
    { title: "Financeiro", lines: [`Telefone: ${c.financePhone}`, c.financeEmail] },
    { title: "Atendimento", lines: [c.hours] },
  ];

  return (
    <>
      <PageHeader eyebrow="Contato" title="Fale com o Instituto" intro="A secretaria atende de segunda a sexta, das 8h às 12h, por telefone, WhatsApp e e-mail." />

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {blocks.map((b) => (
            <div key={b.title} className="rounded-lg border border-navy/10 bg-white p-6">
              <h2 className="eyebrow">{b.title}</h2>
              <address className="mt-4 space-y-1 break-words text-sm text-ink not-italic">
                {b.lines.map((l) => (
                  // E-mail longo quebra antes do @, e não no meio do nome.
                  <p key={l}>{l.includes("@") ? <>{l.split("@")[0]}<wbr />@{l.split("@")[1]}</> : l}</p>
                ))}
              </address>
            </div>
          ))}
        </div>

        {/* Mapa do OpenStreetMap: sem cookies e sem rastreamento de anúncios. Só carrega de openstreetmap.org (o IP do visitante fica visível para eles, como em qualquer imagem externa). */}
        <div className="mt-10 grid overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm md:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col justify-between gap-8 bg-navy p-8 text-white">
            <div>
              <h2 className="font-serif text-2xl font-semibold">Como chegar</h2>
              <p className="mt-3 text-white/80">
                {c.address}, {c.city}.
              </p>
              <p className="mt-2 text-white/80">Fica na Cidade da Comunhão, no Centro Pastoral Dom Fernando.</p>
            </div>
            <a
              href={c.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded border border-gold-light px-5 py-3 text-sm font-semibold text-gold-light transition-colors hover:bg-gold-light hover:text-navy-deep"
            >
              Traçar rota <span aria-hidden="true">→</span>
            </a>
          </div>
          <iframe
            title="Mapa com a localização do Instituto, na Cidade da Comunhão, em Goiânia"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${c.mapLon - 0.008}%2C${c.mapLat - 0.0055}%2C${c.mapLon + 0.008}%2C${c.mapLat + 0.0055}&layer=mapnik&marker=${c.mapLat}%2C${c.mapLon}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-80 w-full border-0 md:h-full md:min-h-80"
          />
        </div>

        <p className="mt-8 text-muted">
          Prefere o WhatsApp?{" "}
          <a href={c.whatsappUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
            Fale com a secretaria acadêmica
          </a>
          . Acompanhe o Instituto no{" "}
          <a href={c.instagram} target="_blank" rel="noopener noreferrer" className={LINK}>
            Instagram
          </a>
          .
        </p>
      </Section>
    </>
  );
}
