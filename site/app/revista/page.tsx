import type { Metadata } from "next";
import { Facts, PageHeader, Section } from "@/components/ui";
import { journal } from "@/lib/content";

export const metadata: Metadata = { title: "Revista" };

export default function RevistaPage() {
  return (
    <>
      <PageHeader eyebrow="Revista" title="Revista do Instituto" intro={journal.intro} />

      <Section>
        <Facts items={journal.facts} />
        {journal.url && (
          <a
            href={journal.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-full bg-navy px-6 py-3 font-semibold text-white transition-colors hover:bg-crimson"
          >
            Acessar o site da revista →
          </a>
        )}
      </Section>
    </>
  );
}
