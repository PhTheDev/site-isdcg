import type { Metadata } from "next";
import PaginaDeAviso from "@/components/PaginaDeAviso";
import { Button } from "@/components/ui";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <PaginaDeAviso codigo="404" titulo="Página não encontrada">
      <p>O endereço pode ter mudado ou não existe mais. Volte ao início ou use o menu para encontrar o que procura.</p>
      <div className="mt-8">
        <Button href="/">Voltar ao início</Button>
      </div>
    </PaginaDeAviso>
  );
}
