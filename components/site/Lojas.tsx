"use client";

import type { Textos } from "@/dictionaries/pt-BR";
import Icone from "./Icone";
import { useVisita, type Loja } from "./visita";

type Props = { textos: Textos["lojas"]; local: string };

/** Les deux boutons de store. Sur Android, Google Play passe en premier. */
export default function Lojas({ textos, local }: Props) {
  const { aparelho, links, contarLoja } = useVisita();
  const ordem: Loja[] = aparelho === "android" ? ["android", "ios"] : ["ios", "android"];
  return (
    <div className="lojas">
      {ordem.map((loja) => (
        <a
          key={loja}
          className="loja"
          href={links[loja]}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => contarLoja(loja, local)}
        >
          <Icone nome={loja === "ios" ? "apple" : "play"} />
          <span>
            <small>{loja === "ios" ? textos.appStore : textos.googlePlay}</small>{" "}
            {loja === "ios" ? "App Store" : "Google Play"}
          </span>
        </a>
      ))}
    </div>
  );
}
