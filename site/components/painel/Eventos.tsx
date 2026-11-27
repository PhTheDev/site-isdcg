"use client";

import { useState } from "react";
import { api } from "@/lib/painelApi";
import { Acoes, CAMPO, Campo, Formulario, Interruptor, CartaoItem, ListaAdmin, SESSAO_EXPIRADA, Secao, Selo, useEnvio } from "./ui";
import { useLista } from "./useLista";

interface Evento {
  id: string;
  titulo: string;
  descricao: string | null;
  local: string | null;
  inicio: string;
  fim: string | null;
  publicado: boolean;
}

// O campo datetime-local trabalha no horário do navegador, sem fuso; a API guarda ISO (UTC).
const paraCampo = (iso: string | null) => (iso ? new Date(new Date(iso).getTime() - new Date(iso).getTimezoneOffset() * 60_000).toISOString().slice(0, 16) : "");
const paraIso = (valor: FormDataEntryValue | null) => (valor ? new Date(String(valor)).toISOString() : null);
const vazioParaNulo = (v: FormDataEntryValue | null) => String(v ?? "").trim() || null;
const formatar = (iso: string) => new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });

function FormEvento({ evento, aoSalvar, aoCancelar }: { evento: Evento | null; aoSalvar: () => void; aoCancelar: () => void }) {
  const { erro, enviando, aoEnviar } = useEnvio(SESSAO_EXPIRADA, async (d) => {
    const dados = {
      titulo: d.get("titulo"),
      descricao: vazioParaNulo(d.get("descricao")),
      local: vazioParaNulo(d.get("local")),
      inicio: paraIso(d.get("inicio")),
      fim: paraIso(d.get("fim")),
      publicado: d.get("publicado") === "on",
    };
    await (evento ? api(`/eventos/${evento.id}`, { method: "PATCH", body: dados }) : api("/eventos", { method: "POST", body: dados }));
    aoSalvar();
  });

  return (
    <Formulario titulo={evento ? "Editar evento" : "Novo evento"} descricao="Datas e atividades do Instituto." aoEnviar={aoEnviar} aoCancelar={aoCancelar} enviando={enviando} erro={erro}>
      <Secao titulo="O evento">
        <Campo rotulo="Título">
          <input name="titulo" required minLength={3} maxLength={200} defaultValue={evento?.titulo} className={CAMPO} />
        </Campo>
        <Campo rotulo="Local" dica="opcional">
          <input name="local" maxLength={200} defaultValue={evento?.local ?? ""} className={CAMPO} />
        </Campo>
        <Campo rotulo="Descrição" dica="opcional">
          <textarea name="descricao" maxLength={1000} rows={4} defaultValue={evento?.descricao ?? ""} className={CAMPO} />
        </Campo>
      </Secao>
      <Secao titulo="Data e hora">
        <div className="grid gap-5 sm:grid-cols-2">
          <Campo rotulo="Início">
            <input name="inicio" type="datetime-local" required defaultValue={paraCampo(evento?.inicio ?? null)} className={CAMPO} />
          </Campo>
          <Campo rotulo="Fim" dica="opcional">
            <input name="fim" type="datetime-local" defaultValue={paraCampo(evento?.fim ?? null)} className={CAMPO} />
          </Campo>
        </div>
      </Secao>
      <Secao titulo="Publicação">
        <Interruptor name="publicado" rotulo="Publicado" dica="Desligado, fica como rascunho e não aparece no site." padrao={evento?.publicado} />
      </Secao>
    </Formulario>
  );
}

export default function Eventos() {
  const { itens, erro, aviso, aoSalvar: salvou, executar } = useLista<Evento>("/eventos/admin/todos");
  const [editando, setEditando] = useState<Evento | "novo" | null>(null);

  if (editando) {
    return (
      <FormEvento
        evento={editando === "novo" ? null : editando}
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
      titulo="Eventos e calendário"
      descricao="Datas e atividades do Instituto."
      rotuloNovo="Novo evento"
      aoNovo={() => setEditando("novo")}
      itens={itens}
      erro={erro}
      aviso={aviso}
      vazio="Nenhum evento cadastrado ainda."
      texto={(e) => `${e.titulo} ${e.local ?? ""}`}
      linha={(e) => (
        <CartaoItem
          titulo={e.titulo}
          selo={<Selo tom={e.publicado ? "ok" : "aviso"}>{e.publicado ? "Publicado" : "Rascunho"}</Selo>}
          detalhes={`${formatar(e.inicio)}${e.local ? ` · ${e.local}` : ""}`}
          acoes={
            <Acoes
              publicado={e.publicado}
              aoEditar={() => setEditando(e)}
              aoAlternar={() => executar(() => api(`/eventos/${e.id}`, { method: "PATCH", body: { publicado: !e.publicado } }))}
              aoExcluir={() => executar(() => api(`/eventos/${e.id}`, { method: "DELETE" }))}
            />
          }
        />
      )}
    />
  );
}
