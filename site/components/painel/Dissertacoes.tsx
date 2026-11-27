"use client";

import { useState } from "react";
import { api } from "@/lib/painelApi";
import CampoArquivo from "./CampoArquivo";
import { Acoes, CAMPO, Campo, Formulario, Interruptor, CartaoItem, ListaAdmin, SESSAO_EXPIRADA, Secao, Selo, useEnvio } from "./ui";
import { useLista } from "./useLista";

interface Dissertacao {
  id: string;
  titulo: string;
  autor: string;
  orientador: string;
  ano: number;
  linhaPesquisa: string | null;
  palavrasChave: string | null;
  resumo: string;
  licenca: string;
  autorizacao: boolean;
  arquivo: string | null;
  publicado: boolean;
}

const LICENCAS = ["CC BY-NC 4.0", "CC BY 4.0", "CC BY-NC-ND 4.0", "Todos os direitos reservados"];
const vazioParaNulo = (v: FormDataEntryValue | null) => String(v ?? "").trim() || null;

function FormDissertacao({ item, aoSalvar, aoCancelar }: { item: Dissertacao | null; aoSalvar: () => void; aoCancelar: () => void }) {
  const { erro, enviando, aoEnviar } = useEnvio(SESSAO_EXPIRADA, async (d) => {
    const dados = {
      titulo: d.get("titulo"),
      autor: d.get("autor"),
      orientador: d.get("orientador"),
      ano: Number(d.get("ano")),
      linhaPesquisa: vazioParaNulo(d.get("linhaPesquisa")),
      palavrasChave: vazioParaNulo(d.get("palavrasChave")),
      resumo: d.get("resumo"),
      licenca: d.get("licenca"),
      autorizacao: d.get("autorizacao") === "on",
      arquivo: vazioParaNulo(d.get("arquivo")),
      publicado: d.get("publicado") === "on",
    };
    await (item ? api(`/dissertacoes/${item.id}`, { method: "PATCH", body: dados }) : api("/dissertacoes", { method: "POST", body: dados }));
    aoSalvar();
  });

  return (
    <Formulario titulo={item ? "Editar dissertação" : "Nova dissertação"} descricao="Trabalho do repositório, com texto completo em PDF." aoEnviar={aoEnviar} aoCancelar={aoCancelar} enviando={enviando} erro={erro}>
      <Secao titulo="Identificação">
        <Campo rotulo="Título">
          <input name="titulo" required minLength={3} maxLength={300} defaultValue={item?.titulo} className={CAMPO} />
        </Campo>
        <div className="grid gap-5 sm:grid-cols-2">
          <Campo rotulo="Autor">
            <input name="autor" required minLength={2} maxLength={200} defaultValue={item?.autor} className={CAMPO} />
          </Campo>
          <Campo rotulo="Orientador">
            <input name="orientador" required minLength={2} maxLength={200} defaultValue={item?.orientador} className={CAMPO} />
          </Campo>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <Campo rotulo="Ano da defesa">
            <input name="ano" type="number" required min={1900} max={2100} defaultValue={item?.ano ?? new Date().getFullYear()} className={CAMPO} />
          </Campo>
          <div className="sm:col-span-2">
            <Campo rotulo="CartaoItem de pesquisa" dica="opcional">
              <input name="linhaPesquisa" maxLength={200} defaultValue={item?.linhaPesquisa ?? ""} className={CAMPO} />
            </Campo>
          </div>
        </div>
      </Secao>
      <Secao titulo="Conteúdo" descricao="O resumo e as palavras-chave são o que a busca do site encontra.">
        <Campo rotulo="Resumo">
          <textarea name="resumo" required maxLength={5000} rows={7} defaultValue={item?.resumo} className={CAMPO} />
        </Campo>
        <Campo rotulo="Palavras-chave" dica="opcional, separadas por vírgula">
          <input name="palavrasChave" maxLength={300} defaultValue={item?.palavrasChave ?? ""} className={CAMPO} />
        </Campo>
        <CampoArquivo name="arquivo" tipo="pdf" rotulo="Texto completo" inicial={item?.arquivo} />
      </Secao>
      <Secao titulo="Direitos de uso">
        <Campo rotulo="Licença de uso">
          <input name="licenca" required list="licencas" maxLength={200} defaultValue={item?.licenca ?? LICENCAS[0]} className={CAMPO} />
          <datalist id="licencas">
            {LICENCAS.map((l) => (
              <option key={l} value={l} />
            ))}
          </datalist>
        </Campo>
      </Secao>
      <Secao titulo="Publicação" descricao="Só é possível publicar com a autorização do autor.">
        <Interruptor name="autorizacao" rotulo="O autor autorizou a publicação" dica="Obrigatório para publicar o trabalho no site." padrao={item?.autorizacao} />
        <Interruptor name="publicado" rotulo="Publicada" dica="Desligado, fica como rascunho e não aparece no repositório." padrao={item?.publicado} />
      </Secao>
    </Formulario>
  );
}

export default function Dissertacoes() {
  const { itens, erro, aviso, aoSalvar: salvou, executar } = useLista<Dissertacao>("/dissertacoes/admin/todas");
  const [editando, setEditando] = useState<Dissertacao | "nova" | null>(null);

  if (editando) {
    return (
      <FormDissertacao
        item={editando === "nova" ? null : editando}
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
      titulo="Dissertações"
      descricao="Trabalhos do repositório, com PDF e autorização do autor."
      rotuloNovo="Nova dissertação"
      aoNovo={() => setEditando("nova")}
      itens={itens}
      erro={erro}
      aviso={aviso}
      vazio="Nenhuma dissertação cadastrada ainda."
      texto={(x) => `${x.titulo} ${x.autor} ${x.orientador}`}
      linha={(x) => (
        <CartaoItem
          titulo={x.titulo}
          selo={<Selo tom={x.publicado ? "ok" : "aviso"}>{x.publicado ? "Publicada" : "Rascunho"}</Selo>}
          detalhes={`${x.autor} · ${x.ano}${x.arquivo ? "" : " · sem PDF"}${x.autorizacao ? "" : " · sem autorização do autor"}`}
          acoes={
            <Acoes
              publicado={x.publicado}
              aoEditar={() => setEditando(x)}
              aoAlternar={() => executar(() => api(`/dissertacoes/${x.id}`, { method: "PATCH", body: { publicado: !x.publicado } }))}
              aoExcluir={() => executar(() => api(`/dissertacoes/${x.id}`, { method: "DELETE" }))}
            />
          }
        />
      )}
    />
  );
}
