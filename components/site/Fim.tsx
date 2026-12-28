import Link from "next/link";
import type { Textos } from "@/dictionaries/pt-BR";
import Cidade from "./Cidade";
import Icone from "./Icone";
import Lojas from "./Lojas";

type Props = { prefixo: string; t: Textos };

/** La fin, commune à toutes les pages : dernier appel et pied de page. */
export default function Fim({ prefixo, t }: Props) {
  return (
    <section className="fim" id="fim">
      <div className="fim-palco">
        <Cidade className="fim-cidade" />
        <div className="miolo fim-texto">
          <h2>{t.fim.titulo}</h2>
          <Lojas textos={t.lojas} local="fin_de_page" />
        </div>
      </div>
      <footer className="rodape">
        <div className="miolo">
          <Icone nome="logo" className="rodape-logo" />
          <p>{t.fim.aviso}</p>
          <nav aria-label={t.nav.rodape}>
            <Link href={`${prefixo}/comment-ca-marche`}>{t.nav.como}</Link>
            <Link href={`${prefixo}/pvt-france`}>{t.nav.visto}</Link>
            <Link href={`${prefixo}/telecharger`}>{t.nav.baixar}</Link>
            <Link href={`${prefixo}/confidentialite`}>{t.nav.privacidade}</Link>
            <Link href={`${prefixo}/conditions`}>{t.nav.termos}</Link>
            <a href="mailto:support@veasy.pro">support@veasy.pro</a>
          </nav>
        </div>
      </footer>
    </section>
  );
}
