"use client";

import { useState } from "react";
import { api, urlArquivo } from "@/lib/painelApi";
import CampoArquivo from "./CampoArquivo";
import { Acoes, CAMPO, Campo, Formulario, Interruptor, CartaoItem, ListaAdmin, SESSAO_EXPIRADA, Secao, Selo, useEnvio } from "./ui";
import { useLista } from "./useLista";

interface Noticia {
  id: string;
  titulo: string;
  resumo: string;
  corpo: string;
  imagem: string | null;
  publicado: boolean;
  publicadoEm: string | null;
  criadoEm: string;
}

const data = (iso: string) => new Date(iso).toLocaleDateString("pt-BR");

function FormNoticia({ noticia, aoSalvar, aoCancelar }: { noticia: Noticia | null; aoSalvar: () => void; aoCancelar: () => void }) {
  const { erro, enviando, aoEnviar } = useEnvio(SESSAO_EXPIRADA, async (d) => {
    const dados = {
      titulo: d.get("titulo"),
      resumo: d.get("resumo"),
      corpo: d.get("corpo"),
      imagem: String(d.get("imagem")).trim() || null,
      publicado: d.get("publicado") === "on",
    };
    await (noticia ? api(`/noticias/${noticia.id}`, { method: "PATCH", body: dados }) : api("/noticias", { method: "POST", body: dados }));
    aoSalvar();
  });

  return (
    <Formulario titulo={noticia ? "Editar notícia" : "Nova notícia"} descricao="Aparece na seção Acontece no Instituto, na página inicial." aoEnviar={aoEnviar} aoCancelar={aoCancelar} enviando={enviando} erro={erro}>
      <Secao titulo="Conteúdo">
        <Campo rotulo="Título">
          <input name="titulo" required minLength={3} maxLength={200} defaultValue={noticia?.titulo} className={CAMPO} />
        </Campo>
        <Campo rotulo="Resumo" dica="aparece na página inicial">
          <textarea name="resumo" required maxLength={400} rows={3} defaultValue={noticia?.resumo} className={CAMPO} />
        </Campo>
        <Campo rotulo="Texto completo">
          <textarea name="corpo" required maxLength={20000} rows={10} defaultValue={noticia?.corpo} className={CAMPO} />
        </Campo>
      </Secao>
      <Secao titulo="Imagem" descricao="Aparece no topo do cartão da notícia. Sem imagem, o site mostra o brasão.">
        <CampoArquivo name="imagem" tipo="imagem" rotulo="Imagem da notícia" inicial={noticia?.imagem} />
      </Secao>
      <Secao titulo="Publicação">
        <Interruptor name="publicado" rotulo="Publicada" dica="Desligado, fica como rascunho e não aparece no site." padrao={noticia?.publicado} />
      </Secao>
    </Formulario>
  );
}

export default function Noticias() {
  const { itens, erro, aviso, aoSalvar: salvou, executar } = useLista<Noticia>("/noticias/admin/todas");
  const [editando, setEditando] = useState<Noticia | "nova" | null>(null);

  if (editando) {
    return (
      <FormNoticia
        noticia={editando === "nova" ? null : editando}
        aoSalvar={() => {
          setEditando(null);
          salvou();
        }}
        aoCancelar={() => setEditando(null)}
      />
    );
  }

  return (
    <ListaAdmin
      titulo="Notícias"
      descricao="Aparecem na página inicial do site."
      rotuloNovo="Nova notícia"
      aoNovo={() => setEditando("nova")}
      itens={itens}
      erro={erro}
      aviso={aviso}
      vazio="Nenhuma notícia cadastrada ainda."
      texto={(n) => n.titulo}
      linha={(n) => (
        <CartaoItem
          titulo={n.titulo}
          imagem={n.imagem ? urlArquivo(n.imagem) : null}
          selo={<Selo tom={n.publicado ? "ok" : "aviso"}>{n.publicado ? "Publicada" : "Rascunho"}</Selo>}
          detalhes={n.publicadoEm ? `publicada em ${data(n.publicadoEm)}` : `criada em ${data(n.criadoEm)}`}
          acoes={
            <Acoes
              publicado={n.publicado}
              aoEditar={() => setEditando(n)}
              aoAlternar={() => executar(() => api(`/noticias/${n.id}`, { method: "PATCH", body: { publicado: !n.publicado } }))}
              aoExcluir={() => executar(() => api(`/noticias/${n.id}`, { method: "DELETE" }))}
            />
          }
        />
      )}
    />
  );
}
