import type { Metadata } from "next";
import { Button, Facts, Faq, PageHeader, Section } from "@/components/ui";
import { course } from "@/lib/content";

export const metadata: Metadata = { title: "Formação" };

export default function FormacaoPage() {
  return (
    <>
      <PageHeader eyebrow="Formação" title={course.name} intro={course.intro} />

      <Section>
        <Facts items={course.facts} />
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {course.sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-serif text-2xl font-semibold text-navy">{s.title}</h2>
              <p className="mt-3 text-muted">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <Button href="/contato">Falar com a secretaria</Button>
        </div>
      </Section>

      <section className="bg-white">
        <Section title="Perguntas frequentes">
          <Faq items={course.faq} />
        </Section>
      </section>
    </>
  );
}
