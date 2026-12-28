"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Textos } from "@/dictionaries/pt-BR";
import type { Locale } from "@/lib/getDictionary";
import type { Pagina } from "@/lib/site";
import BotaoBaixar from "./BotaoBaixar";
import Icone from "./Icone";
import { usePagina } from "./visita";

type Tom = "noite" | "claro" | "solido";
const TOM: Record<Pagina, Tom> = {
  "": "noite",
  "/pvt-france": "noite",
  "/comment-ca-marche": "claro",
  "/telecharger": "claro",
  "/confidentialite": "claro",
  "/conditions": "claro",
};

const IDIOMAS: [Locale, string, string][] = [
  ["pt-BR", "PT", "Português"],
  ["fr", "FR", "Français"],
  ["en", "EN", "English"],
];

function seguirRolagem(avisar: () => void) {
  window.addEventListener("scroll", avisar, { passive: true });
  document.addEventListener("voo", avisar);
  return () => {
    window.removeEventListener("scroll", avisar);
    document.removeEventListener("voo", avisar);
  };
}

/** La couleur de l'en-tête suit ce qui passe dessous. Le vol de l'accueil donne la sienne. */
function lerTom(pagina: Pagina): Tom {
  const inicial = TOM[pagina] ?? "claro";
  const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const voo = pagina === "" ? document.getElementById("voo") : null;
  if (window.scrollY > (voo && !calmo ? voo.offsetHeight - 64 : 24)) return "solido";
  return (voo?.dataset.tom as Tom | undefined) ?? inicial;
}

/** Le choix est gardé un an : proxy.ts y renvoie les adresses sans langue, comme veasy.pro. */
function escolherIdioma(lang: Locale, link: HTMLAnchorElement) {
  document.cookie = `preferred-lang=${lang}; path=/; max-age=31536000; SameSite=Lax`;
  // La campagne et l'endroit de la page suivent la personne
  link.search = window.location.search;
  link.hash = window.location.hash;
}

/**
 * Les liens d'ancre de la page. Un lien natif crée une étape d'historique que Next ne
 * reconnaît pas : « retour » changerait l'adresse sans changer la page.
 */
function seguirAncora(e: MouseEvent) {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  const destino = link && document.getElementById(link.hash.slice(1));
  if (!destino) return;
  e.preventDefault();
  if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
  destino.scrollIntoView();
  if (destino.tabIndex === -1 && destino.hasAttribute("tabindex")) destino.focus({ preventScroll: true });
}

type Props = { lang: Locale; textos: Textos["nav"] };

export default function Topo({ lang, textos }: Props) {
  const pagina = usePagina();
  const prefixo = `/${lang}`;
  const topo = useRef<HTMLElement>(null);
  const [aberto, setAberto] = useState<"menu" | "idiomas" | null>(null);
  const tom = useSyncExternalStore(seguirRolagem, () => lerTom(pagina), () => TOM[pagina] ?? "claro");

  useEffect(() => {
    document.addEventListener("click", seguirAncora);
    return () => document.removeEventListener("click", seguirAncora);
  }, []);

  // Un clic ailleurs, un défilement ou Échap referme
  useEffect(() => {
    if (!aberto) return;
    const parar = new AbortController();
    const { signal } = parar;
    document.addEventListener("click", (e) => { if (!topo.current?.contains(e.target as Node)) setAberto(null); }, { signal });
    window.addEventListener("scroll", () => setAberto(null), { signal, passive: true });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      setAberto(null);
      topo.current?.querySelector<HTMLElement>(`[aria-controls=${aberto}]`)?.focus();
    }, { signal });
    return () => parar.abort();
  }, [aberto]);

  const alternar = (qual: "menu" | "idiomas") => setAberto((v) => (v === qual ? null : qual));
  const fechar = () => setAberto(null);
  const aqui = (p: Pagina) => (p === pagina ? "page" : undefined);

  return (
    <header className={`topo ${tom}${aberto === "menu" ? " com-menu" : ""}`} ref={topo}>
      <div className="topo-dentro">
        <Link className="marca" href={prefixo} aria-label={textos.marca} onClick={fechar}>
          <Icone nome="logo" />
        </Link>
        <nav className={`menu${aberto === "menu" ? " aberto" : ""}`} id="menu" aria-label={textos.principal}>
          <Link href={`${prefixo}/comment-ca-marche`} aria-current={aqui("/comment-ca-marche")} onClick={fechar}>{textos.como}</Link>
          <Link href={`${prefixo}/pvt-france`} aria-current={aqui("/pvt-france")} onClick={fechar}>{textos.visto}</Link>
          {/* Sur l'accueil, un lien simple : <Link> préchargerait « / », que Vercel refuse (404) */}
          {pagina === "" ? (
            <a href="#posso-ir" onClick={fechar}>{textos.posso}</a>
          ) : (
            <Link href={`${prefixo}#posso-ir`} onClick={fechar}>{textos.posso}</Link>
          )}
        </nav>
        <div className="idiomas">
          <button
            type="button"
            className="idioma-botao"
            aria-expanded={aberto === "idiomas"}
            aria-controls="idiomas"
            aria-label={`${textos.idioma}: ${IDIOMAS.find(([l]) => l === lang)?.[2]}`}
            onClick={() => alternar("idiomas")}
          >
            {IDIOMAS.find(([l]) => l === lang)?.[1]}
            <Icone nome="seta" />
          </button>
          <ul id="idiomas" hidden={aberto !== "idiomas"}>
            {IDIOMAS.map(([l, , nome]) => (
              <li key={l}>
                {/* Chargement complet : la langue change toute la page, <html lang> compris */}
                <a
                  href={`/${l}${pagina}`}
                  lang={l}
                  hrefLang={l}
                  aria-current={l === lang ? "true" : undefined}
                  onClick={(e) => escolherIdioma(l, e.currentTarget)}
                >
                  {nome}
                  {l === lang && <Icone nome="certo" />}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <BotaoBaixar
          prefixo={prefixo}
          className="botao curto"
          local={() => (window.innerWidth <= 820 ? "nav_mobile" : "nav_desktop")}
        >
          <span className="largo">{textos.baixarApp}</span>
          <span className="estreito">{textos.baixar}</span>
        </BotaoBaixar>
        <button
          type="button"
          className="menu-botao"
          aria-expanded={aberto === "menu"}
          aria-controls="menu"
          onClick={() => alternar("menu")}
        >
          <span aria-hidden="true" />
          <span className="so-leitor">{textos.menu}</span>
        </button>
      </div>
    </header>
  );
}
