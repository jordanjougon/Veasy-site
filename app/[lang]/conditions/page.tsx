import type { Metadata } from "next";
import { Paragrafos, SecaoLegal } from "@/components/site/Legal";
import type { Locale } from "@/lib/getDictionary";
// Le même texte est dans l'app (locales/*.json, clé « legal ») : changer les deux.
import legal from "@/lib/legal.json";
import { metadados } from "@/lib/site";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const { titre } = legal[lang].conditions;
  return metadados(lang, "/conditions", { title: `${titre} | Veasy`, description: `${titre}, Veasy.` });
}

export default async function Conditions({ params }: Props) {
  const { lang } = await params;
  const { maj, conditions: t } = legal[lang];

  return (
    <article className="legal">
      <h1>{t.titre}</h1>
      <p>{maj}</p>
      <Paragrafos textos={t.avant} />
      <SecaoLegal secao={t.paiement} />
      <Paragrafos textos={t.apres} />
    </article>
  );
}
