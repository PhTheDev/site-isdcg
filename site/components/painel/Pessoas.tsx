"use client";

import { useState } from "react";
import { api, urlArquivo } from "@/lib/painelApi";
import CampoArquivo from "./CampoArquivo";
import { Acoes, CAMPO, Campo, Formulario, Interruptor, CartaoItem, ListaAdmin, SESSAO_EXPIRADA, Secao, Selo, useEnvio } from "./ui";
import { useLista } from "./useLista";

interface Pessoa {
  id: string;
  nome: string;
  tipo: "DIRECAO" | "PROFESSOR";
  cargo: string;
  titulacao: string;
  disciplinas: string | null;
  lattes: string | null;
  foto: string | null;
  ordem: number;
  ativo: boolean;
}

const vazioParaNulo = (v: FormDataEntryValue | null) => String(v ?? "").trim() || null;

function FormPessoa({ pessoa, aoSalvar, aoCancelar }: { pessoa: Pessoa | null; aoSalvar: () => void; aoCancelar: () => void }) {
  const { erro, enviando, aoEnviar } = useEnvio(SESSAO_EXPIRADA, async (d) => {
    const dados = {
      nome: d.get("nome"),
      tipo: d.get("tipo"),
      cargo: d.get("cargo"),
      titulacao: d.get("titulacao"),
      disciplinas: vazioParaNulo(d.get("disciplinas")),
      lattes: vazioParaNulo(d.get("lattes")),
      foto: vazioParaNulo(d.get("foto")),
      ordem: Number(d.get("ordem") || 0),
      ativo: d.get("ativo") === "on",
    };
    await (pessoa ? api(`/pessoas/${pessoa.id}`, { method: "PATCH", body: dados }) : api("/pessoas", { method: "POST", body: dados }));
    aoSalvar();
  });

  return (
    <Formulario titulo={pessoa ? "Editar pessoa" : "Nova pessoa"} descricao="Direção e professores que aparecem na página Corpo docente." aoEnviar={aoEnviar} aoCancelar={aoCancelar} enviando={enviando} erro={erro}>
      <Secao titulo="Identificação">
        <Campo rotulo="Nome">
          <input name="nome" required minLength={2} maxLength={200} defaultValue={pessoa?.nome} className={CAMPO} />
        </Campo>
        <div className="grid gap-5 sm:grid-cols-2">
          <Campo rotulo="Grupo">
            <select name="tipo" defaultValue={pessoa?.tipo ?? "PROFESSOR"} className={CAMPO}>
              <option value="DIRECAO">Direção</option>
              <option value="PROFESSOR">Professor</option>
            </select>
          </Campo>
          <Campo rotulo="Cargo" dica="ex.: Diretor, Professor">
            <input name="cargo" required maxLength={100} defaultValue={pessoa?.cargo} className={CAMPO} />
          </Campo>
        </div>
        <Campo rotulo="Titulação" dica="e instituição">
          <input name="titulacao" required maxLength={300} defaultValue={pessoa?.titulacao} className={CAMPO} />
        </Campo>
      </Secao>
      <Secao titulo="Foto" descricao="Publique a foto apenas com o consentimento da pessoa.">
        <CampoArquivo name="foto" tipo="imagem" rotulo="Foto" inicial={pessoa?.foto} />
      </Secao>
      <Secao titulo="Mais informações">
        <Campo rotulo="Disciplinas" dica="opcional">
          <input name="disciplinas" maxLength={500} defaultValue={pessoa?.disciplinas ?? ""} className={CAMPO} />
        </Campo>
        <Campo rotulo="Currículo Lattes" dica="opcional, começa com https://">
          <input name="lattes" type="url" pattern="https://.*" maxLength={500} defaultValue={pessoa?.lattes ?? ""} className={CAMPO} />
        </Campo>
      </Secao>
      <Secao titulo="Exibição no site">
        <div className="grid items-center gap-5 sm:grid-cols-2">
          <Campo rotulo="Ordem de exibição" dica="menor aparece primeiro">
            <input name="ordem" type="number" min={0} max={9999} defaultValue={pessoa?.ordem ?? 0} className={CAMPO} />
          </Campo>
          <Interruptor name="ativo" rotulo="Ativo" dica="Desligado, a pessoa fica oculta no site." padrao={pessoa?.ativo ?? true} />
        </div>
      </Secao>
    </Formulario>
  );
}

export default function Pessoas() {
  const { itens, erro, aviso, aoSalvar: salvou, executar } = useLista<Pessoa>("/pessoas/admin/todas");
  const [editando, setEditando] = useState<Pessoa | "nova" | null>(null);

  if (editando) {
    return (
      <FormPessoa
        pessoa={editando === "nova" ? null : editando}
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
      titulo="Corpo docente"
      descricao="Direção e professores que aparecem no site."
      rotuloNovo="Nova pessoa"
      aoNovo={() => setEditando("nova")}
      itens={itens}
      erro={erro}
      aviso={aviso}
      vazio="Ninguém cadastrado ainda."
      texto={(p) => `${p.nome} ${p.cargo}`}
      linha={(p) => (
        <CartaoItem
          titulo={p.nome}
          imagem={p.foto ? urlArquivo(p.foto) : null}
          redonda
          selo={<Selo tom={p.ativo ? "ok" : "aviso"}>{p.ativo ? "Ativo" : "Oculto no site"}</Selo>}
          detalhes={`${p.tipo === "DIRECAO" ? "Direção" : "Professor"} · ${p.cargo} · ordem ${p.ordem}`}
          acoes={<Acoes aoEditar={() => setEditando(p)} aoExcluir={() => executar(() => api(`/pessoas/${p.id}`, { method: "DELETE" }))} />}
        />
      )}
    />
  );
}
