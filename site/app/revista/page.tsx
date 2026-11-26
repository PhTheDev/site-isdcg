import type { Metadata } from "next";
import { Facts, Faq, PageHeader, Section } from "@/components/ui";
import { journal } from "@/lib/content";

export const metadata: Metadata = { title: "Revista" };

export default function RevistaPage() {
  return (
    <>
      <PageHeader eyebrow="Revista" title="Revista do Instituto" intro={journal.intro} />

      <Section>
        <Facts items={journal.facts} />
      </Section>

      <section className="bg-white">
        <Section eyebrow="Edição atual" title={journal.current.label}>
          <p className="font-serif text-2xl text-navy italic">{journal.current.theme}</p>
          <h3 className="eyebrow mt-10">Neste número</h3>
          <ul className="mt-4 divide-y divide-navy/10 border-y border-navy/10">
            {journal.articles.map((a, i) => (
              <li key={i} className="py-4 text-ink">
                {a}
              </li>
            ))}
          </ul>
        </Section>
      </section>

      <Section title="Submissão de artigos">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <Faq items={journal.submission} />
          <div>
            <h3 className="eyebrow">Corpo editorial</h3>
            <dl className="mt-4 space-y-4">
              {journal.editorial.map((e) => (
                <div key={e.label}>
                  <dt className="font-semibold text-navy">{e.label}</dt>
                  <dd className="text-muted">{e.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>
    </>
  );
}
