import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ForaDoPainel from "@/components/ForaDoPainel";
import VoltarAoTopo from "@/components/VoltarAoTopo";
import { site } from "@/lib/content";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const source = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.short}` },
  description: site.tagline,
  openGraph: { siteName: site.name, locale: "pt_BR", type: "website" },
};

// Roda antes da primeira pintura: marca o <html> quando esta página ainda não foi vista (ou quando o endereço traz ?abertura),
// e o CSS revela a abertura que já vem no HTML. Mantenha a chave igual à de components/Abertura.tsx.
const SCRIPT_ABERTURA = `try{var v=JSON.parse(localStorage.getItem("abertura-vistas")||"[]");if(location.search.indexOf("abertura")>-1||v.indexOf(location.pathname)<0)document.documentElement.setAttribute("data-abertura","tocar")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${source.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_ABERTURA }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-gold focus:px-4 focus:py-2">
          Pular para o conteúdo
        </a>
        <ForaDoPainel>
          <Header />
        </ForaDoPainel>
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <ForaDoPainel>
          <Footer />
          <VoltarAoTopo />
        </ForaDoPainel>
      </body>
    </html>
  );
}
