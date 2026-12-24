import type { Viewport } from "next";
import { Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import Medidas from "@/components/Medidas";
import Barra from "@/components/site/Barra";
import Fim from "@/components/site/Fim";
import Simbolos from "@/components/site/Simbolos";
import Topo from "@/components/site/Topo";
import { getDictionary, hasLocale, supportedLocales } from "@/lib/getDictionary";
import { Providers } from "../providers";
import "./site.css";

const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--letra", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06333e",
};

// Les trois langues sont générées au build ; toute autre adresse est une 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return supportedLocales.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const prefixo = `/${lang}`;

  return (
    <html lang={lang} className={manrope.variable}>
      <body>
        <Providers>
          <Simbolos />
          <a className="pular" href="#conteudo">{t.nav.pular}</a>
          <Topo lang={lang} textos={t.nav} />
          <main id="conteudo" tabIndex={-1}>{children}</main>
          <Fim prefixo={prefixo} t={t} />
          <Barra prefixo={prefixo} nota={t.fim.barra} rotulo={t.nav.baixar} />
        </Providers>
        <Medidas />
      </body>
    </html>
  );
}
