"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useVisita } from "./visita";

type Props = {
  prefixo: string;
  className?: string;
  local: string | (() => string);
  children: ReactNode;
};

/** Sur un téléphone, ouvre directement le bon store. Sur ordinateur, la page de téléchargement. */
export default function BotaoBaixar({ prefixo, className = "botao", local, children }: Props) {
  const { aparelho, links, contarLoja, posthog } = useVisita();
  const contar = () => {
    const location = typeof local === "string" ? local : local();
    posthog?.capture("download_cta_click", { location });
    if (aparelho) contarLoja(aparelho, location);
  };
  return aparelho ? (
    <a className={className} href={links[aparelho]} target="_blank" rel="noopener noreferrer" onClick={contar}>
      {children}
    </a>
  ) : (
    <Link className={className} href={`${prefixo}/telecharger`} onClick={contar}>
      {children}
    </Link>
  );
}
