import Link from "next/link";
import type { ReactNode } from "react";
import type { Person } from "@/lib/content";
import { Reveal } from "@/components/motion";

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-navy-deep to-transparent md:block" />
      <Reveal y={16} className="relative mx-auto max-w-7xl px-5 py-16 md:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-white/80">{intro}</p>}
      </Reveal>
    </section>
  );
}

export function Section({ title, eyebrow, children, className = "" }: { title?: string; eyebrow?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`mx-auto max-w-7xl px-5 py-16 ${className}`}>
      <Reveal>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <h2 className="mt-2 mb-8 font-serif text-3xl font-semibold text-navy md:text-4xl">{title}</h2>}
      </Reveal>
      <Reveal delay={0.1}>{children}</Reveal>
    </section>
  );
}

export function Button({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "outline" | "light" }) {
  const styles = {
    primary: "bg-crimson text-white hover:bg-crimson/90",
    outline: "border border-navy text-navy hover:bg-navy hover:text-white",
    light: "border border-gold-light text-gold-light hover:bg-gold-light hover:text-navy-deep",
  }[variant];
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 rounded px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 ${styles}`}>
      {children} <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}

export function Facts({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-lg border border-navy/10 bg-navy/10 sm:grid-cols-3">
      {items.map((f) => (
        <div key={f.label} className="bg-white p-6">
          <dt className="eyebrow">{f.label}</dt>
          <dd className="mt-2 font-serif text-2xl text-navy">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-navy/10 rounded-lg border border-navy/10 bg-white">
      {items.map((item, i) => (
        <details key={i} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-navy">
            {item.q}
            <span className="text-gold transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p className="mt-3 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function PersonCard({ person }: { person: Person }) {
  const initials = person.name.replace(/[^A-Za-zÀ-ÿ ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  return (
    <article className="rounded-lg border border-navy/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10">
      {person.photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- a foto vem da API, fora do domínio do site
        <img src={person.photo} alt={`Foto de ${person.name}`} width={96} height={96} loading="lazy" className="h-24 w-24 rounded-full object-cover ring-2 ring-gold/60" />
      ) : (
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-navy font-serif text-3xl text-gold-light" aria-hidden="true">
          {initials || "·"}
        </div>
      )}
      <h3 className="mt-4 font-serif text-xl font-semibold text-navy">{person.name}</h3>
      <p className="eyebrow mt-1">{person.role}</p>
      <p className="mt-3 text-sm text-muted">{person.degree}</p>
      {person.subjects && <p className="mt-1 text-sm text-muted">{person.subjects}</p>}
      {person.lattes && (
        <a href={person.lattes} className="mt-4 inline-block text-sm font-semibold text-crimson hover:underline" target="_blank" rel="noopener noreferrer">
          Currículo Lattes
        </a>
      )}
    </article>
  );
}

export function Verse({ latin, pt, refText }: { latin: string; pt: string; refText: string }) {
  return (
    <figure className="mx-auto max-w-3xl text-center">
      <blockquote className="font-serif text-3xl leading-snug italic text-white md:text-4xl" lang="la">
        “{latin}”
      </blockquote>
      <figcaption className="mt-5 text-white/75">
        {pt} <cite className="not-italic text-gold-light">— {refText}</cite>
      </figcaption>
    </figure>
  );
}
