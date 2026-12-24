type Props = { nome: string; className?: string };

export default function Icone({ nome, className }: Props) {
  return (
    <svg aria-hidden="true" className={className}>
      <use href={`#i-${nome}`} />
    </svg>
  );
}
