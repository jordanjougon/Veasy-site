"use client";

import { useEffect, useSyncExternalStore } from "react";
import BotaoBaixar from "./BotaoBaixar";
import { usePagina } from "./visita";

function seguir(avisar: () => void) {
  window.addEventListener("scroll", avisar, { passive: true });
  window.addEventListener("resize", avisar);
  return () => {
    window.removeEventListener("scroll", avisar);
    window.removeEventListener("resize", avisar);
  };
}

/** Accompagne la lecture, sauf là où les boutons des stores sont déjà à l'écran. */
function lerVisivel(inicio: boolean) {
  const voo = inicio ? document.getElementById("voo") : null;
  const passou = voo
    ? window.scrollY > voo.offsetHeight - window.innerHeight * 0.4
    : window.scrollY > window.innerHeight * 0.7;
  const fim = document.getElementById("fim");
  return passou && !!fim && fim.getBoundingClientRect().top > window.innerHeight * 0.85;
}

type Props = { prefixo: string; nota: string; rotulo: string };

/** La barre de téléchargement, sur mobile. */
export default function Barra({ prefixo, nota, rotulo }: Props) {
  const inicio = usePagina() === "";
  const visivel = useSyncExternalStore(seguir, () => lerVisivel(inicio), () => false);
  useEffect(() => {
    document.body.classList.toggle("barra-visivel", visivel);
    return () => document.body.classList.remove("barra-visivel");
  }, [visivel]);
  return (
    <div className={`barra${visivel ? " visivel" : ""}`} inert={!visivel}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/app-icon.png" alt="" width={44} height={44} loading="lazy" />
      <p>
        <b>Veasy</b>
        {nota}
      </p>
      <BotaoBaixar prefixo={prefixo} local="barre_mobile">{rotulo}</BotaoBaixar>
    </div>
  );
}
