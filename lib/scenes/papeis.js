// Les 14 documents flottent puis rentrent dans la pochette, un par un au défilement.
// Toucher un papier le range aussi.
import { motivoSvg } from './desenhos';
import { alea, borne, doux, mel, preencher, todos, um } from './outils';

export function montarPapeis({ t, docs, animar, acordar, ouvir, sobre, vibrar }) {
  const secao = um('#documentos'), palco = um('.papeis-palco'), campo = um('#papeis'), texto = um('.papeis-texto');
  const conta = um('#papeis-conta'), botao = um('#juntar'), pe = um('.papeis-pe');
  const FOCO = 900, VOO = 0.95;

  campo.innerHTML = `<div class="pasta-fundo"><svg viewBox="0 0 220 150" preserveAspectRatio="none" aria-hidden="true"><path d="M14 0h62c6 0 9 3 12 8l5 9h113c8 0 14 6 14 14v105c0 8-6 14-14 14H14c-8 0-14-6-14-14V14C0 6 6 0 14 0z" fill="#005F6C"/></svg></div>
    ${docs.map((d, i) => `<div class="papel" data-i="${i}">${motivoSvg(d.motif)}${d.nome}</div>`).join('')}
    <div class="pasta-frente"><b>${t.dossie}</b></div>`;
  const fundo = um('.pasta-fundo', campo), frente = um('.pasta-frente', campo);

  const r = alea(2027);
  const papeis = todos('.papel', campo).map((el, i) => ({
    el, i, x: 0, y: 0, z: -210 + r() * 230, rx: -18 + r() * 36, ry: -28 + r() * 56, rz: -13 + r() * 26, fase: r() * 6.28,
    k: 0, espera: 0, vai: false, dentro: false, caido: 0,
  }));

  let W = 0, H = 0, e = 1, pasta = { x: 0, topo: 0, l: 0, h: 0 }, golpe = 0, fechada = 0, rato = null, solto = { x: 0, y: 0 };

  function medir() {
    W = palco.clientWidth; H = palco.clientHeight;
    const grande = W >= 900;
    e = grande ? borne(H / 860, 0.72, 1.08) : borne(Math.min(W / 390, H / 800) * 0.76, 0.54, 1);
    const alto = texto.offsetTop + texto.offsetHeight;
    const l = grande ? 270 * e : borne(W * 0.52, 170, 260), h = l * 0.62;
    pasta = { x: W / 2, l, h, topo: pe.offsetTop - h - (grande ? 34 : 22) };
    const filas = grande ? [5, 4, 5] : [4, 3, 4, 3], [y0, y1] = [alto + (grande ? 70 : 52) * e + 20, pasta.topo - (grande ? 20 : 34) * e];
    let n = 0;
    filas.forEach((qtd, fila) => {
      for (let j = 0; j < qtd; j++, n++) {
        const p = papeis[n], sobra = 0.5;
        p.x = W * mel(grande ? 0.05 : 0.02, grande ? 0.95 : 0.98, (j + sobra) / qtd) + Math.cos(p.fase * 3) * W * 0.018;
        p.y = mel(y0, y1, filas.length === 1 ? 0 : fila / (filas.length - 1)) + Math.sin(p.fase * 5) * 12;
        // No computador, o texto ocupa o canto esquerdo: a primeira fila começa mais baixo ali
        if (grande && fila === 0 && p.x < W * 0.5) p.y += 34;
      }
    });
    Object.assign(fundo.style, { width: `${l}px`, height: `${h}px` });
    um('svg', fundo).style.cssText = 'width:100%;height:100%';
    Object.assign(frente.style, { width: `${l}px`, height: `${h * 0.82}px` });
  }

  function guardar1(p, espera = 0) {
    if (p.vai) return;
    p.vai = true; p.k = 0; p.espera = espera;
    acordar();
  }
  function espalhar() {
    for (const p of papeis) Object.assign(p, { vai: false, dentro: false, k: 0 });
    fechada = 0;
    contar(); acordar();
  }
  function contar() {
    const n = papeis.filter(p => p.dentro).length;
    conta.innerHTML = preencher(t.pastaConta, { n });
    botao.textContent = n === 14 ? t.espalhar : t.juntar;
  }

  function quadro(t, dt) {
    if (!W) return false;
    const calmo = sobre.matches;
    if (!calmo) {
      // A rolagem guarda os papéis na ordem do planejamento
      const q = (scrollY - secao.offsetTop) / (secao.offsetHeight - H);
      papeis.forEach((p, i) => { if (q > 0.14 + i * 0.05) guardar1(p); });
    }
    for (const eixo of ['x', 'y']) solto[eixo] += ((rato?.[eixo] ?? 0) - solto[eixo]) * (1 - Math.exp(-dt * 4));
    golpe *= Math.exp(-dt * 9);
    const cheia = papeis.every(p => p.dentro);
    fechada += ((cheia ? 1 : 0) - fechada) * (calmo ? 1 : 1 - Math.exp(-dt * 7));

    // Cheia, a pasta se fecha e sobe para o meio
    const sobe = doux(fechada), maior = mel(1, W >= 900 ? 1.5 : 1.42, sobe);
    const l = pasta.l * maior, h = pasta.h * maior;
    const topoP = mel(pasta.topo, (texto.offsetTop + texto.offsetHeight + pe.offsetTop - h) / 2, sobe) + (calmo ? 0 : sobe * Math.sin(t * 0.9) * 5);
    for (const p of papeis) {
      const s = calmo ? 0 : 1, d = FOCO / (FOCO - p.z);
      let x = W / 2 + (p.x - W / 2) * mel(1, d, 0.35) + s * Math.sin(t * 0.5 + p.fase) * 7 - solto.x * (p.z + 260) * 0.09;
      let y = p.y + s * Math.cos(t * 0.62 + p.fase * 2) * 9 - solto.y * (p.z + 260) * 0.05;
      let rx = p.rx + s * Math.sin(t * 0.7 + p.fase) * 9, ry = p.ry + s * Math.cos(t * 0.52 + p.fase * 1.3) * 15, rz = p.rz + s * Math.sin(t * 0.4 + p.fase) * 4;
      let esc = e * d, camada = 10 + Math.round((p.z + 210) / 10);
      if (p.vai) {
        if (p.espera > 0) p.espera -= dt; else if (p.k < 1) p.k = calmo ? 1 : Math.min(1, p.k + dt / VOO);
        const fx = pasta.x + ((p.i * 7) % 5 - 2) * l * 0.045, dentroRz = ((p.i * 3) % 5 - 2) * 2.4, escF = (l * 0.4) / 116;
        const cima = topoP - 146 * escF * 0.62, baixo = topoP + h * 0.36 + ((p.i * 5) % 4) * 4 + fechada * h * 0.09;
        const u = doux(borne(p.k / 0.62)), v = borne((p.k - 0.62) / 0.38) ** 2;
        x = mel(x, fx, u); y = mel(y, cima, u) - Math.sin(Math.PI * u) * 46 * (1 - v) ;
        y = mel(y, baixo, v);
        rx = mel(rx, 0, u); ry = mel(ry, 0, u); rz = mel(rz, dentroRz, u); esc = mel(esc, escF, u);
        camada = p.k >= 0.62 ? 2 : 60;
        if (p.k >= 1 && !p.dentro) { p.dentro = true; golpe = 1; contar(); if (papeis.every(q => q.dentro)) vibrar(12); }
      }
      if (p.camada !== camada) { p.camada = camada; p.el.style.zIndex = camada; }
      p.cx = x; p.cy = y;
      p.el.style.transform = `translate3d(${x - 58}px,${y - 73}px,0) perspective(${FOCO}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${esc})`;
    }
    const pulo = golpe * 5;
    fundo.style.transform = `translate3d(${pasta.x - l / 2}px,${topoP + pulo}px,0) scale(${maior})`;
    frente.style.transform = `translate3d(${pasta.x - l / 2}px,${topoP + h * 0.18 + pulo}px,0) scale(${maior}) translate(50%,100%) perspective(700px) rotateX(${mel(-24, 0, fechada) - golpe * 9}deg) translate(-50%,-100%)`;
    return !calmo;
  }

  // Um toque no papel, ou o mouse que passa por cima, já o guarda
  ouvir(campo, 'click', ev => { const el = ev.target.closest('.papel'); if (el) { guardar1(papeis[el.dataset.i]); acordar(); } });
  ouvir(palco, 'pointermove', ev => {
    if (ev.pointerType !== 'mouse') return;
    const q = palco.getBoundingClientRect(), x = ev.clientX - q.left, y = ev.clientY - q.top;
    rato = { x: x / W - 0.5, y: y / H - 0.5 };
    const perto = papeis.filter(p => !p.vai).map(p => [Math.hypot(p.cx - x, p.cy - y), p]).sort((a, b) => a[0] - b[0])[0];
    if (perto && perto[0] < 58 * e) guardar1(perto[1]);
  });
  ouvir(botao, 'click', () => {
    if (papeis.every(p => p.dentro)) return espalhar();
    let n = 0;
    for (const p of papeis) if (!p.vai) guardar1(p, n++ * 0.07);
  });

  medir();
  animar(palco, quadro);
  ouvir(window, 'resize', () => { if (palco.clientWidth !== W || Math.abs(palco.clientHeight - H) > 4) { medir(); acordar(); } });
}
