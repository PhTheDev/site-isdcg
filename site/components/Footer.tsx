import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/content";

// Ano fixado no build (cacheComponents não permite new Date() solto)
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

// Mesma linha "Em comunhão" do site oficial do Instituto.
const COMUNHAO = ["Santa Sé", "Arquidiocese de Goiânia", "CNBB", "Pontifícia Universidade Gregoriana"];

const LINK = "transition-colors hover:text-gold-light";
const digitos = (texto: string) => texto.replace(/\D/g, "");

export default async function Footer() {
  const { contact } = site;
  const year = await currentYear();
  return (
    <footer className="bg-navy-deep text-white/80">
      <div className="h-1 bg-gradient-to-r from-navy via-crimson to-forest" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1.3fr_1fr]">
        <div>
          <Link href="/" aria-label={`${site.name}: início`} className="flex items-center gap-5">
            <Image src="/img/brasao.png" alt="" width={246} height={342} className="h-28 w-auto shrink-0 drop-shadow-lg" />
            <span>
              <span className="block font-serif text-xl leading-snug font-semibold text-white">{site.name}</span>
              <span className="mt-2 block font-serif text-lg text-gold-light italic">{site.motto}</span>
            </span>
          </Link>
          <p className="mt-6 max-w-sm text-sm">{site.tagline}</p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="eyebrow">Acesso rápido</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={LINK}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow">Secretaria</h2>
          <address className="mt-4 space-y-3 text-sm not-italic">
            <p>
              {contact.address}
              <br />
              {contact.city}
            </p>
            <p>
              <a href={`tel:+55${digitos(contact.phone)}`} className={LINK}>
                {contact.phone}
              </a>
              <br />
              <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                WhatsApp {contact.whatsapp}
              </a>
            </p>
            <p>
              <a href={`mailto:${contact.email}`} className={`${LINK} break-all`}>
                {contact.email}
              </a>
            </p>
            <p>
              <Link href="/contato" className="font-semibold text-gold-light hover:underline">
                Como chegar →
              </Link>
            </p>
          </address>
        </div>

        <div>
          <h2 className="eyebrow">Atendimento</h2>
          <p className="mt-4 text-sm">{contact.hours}</p>
          <h2 className="eyebrow mt-8">Redes</h2>
          <p className="mt-4 text-sm">
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className={LINK}>
              Instagram @isdcgoiania
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            <span className="text-white/80">Em comunhão com:</span> {COMUNHAO.join(" · ")}
          </p>
          <div className="flex items-center justify-between gap-6 md:justify-end">
            <p>
              © {year} {site.latinName}. Todos os direitos reservados.
            </p>
            <a href="#" className={`${LINK} whitespace-nowrap`}>
              Voltar ao topo ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
