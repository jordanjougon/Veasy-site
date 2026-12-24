import type { Metadata } from "next";
import Cenas from "@/components/site/Cenas";
import Lojas from "@/components/site/Lojas";
import Qr from "@/components/site/Qr";
import { getDictionary, type Locale } from "@/lib/getDictionary";
import { juntarDocumentos, metadados } from "@/lib/site";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return metadados(lang, "/telecharger", (await getDictionary(lang)).metadata.telecharger);
}

export default async function Baixar({ params }: Props) {
  const { lang } = await params;
  const textos = await getDictionary(lang);
  const t = textos.baixar;

  return (
    <>
      <section className="baixar">
        <div className="miolo baixar-grade">
          <div className="baixar-texto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="icone-app" src="/images/app-icon.png" alt="" width={88} height={88} />
            <h1>{t.h1}</h1>
            <p className="guia">{t.guia}</p>
            <Lojas textos={textos.lojas} local="telecharger_hero" />
            <div className="qr">
              <div className="qr-codigo"><Qr lang={lang} rotulo={t.qrAria} /></div>
              <p><b>{t.qrTitulo}</b> {t.qrTexto}</p>
            </div>
          </div>
          <div className="telefone-lugar" data-telefone="inicio" />
        </div>
      </section>

      <section className="primeiros">
        <div className="miolo">
          <h2>{t.primeirosTitulo}</h2>
          <ol className="primeiros-grade">
            {t.primeiros.map(([titulo, texto]) => <li key={titulo}><b>{titulo}</b> {texto}</li>)}
          </ol>
        </div>
      </section>

      <Cenas prefixo={`/${lang}`} textos={textos.cenas} docs={juntarDocumentos(textos.documentos)} />
    </>
  );
}
