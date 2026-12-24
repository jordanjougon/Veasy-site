"use client";

import { useEffect, useRef } from "react";
import { pintarCidade } from "@/lib/scenes/voo";

/** Paris à l'aube, en décor fixe. */
export default function Cidade({ className }: { className: string }) {
  const lugar = useRef<HTMLDivElement>(null);
  useEffect(() => pintarCidade(lugar.current), []);
  return <div className={className} aria-hidden="true" ref={lugar} />;
}
