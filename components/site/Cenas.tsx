"use client";

import { useEffect, useRef, useState } from "react";
import type { Textos } from "@/dictionaries/pt-BR";
import { motivoSvg } from "@/lib/scenes/desenhos";
import { montarCenas } from "@/lib/scenes";
import { preencher } from "@/lib/scenes/outils";
import type { Documento } from "@/lib/site";
import BotaoBaixar from "./BotaoBaixar";
import Icone from "./Icone";

type Props = { prefixo: string; textos: Textos["cenas"]; docs: Documento[] };
type Aberta = { doc: Documento; agora: boolean; data: string };

/** Anime la page et ouvre la fiche d'un document. À placer après le contenu. */
export default function Cenas({ prefixo, textos, docs }: Props) {
  const ficha = useRef<HTMLDialogElement>(null);
  const [aberta, setAberta] = useState<Aberta | null>(null);

  useEffect(() => {
    const parar = new AbortController();
    const { abrirFicha } = montarCenas({
      textos,
      docs,
      sinal: parar.signal,
      abrirFicha: (doc: Documento, quando: Omit<Aberta, "doc">) => setAberta({ doc, ...quando }),
    });
    // Les boutons du guide, rendus par le serveur
    document.addEventListener(
      "click",
      (e) => {
        const botao = (e.target as Element).closest<HTMLElement>("[data-ficha]");
        const doc = botao && docs.find((d) => d.n === Number(botao.dataset.ficha));
        if (doc) abrirFicha(doc);
      },
      { signal: parar.signal },
    );
    return () => parar.abort();
  }, [textos, docs]);

  useEffect(() => {
    if (aberta && !ficha.current?.open) ficha.current?.showModal();
  }, [aberta]);

  const t = textos.ficha;
  const fechar = () => ficha.current?.close();
  return (
    <dialog
      className="ficha"
      aria-labelledby="ficha-nome"
      ref={ficha}
      onClose={() => setAberta(null)}
      onClick={(e) => { if (e.target === e.currentTarget) fechar(); }}
    >
      {aberta && (
        <div className="ficha-dentro">
          <header>
            <span className="t-icone" dangerouslySetInnerHTML={{ __html: motivoSvg(aberta.doc.motif) }} />
            <h2 id="ficha-nome">{aberta.doc.nome}</h2>
            <button type="button" aria-label={t.fechar} onClick={fechar}><Icone nome="fechar" /></button>
          </header>
          <p className="quando">
            {aberta.agora ? t.agora : preencher(t.desde, { data: aberta.data })}
            {aberta.doc.mois ? ` ${preencher(t.vale, { n: aberta.doc.mois })}` : ""}
          </p>
          <ul className="lista-certa">
            {aberta.doc.pontos.map((ponto) => <li key={ponto}>{ponto}</li>)}
          </ul>
          {aberta.doc.dica && <p>{aberta.doc.dica}</p>}
          <BotaoBaixar prefixo={prefixo} local="fiche_document">{t.botao}</BotaoBaixar>
        </div>
      )}
    </dialog>
  );
}
