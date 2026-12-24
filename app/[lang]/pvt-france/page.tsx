import type { Metadata } from "next";
import Link from "next/link";
import Cenas from "@/components/site/Cenas";
import Cidade from "@/components/site/Cidade";
import Icone from "@/components/site/Icone";
import Perguntas from "@/components/site/Perguntas";
import { getDictionary, type Locale } from "@/lib/getDictionary";
import { motivoSvg } from "@/lib/scenes/desenhos";
import { preencher } from "@/lib/scenes/outils";
import { juntarDocumentos, metadados } from "@/lib/site";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return metadados(lang, "/pvt-france", (await getDictionary(lang)).metadata.pvtFrance);
}

export default async function VistoPvt({ params }: Props) {
  const { lang } = await params;
  const textos = await getDictionary(lang);
  const t = textos.visto;
  const docs = juntarDocumentos(textos.documentos);

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: t.perguntas.map(({ p, r }) => ({
      "@type": "Question",
      name: p,
      acceptedAnswer: { "@type": "Answer", text: r },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq).replace(/</g, "\\u003c") }}
      />

      <section className="guia-topo">
        <Cidade className="guia-ceu" />
        <div className="miolo">
          <h1>{t.h1}</h1>
          <p className="guia">{t.guia}</p>
        </div>
      </section>

      <section className="guia-quem">
        <div className="miolo guia-duas">
          <div>
            <h2>{t.quemTitulo}</h2>
            <p>{t.quemTexto}</p>
            <p><Link className="ligacao" href={`/${lang}#posso-ir`}>{t.quemLink}</Link></p>
          </div>
          <ul className="lista-certa">
            {t.quemLista.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="guia-etapas">
        <div className="miolo">
          <h2>{t.etapasTitulo}</h2>
          <ol className="linha-tempo">
            {t.etapas.map(([quando, texto]) => <li key={quando}><b>{quando}</b><span>{texto}</span></li>)}
          </ol>
          <p className="guia-nota">{t.etapasNota}</p>
        </div>
      </section>

      <section className="guia-docs">
        <div className="miolo">
          <h2>{t.docsTitulo}</h2>
          <p className="guia">{t.docsGuia}</p>
          <div className="docs-grade">
            {docs.map((doc) => (
              <button type="button" data-ficha={doc.n} key={doc.n}>
                <i dangerouslySetInnerHTML={{ __html: motivoSvg(doc.motif) }} />
                <span>
                  <b>{doc.nome}</b>
                  <small>{doc.mois ? preencher(textos.cenas.ficha.menosDe, { n: doc.mois }) : doc.pontos[0]}</small>
                </span>
                <Icone nome="seta" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="guia-erros">
        <div className="miolo">
          <h2>{t.errosTitulo}</h2>
          <div className="erros-grade">
            {t.erros.map(([titulo, texto]) => <p key={titulo}><b>{titulo}</b> {texto}</p>)}
          </div>
        </div>
      </section>

      <section className="duvidas">
        <div className="miolo duvidas-grade">
          <div>
            <h2>{t.duvidasTitulo}</h2>
            <p className="guia">
              {t.duvidasAntes}
              <a href="https://france-visas.gouv.fr" target="_blank" rel="noopener noreferrer">France-Visas</a>
              {t.duvidasDepois}
            </p>
          </div>
          <Perguntas nome="visto" lista={t.perguntas} />
        </div>
      </section>

      <Cenas prefixo={`/${lang}`} textos={textos.cenas} docs={docs} />
    </>
  );
}
