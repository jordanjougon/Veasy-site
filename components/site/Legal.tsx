type Secao = { titre: string; textes: string[] };

export const Paragrafos = ({ textos }: { textos: string[] }) => textos.map((x) => <p key={x}>{x}</p>);

export const SecaoLegal = ({ secao }: { secao: Secao }) => (
  <section>
    <h2>{secao.titre}</h2>
    <Paragrafos textos={secao.textes} />
  </section>
);
