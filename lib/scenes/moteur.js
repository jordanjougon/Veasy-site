// Une seule boucle d'animation pour toutes les scènes, et seulement pour ce qui est à l'écran.
// `sinal` (AbortSignal) coupe tout quand la page est quittée.
export function criarMotor(sinal) {
  const sobre = matchMedia('(prefers-reduced-motion: reduce)');
  const cenas = new Map();
  let rodando = false, instante = 0, pedido = 0;

  const ouvir = (alvo, nome, fazer, opcoes) => alvo.addEventListener(nome, fazer, { ...opcoes, signal: sinal });
  const vibrar = ms => { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(ms); };

  function laco(agora) {
    const dt = Math.min(0.05, (agora - instante) / 1000);
    instante = agora;
    let vivo = false;
    for (const cena of cenas.values()) if (cena.visivel && cena.quadro(agora / 1000, dt) !== false) vivo = true;
    if (vivo && !sinal.aborted) pedido = requestAnimationFrame(laco); else rodando = false;
  }
  function acordar() {
    if (rodando || sinal.aborted) return;
    rodando = true;
    instante = performance.now();
    pedido = requestAnimationFrame(laco);
  }

  const olheiro = new IntersectionObserver(lista => {
    for (const { target, isIntersecting } of lista) { const cena = cenas.get(target); if (cena) cena.visivel = isIntersecting; }
    acordar();
  }, { rootMargin: '80px' });

  /** `quadro(t, dt)` renvoie false quand il n'y a plus rien à bouger. */
  function animar(el, quadro) {
    cenas.set(el, { quadro, visivel: false });
    // La première image sort tout de suite, même si le navigateur retarde les animations
    quadro(performance.now() / 1000, 0);
    olheiro.observe(el);
  }

  ouvir(window, 'scroll', acordar, { passive: true });
  sinal.addEventListener('abort', () => { cancelAnimationFrame(pedido); olheiro.disconnect(); cenas.clear(); }, { once: true });

  return { animar, acordar, ouvir, sobre, vibrar, sinal };
}
