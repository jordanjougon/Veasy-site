import Icone from "./Icone";

type Props = { nome: string; lista: { p: string; r: string }[] };

export default function Perguntas({ nome, lista }: Props) {
  return (
    <div className="perguntas">
      {lista.map(({ p, r }) => (
        <details key={p} name={nome}>
          <summary>
            {p}
            <Icone nome="seta" />
          </summary>
          <p>{r}</p>
        </details>
      ))}
    </div>
  );
}
