import type { Metadata } from "next";
import Cenas from "@/components/site/Cenas";
import Perguntas from "@/components/site/Perguntas";
import { getDictionary, type Locale } from "@/lib/getDictionary";
import { juntarDocumentos, metadados } from "@/lib/site";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return metadados(lang, "/comment-ca-marche", (await getDictionary(lang)).metadata.commentCaMarche);
}

export default async function ComoFunciona({ params }: Props) {
  const { lang } = await params;
  const textos = await getDictionary(lang);
  const t = textos.como;

  return (
    <>
      <section className="passeio">
        <div className="miolo passeio-grade">
          <div className="passeio-textos">
            <div className="passeio-abre">
              <h1>{t.h1}</h1>
              <p className="guia">{t.guia}</p>
            </div>
            {t.telas.map((passo) => (
              <article data-tela={passo.tela} key={passo.tela}>
                <h2>{passo.t}</h2>
                <p>{passo.p}</p>
              </article>
            ))}
          </div>
          <div className="passeio-tel"><div className="telefone-lugar" data-telefone="passeio" /></div>
        </div>
      </section>

      <section className="cuidado">
        <div className="miolo">
          <h2>{t.cuidadoTitulo}</h2>
          <div className="cuidado-grade">
            {t.cuidado.map(([titulo, texto]) => <p key={titulo}><b>{titulo}</b> {texto}</p>)}
          </div>
        </div>
      </section>

      <section className="duvidas">
        <div className="miolo duvidas-grade">
          <div><h2>{t.duvidasTitulo}</h2></div>
          <Perguntas nome="app" lista={t.perguntas} />
        </div>
      </section>

      <Cenas prefixo={`/${lang}`} textos={textos.cenas} docs={juntarDocumentos(textos.documentos)} />
    </>
  );
}
