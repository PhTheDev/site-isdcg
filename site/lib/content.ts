// Todo o conteúdo do site fica aqui. Trechos entre colchetes ainda precisam
// ser preenchidos pela instituição (o site antigo também não os tinha).

export const site = {
  name: "Instituto Superior de Direito Canônico Goianiense",
  latinName: "Institutum Superius Iuris Canonici Goianiense",
  short: "ISDCGO",
  motto: "Lex, Veritas, Iustitia",
  tagline: "Formação em Direito Canônico a serviço da Igreja, da verdade e da justiça.",
  url: "https://isdcgo.com.br",
  // Fonte: site oficial do Instituto (isdcgoiania.org, páginas Contato e Inscrições). Confirme com a secretaria antes de publicar.
  contact: {
    address: "Av. Anápolis, 2020 – Jardim das Aroeiras",
    city: "Goiânia – GO, CEP 74770-445",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+An%C3%A1polis%2C+2020%2C+Jardim+das+Aroeiras%2C+Goi%C3%A2nia+GO",
    // Ponto da Cidade da Comunhão (onde fica o Centro Pastoral Dom Fernando) no OpenStreetMap. O número 2020 não existe no OSM,
    // então o pino é aproximado; confirme com o Instituto e ajuste se preferir um ponto mais exato.
    mapLat: -16.6631265,
    mapLon: -49.1985279,
    phone: "(62) 9 9229-0232",
    whatsapp: "(62) 9 9510-7358",
    whatsappUrl: "https://wa.me/5562995107358",
    email: "isdcgoiania@gmail.com",
    academicEmail: "mestradoisdcgoacademico@arquidiocesedegoiania.org.br",
    financePhone: "(62) 9 9421-1720",
    financeEmail: "financeiroassociacaosedes@gmail.com",
    hours: "Segunda a sexta, das 8h às 12h",
    instagram: "https://www.instagram.com/isdcgoiania/",
  },
};

export const nav = [
  { href: "/sobre", label: "Sobre" },
  { href: "/historico", label: "Histórico" },
  { href: "/formacao", label: "Formação" },
  { href: "/corpo-docente", label: "Corpo Docente" },
  { href: "/revista", label: "Revista" },
  { href: "/dissertacoes", label: "Dissertações" },
  { href: "/contato", label: "Contato" },
];

export interface ItemNav {
  href: string;
  label: string;
}
export type GrupoNav = ItemNav | { label: string; itens: ItemNav[] };

// Navegação do cabeçalho, agrupada. O Contato fica fora: é o botão de destaque. O rodapé usa a lista plana `nav`.
export const navPrincipal: GrupoNav[] = [
  {
    label: "O Instituto",
    itens: [
      { href: "/sobre", label: "Sobre" },
      { href: "/historico", label: "Histórico" },
      { href: "/corpo-docente", label: "Corpo docente" },
    ],
  },
  { href: "/formacao", label: "Formação" },
  {
    label: "Pesquisa",
    itens: [
      { href: "/revista", label: "Revista" },
      { href: "/dissertacoes", label: "Dissertações" },
    ],
  },
];

export const verse = {
  latin: "Et habitabit in solitudine iudicium, et iustitia in horto sedebit.",
  pt: "O direito habitará no deserto, e a justiça morará no pomar.",
  ref: "Isaías 32,16",
};

export const values = [
  { title: "Lex", subtitle: "A lei", text: "Representa o compromisso com o cumprimento das leis, normas e regulamentos, agindo sempre com responsabilidade, disciplina e respeito aos princípios que orientam a sociedade. Significa reconhecer a importância das regras como instrumentos fundamentais para garantir a ordem, a segurança e uma convivência justa e harmoniosa." },
  { title: "Veritas", subtitle: "A verdade", text: "Representa o compromisso incondicional com a honestidade, a transparência e a integridade. Significa agir com sinceridade, reconhecer os fatos, assumir responsabilidades e manter a verdade como fundamento de todas as decisões e relações, independentemente das circunstâncias." },
  { title: "Iustitia", subtitle: "A justiça", text: "Representa o compromisso com a imparcialidade, a igualdade e o respeito aos direitos de cada indivíduo. Significa agir com equilíbrio, ética e responsabilidade, garantindo que todas as pessoas sejam tratadas com dignidade e que as decisões sejam tomadas de maneira justa, sem privilégios ou discriminações." },
];

export const crest = [
  { color: "bg-navy", label: "Campo azul", text: "O círio pascal com as letras Alfa e Ômega, sinal de Cristo, princípio e fim." },
  { color: "bg-crimson", label: "Campo vermelho", text: "A pomba do Espírito Santo." },
  { color: "bg-forest", label: "Campo verde", text: "O livro aberto com Isaías 32,16 e a frase em latim." },
  { color: "bg-gold", label: "Cruz e lema", text: "[Significado da cruz.] Lema: Lex, Veritas, Iustitia." },
];

export const timeline = [
  { year: "[Ano]", title: "Origens", text: "[A ideia e os primeiros passos.]" },
  { year: "[Ano]", title: "Fundação", text: "[Fundação ou ereção do Instituto.]" },
  { year: "[Ano]", title: "Primeira turma", text: "[Início das atividades acadêmicas.]" },
  { year: "[Ano]", title: "Primeiras defesas", text: "[Primeiras defesas de dissertação.]" },
  { year: "[Ano]", title: "Hoje", text: "[Momento atual do Instituto.]" },
];

export const directorsHistory = [
  { name: "[Nome]", period: "[período]" },
  { name: "[Nome]", period: "[período]" },
  { name: "[Nome]", period: "[período]" },
];

// Fonte: site oficial do Instituto (isdcgoiania.org, páginas Cursos e Inscrições). Texto resumido; confirme com a secretaria.
export const course = {
  name: "Mestrado em Direito Canônico",
  intro: "Curso de reconhecimento eclesiástico, aprovado pela Santa Sé, com diploma expedido pela Pontifícia Universidade Gregoriana.",
  facts: [
    { label: "Duração", value: "6 semestres, mais 2 se for preciso o ciclo propedêutico" },
    { label: "Modalidade", value: "Presencial" },
    { label: "Titulação", value: "Mestre em Direito Canônico" },
  ],
  sections: [
    {
      title: "Apresentação do curso",
      text: "O curso qualifica canonistas para a pesquisa, o ensino, a aplicação da legislação eclesiástica e o serviço à Igreja. O Instituto é agregado à Pontifícia Universidade Gregoriana, em Roma, que expede o diploma depois da defesa da dissertação.",
    },
    {
      title: "Estrutura curricular",
      text: "São dois ciclos, que podem ser cursados ao mesmo tempo. O 1º ciclo, propedêutico, tem 2 semestres de Filosofia e Teologia e é dispensado, total ou parcialmente, de quem já é bacharel nessas áreas. O 2º ciclo tem 6 semestres: 4 de disciplinas (como Normas Gerais, Direito Matrimonial, Direito Processual, Direito Romano e Língua Latina) e 2 para o exame final, a orientação e a defesa da dissertação.",
    },
    {
      title: "A quem se destina",
      text: "A clérigos, religiosos(as) e leigos. Quem não tem graduação em Filosofia ou Teologia começa pelo ciclo propedêutico. Bacharéis em Direito Civil podem ser dispensados de algumas disciplinas.",
    },
    {
      title: "Ingresso",
      text: "A inscrição é feita com a secretaria, mediante duas fotos 3x4, documento de identidade com foto e CPF, carta de apresentação de autoridade eclesiástica (de um sacerdote, para leigos; do superior provincial, para religiosos; do bispo, para sacerdotes), diplomas e histórico acadêmico, quando houver, e a ficha cadastral. As aulas são presenciais. Prazos e valores: consulte a secretaria.",
    },
  ],
  faq: [
    {
      q: "Onde consulto as dissertações já defendidas?",
      a: "No Repositório de Dissertações, com busca por autor, orientador, ano e tema.",
    },
    { q: "O curso é presencial?", a: "Sim. As aulas são obrigatoriamente presenciais, por determinação da Santa Sé." },
    {
      q: "Preciso ser formado em Filosofia ou Teologia?",
      a: "Não necessariamente. Quem não tem essa formação cursa o ciclo propedêutico, de dois semestres, que pode ser feito junto com o 2º ciclo.",
    },
    { q: "Quem expede o diploma?", a: "A Pontifícia Universidade Gregoriana, em Roma, depois da defesa da dissertação e das correções finais." },
    { q: "O diploma tem validade civil?", a: "O curso tem reconhecimento eclesiástico. Para saber sobre validade civil, fale com a secretaria." },
    { q: "Quando abrem as inscrições?", a: "Conforme o calendário acadêmico. Fale com a secretaria para confirmar prazos e valores." },
  ],
};

export interface Person {
  name: string;
  role: string;
  degree: string;
  subjects?: string;
  lattes?: string;
}

export const direction: Person[] = [
  { name: "[Nome]", role: "Diretor", degree: "[Titulação e instituição]" },
  { name: "[Nome]", role: "Vice-diretor", degree: "[Titulação e instituição]" },
  { name: "[Nome]", role: "Secretário acadêmico", degree: "[Titulação e instituição]" },
];

export const professors: Person[] = Array.from({ length: 6 }, () => ({
  name: "[Nome]",
  role: "Professor",
  degree: "[Titulação e instituição]",
  subjects: "[Disciplinas]",
}));

export const journal = {
  intro: "[Apresentação da revista.]",
  facts: [
    { label: "ISSN", value: "[a definir]" },
    { label: "Periodicidade", value: "[a definir]" },
    { label: "Acesso", value: "[a definir]" },
  ],
  current: { label: "[Vol. X, n. Y, Ano]", theme: "[Tema da edição]" },
  articles: ["[Título do artigo – Autor]", "[Título do artigo – Autor]", "[Título do artigo – Autor]"],
  submission: [
    { q: "Como enviar um artigo?", a: "[Resposta.]" },
    { q: "Como funciona a avaliação?", a: "[Resposta.]" },
    { q: "Há cobrança de taxas?", a: "[Resposta.]" },
  ],
  editorial: [
    { label: "Editor-chefe", value: "[Nome]" },
    { label: "Conselho editorial", value: "[Nomes]" },
    { label: "Contato", value: "[revista@isdcgo.com.br]" },
  ],
};

export const news = [
  { date: "[Data]", title: "[Título da notícia]", text: "[Resumo da notícia.]" },
  { date: "[Data]", title: "[Título da notícia]", text: "[Resumo da notícia.]" },
  { date: "[Data]", title: "[Título da notícia]", text: "[Resumo da notícia.]" },
];
