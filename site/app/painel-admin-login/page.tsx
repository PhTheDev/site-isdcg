import Link from "next/link";

const BASE = "/painel-admin-login";

const SECOES = [
  { href: "noticias", titulo: "Notícias", texto: "Criar, editar, publicar e excluir as notícias da página inicial." },
  { href: "docentes", titulo: "Corpo docente", texto: "Direção e professores, com foto, titulação e currículo Lattes." },
  { href: "dissertacoes", titulo: "Dissertações", texto: "Cadastrar trabalhos com PDF, licença e autorização do autor." },
  { href: "revista", titulo: "Revista", texto: "Edições e artigos, com o PDF de cada um." },
  { href: "eventos", titulo: "Eventos e calendário", texto: "Datas e atividades do Instituto." },
];

export default function PainelInicio() {
  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-navy">Painel</h1>
      <p className="mt-2 text-muted">Escolha o que deseja editar no site.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {SECOES.map((s) => (
          <Link key={s.href} href={`${BASE}/${s.href}`} className="rounded-lg border border-navy/10 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <h2 className="font-serif text-xl font-semibold text-navy">{s.titulo}</h2>
            <p className="mt-2 text-sm text-muted">{s.texto}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
