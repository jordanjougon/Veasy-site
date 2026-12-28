import type { Metadata } from "next";
import { DOCUMENTS } from "@/lib/documents";
import type { Locale } from "@/lib/getDictionary";
import type { Textos } from "@/dictionaries/pt-BR";

export const BASE = "https://veasy.pro";

// Sous /images : proxy.ts redirige /icon.png vers /fr/icon.png quand une langue est choisie.
export const ICONES = { icon: "/images/app-icon.png", apple: "/images/app-icon.png" };

/** Les pages publiques. Les adresses ne changent pas : elles sont indexées et partagées. */
export type Pagina = "" | "/pvt-france" | "/comment-ca-marche" | "/telecharger" | "/confidentialite" | "/conditions";

const OG_LOCALE: Record<Locale, string> = { "pt-BR": "pt_BR", fr: "fr_FR", en: "en_US" };

export function metadados(
  lang: Locale,
  pagina: Pagina,
  { title, description }: { title: string; description: string },
): Metadata {
  const url = `${BASE}/${lang}${pagina}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "pt-BR": `${BASE}/pt-BR${pagina}`,
        fr: `${BASE}/fr${pagina}`,
        en: `${BASE}/en${pagina}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Veasy",
      locale: OG_LOCALE[lang],
      type: "website",
      images: [{ url: `${BASE}/images/site/partage.jpg`, width: 1200, height: 630, alt: "" }],
    },
    icons: ICONES,
    twitter: { card: "summary_large_image" },
  };
}

/** Les délais (lib/documents.ts) et les mots (dictionaries) réunis. */
export const juntarDocumentos = (textos: Textos["documentos"]) =>
  DOCUMENTS.map((doc, i) => ({ ...doc, ...textos[i] }));

export type Documento = ReturnType<typeof juntarDocumentos>[number];
