import type { Metadata } from "next";
import Link from "next/link";
import BotaoBaixar from "@/components/site/BotaoBaixar";
import Cenas from "@/components/site/Cenas";
import Icone from "@/components/site/Icone";
import Lojas from "@/components/site/Lojas";
import Perguntas from "@/components/site/Perguntas";
import { getDictionary, type Locale } from "@/lib/getDictionary";
import { juntarDocumentos, metadados } from "@/lib/site";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return metadados(lang, "", (await getDictionary(lang)).metadata.home);
}

const DECRETO = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/D9342.htm";
const GOVERNO = "https://www.diplomatie.gouv.fr/fr/services-aux-francaises-et-aux-francais/preparer-son-expatriation/programme-vacances-travail-pvt";

export default async function Inicio({ params }: Props) {
  const { lang } = await params;
  const textos = await getDictionary(lang);
  const t = textos.inicio;
  const prefixo = `/${lang}`;
  const externo = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <>
      <section className="voo" id="voo" aria-label={t.abertura}>
        <div className="palco">
          <div className="cena" aria-hidden="true">
            <div className="ceu aube" />
            <div className="ceu jour" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="sol" src="/images/site/soleil.webp" alt="" width={488} height={488} />
            <div className="plano" data-calque="loin" />
            <div className="plano" data-calque="toits" />
            <div className="plano" data-calque="tour" />
            <div className="plano" data-calque="avant" />
            <div className="lentas" />
            <div className="penumbra" />
            <div className="mares" />
            <div className="passagem" />
            <div className="cabine">
              <div className="janelas" />
              <canvas className="parede" />
              <canvas className="parede dia" />
            </div>
          </div>
          <button className="puxar" id="puxar" type="button">
            <span className="so-leitor">{t.persiana}</span>
            <svg viewBox="0 0 44 64" aria-hidden="true"><path d="M8 26 22 12l14 14M8 46l14-14 14 14" /></svg>
          </button>
          <div className="capa">
            <div className="lugar" />
            <div className="capa-texto">
              <h1>{t.h1}</h1>
              <p className="guia">{t.guia}</p>
              <Lojas textos={textos.lojas} local="home_hero" />
              <p className="nota">{t.nota}</p>
            </div>
          </div>
        </div>

        <div className="voo-bloco definicao">
          <div>
            <h2>{t.definicaoTitulo}</h2>
            <p>
              {t.definicaoAntes}
              <span lang="fr">programme vacances-travail</span>
              {t.definicaoDepois}
            </p>
            <p>{t.definicaoContrato}</p>
          </div>
        </div>

        <div className="voo-bloco regras">
          <div className="bilhete" id="bilhete">
            <div className="folha primeira">
              <h2>{t.bilheteTitulo}</h2>
              <div className="rota">
                <div><b>BR</b><span>{t.brasil}</span></div>
                <i><Icone nome="aviao" /></i>
                <div><b>FR</b><span>{t.franca}</span></div>
              </div>
            </div>
            {[t.regras.slice(0, 4), t.regras.slice(4)].map((folha, i) => (
              <dl className={`folha ${i ? "terceira" : "segunda"}`} key={i}>
                {folha.map(([nome, valor]) => (
                  <div key={nome}><dt>{nome}</dt><dd>{valor}</dd></div>
                ))}
              </dl>
            ))}
          </div>
          <p className="fonte">
            {t.fonteAntes}
            <a href={DECRETO} {...externo}>{t.fonteDecreto}</a>,{" "}
            <a href="https://france-visas.gouv.fr" {...externo}>France-Visas</a>
            {t.fonteE}
            <a href={GOVERNO} {...externo}>{t.fonteGoverno}</a>.
          </p>
        </div>
      </section>

      <section className="posso" id="posso-ir">
        <div className="miolo posso-grade">
          <div className="posso-texto">
            <h2>{t.possoTitulo}</h2>
            <p className="guia">{t.possoGuia}</p>
          </div>
          <div className="globo" aria-hidden="true"><canvas id="globo" /></div>
          <div className="posso-teste">
            <div className="teste" id="teste" aria-live="polite" />
            <p className="posso-nota">{t.possoNota}</p>
          </div>
        </div>
      </section>

      <section className="papeis" id="documentos">
        <div className="papeis-palco">
          <div className="papeis-texto">
            <h2>{t.papeisTitulo}</h2>
            <p className="guia">{t.papeisGuia}</p>
          </div>
          <div className="papeis-campo" id="papeis" aria-hidden="true" />
          <div className="papeis-pe">
            <p id="papeis-conta" role="status" />
            <button className="botao claro" id="juntar" type="button">{textos.cenas.juntar}</button>
          </div>
        </div>
      </section>

      <section className="painel" id="planejamento">
        <div className="miolo">
          <div className="painel-texto">
            <h2>{t.painelTitulo}</h2>
            <p className="guia">{t.painelGuia}</p>
          </div>
          <div className="meses" id="meses" role="radiogroup" aria-label={t.painelMeses} />
          <div className="quadro" id="quadro">
            <div className="quadro-topo" id="quadro-topo" />
            <canvas id="quadro-tela" aria-hidden="true" />
            <ol className="quadro-linhas" id="quadro-linhas" />
          </div>
          <p className="quadro-dica">{t.painelDica}</p>
          <div className="painel-pe">
            <p id="estimativa" role="status" />
            <p>{t.painelApp}</p>
            <BotaoBaixar prefixo={prefixo} className="botao claro" local="home_planning">{t.painelBotao}</BotaoBaixar>
          </div>
        </div>
      </section>

      <section className="carimbar" id="carimbo">
        <div className="miolo carimbar-grade">
          <div className="carimbar-texto">
            <h2>{t.carimboTitulo}</h2>
            <p className="guia" id="carimbo-guia" />
          </div>
          <div className="mesa-lado">
            <div className="mesa" id="mesa" />
            <div className="caderno-fim" id="caderno-fim" hidden>
              <h3>{t.carimboFimTitulo}</h3>
              <p>{t.carimboFimTexto}</p>
              <Lojas textos={textos.lojas} local="home_carimbo" />
            </div>
          </div>
          <div className="caderno-lado">
            <div className="caderno" id="caderno" />
            <div className="caderno-pe">
              <button className="redondo" id="pagina-antes" type="button" aria-label={t.carimboAntes}><Icone nome="seta" /></button>
              <p id="caderno-conta" role="status" />
              <button className="redondo" id="pagina-depois" type="button" aria-label={t.carimboDepois}><Icone nome="seta" /></button>
            </div>
            <button className="botao contorno" id="caderno-inteiro" type="button">{textos.cenas.carimbo.inteiro}</button>
          </div>
        </div>
      </section>

      <section className="consulta" id="consulta">
        <div className="miolo consulta-grade">
          <div className="consulta-texto">
            <h2>{t.consultaTitulo}</h2>
            <p className="guia">{t.consultaGuia}</p>
            <p>{t.consultaTexto}</p>
          </div>
          <div className="cartao-cena">
            <div className="cartao" id="cartao" />
            <button className="botao contorno" id="virar" type="button">{textos.cenas.cartao.virar}</button>
          </div>
        </div>
      </section>

      <section className="oferta" id="gratis">
        <div className="miolo oferta-grade">
          <div className="telefone-lugar" data-telefone="inicio" />
          <div className="oferta-texto">
            <h2>{t.ofertaTitulo}</h2>
            <ul className="lista-certa">
              {t.ofertaLista.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="premium">
              <h3><Icone nome="estrela" />{t.premiumTitulo}</h3>
              <p>{t.premiumTexto}</p>
            </div>
            <Lojas textos={textos.lojas} local="home_oferta" />
          </div>
        </div>
      </section>

      <section className="duvidas" id="duvidas">
        <div className="miolo duvidas-grade">
          <div>
            <h2>{t.duvidasTitulo}</h2>
            <p className="guia">
              {t.duvidasAntes}
              <Link href={`${prefixo}/pvt-france`}>{t.duvidasLink}</Link>
              {t.duvidasDepois}
            </p>
          </div>
          <Perguntas nome="inicio" lista={t.perguntas} />
        </div>
      </section>

      <Cenas prefixo={prefixo} textos={textos.cenas} docs={juntarDocumentos(textos.documentos)} />
    </>
  );
}
