"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { usePostHog } from "posthog-js/react";
import { reportInscriptionConversion } from "@/lib/gtag";
import type { Pagina } from "@/lib/site";

const APPSTORE_BASE = "https://apps.apple.com/app/id6761346117";
// Forme canonique des liens de campagne, telle que générée par App Store Connect.
const APPSTORE_CAMPAIGN_BASE = "https://apps.apple.com/app/apple-store/id6761346117";
const PLAY_BASE = "https://play.google.com/store/apps/details?id=com.jordanj.veasy";

// Provider token App Store Connect. Sans lui, Apple ignore le `ct`.
// Non secret : il figure en clair dans chaque lien de campagne généré par Apple.
const APPLE_PROVIDER_TOKEN =
  process.env.NEXT_PUBLIC_APPLE_PROVIDER_TOKEN ?? "128718447";

export type Loja = "ios" | "android";
type Visita = { aparelho: Loja | null; campanha: string | null; links: Record<Loja, string> };

const PADRAO: Visita = {
  aparelho: null,
  campanha: null,
  links: { ios: APPSTORE_BASE, android: PLAY_BASE },
};

const CHAVE = "veasy-campagne";

/** La campagne de l'adresse, ou celle de l'arrivée si la personne a changé de page depuis. */
function lerCampanha() {
  const q = new URLSearchParams(window.location.search);
  const c = q.get("utm_campaign");
  try {
    if (!c) return JSON.parse(sessionStorage.getItem(CHAVE) ?? "null") as [string, string, string] | null;
    const campanha: [string, string, string] = [c, q.get("utm_source") ?? "creator", q.get("utm_medium") ?? "creator"];
    sessionStorage.setItem(CHAVE, JSON.stringify(campanha));
    return campanha;
  } catch {
    return c ? ([c, "creator", "creator"] as [string, string, string]) : null;
  }
}

/**
 * Propage la campagne (utm_campaign, posé par /p/<createur>) jusqu'aux stores,
 * pour retrouver les téléchargements par créateur dans App Store Connect et
 * Play Console, sans SDK ni modification de l'app.
 */
function lerVisita(): Visita {
  const ua = navigator.userAgent;
  const aparelho: Loja | null = /Android/.test(ua)
    ? "android"
    : /iPhone|iPad|iPod/.test(ua) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1)
      ? "ios"
      : null;
  const lida = lerCampanha();
  if (!lida) return { ...PADRAO, aparelho };
  const [campanha, source, medium] = lida;

  // Apple : App Store Connect > Analytics > Acquisition
  const apple = new URL(APPSTORE_CAMPAIGN_BASE);
  if (APPLE_PROVIDER_TOKEN) apple.searchParams.set("pt", APPLE_PROVIDER_TOKEN);
  apple.searchParams.set("ct", campanha);
  apple.searchParams.set("mt", "8");

  // Google : Play Console > Acquisition (referrer encodé une seule fois)
  const referrer = new URLSearchParams({
    utm_source: source,
    utm_medium: medium,
    utm_campaign: campanha,
  }).toString();

  return {
    aparelho,
    campanha,
    links: { ios: apple.toString(), android: `${PLAY_BASE}&referrer=${encodeURIComponent(referrer)}` },
  };
}

let visita: Visita | null = null;
const semAssinatura = () => () => {};

/** L'appareil et la campagne. Vides côté serveur, connus dès l'hydratation. */
export function useVisita() {
  const lida = useSyncExternalStore(semAssinatura, () => (visita ??= lerVisita()), () => PADRAO);
  const posthog = usePostHog();
  /** À appeler au clic sur un lien de store : mêmes événements que l'ancien site. */
  const contarLoja = (loja: Loja, location: string) => {
    posthog?.capture(loja === "ios" ? "appstore_click" : "googleplay_click", {
      location,
      campaign: lida.campanha,
    });
    reportInscriptionConversion();
  };
  return { ...lida, contarLoja, posthog };
}

/** La page affichée, sans la langue. Identique pour « / » et « /pt-BR ». */
export function usePagina(): Pagina {
  return usePathname().replace(/^\/(pt-BR|fr|en)(?=\/|$)/, "").replace(/\/$/, "") as Pagina;
}
