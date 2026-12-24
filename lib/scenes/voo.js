// L'ouverture : la cabine, le store du hublot, Paris à l'aube, les nuages.
// C'est l'introduction de l'app (components/intro), pilotée par le défilement.
import { alea, borne, doux, mel, pas, todos, um } from './outils';

const IMG = '/images/site/';

// Uma imagem recortada e o lugar dela na tela original, de 780 × 600
const CIDADE = { l: 780, h: 600, torre: 424 };
const CALQUES = {
  loin:  { src: 'ville-loin',         x: 0,   y: 295, l: 780, h: 305, p: 0.12, espelhos: [1] },
  toits: { src: 'ville-toits',        x: 0,   y: 405, l: 780, h: 195, p: 0.3,  espelhos: [-1, 1] },
  tour:  { src: 'ville-tour',         x: 166, y: 53,  l: 525, h: 462, p: 0.5,  espelhos: [] },
  avant: { src: 'ville-premier-plan', x: 0,   y: 436, l: 780, h: 624, p: 1,    espelhos: [-1, 1] },
};
const BRILHOS = [['eclats-1', 387, 154, 70, 345], ['eclats-2', 386, 186, 58, 257], ['eclats-3', 395, 251, 49, 165]];
const NUVENS  = [['nuage-1', 242, 107], ['nuage-2', 250, 118], ['nuage-3', 272, 99]];

/** As imagens de um plano da cidade, na escala `e`. Os lados são espelhados para cobrir telas largas. */
function pintarPlano(nome, e, largo) {
  const c = CALQUES[nome];
  const img = (src, x, y, l, h, extra = '') => `<img src="${IMG}${src}.webp" alt="" style="left:${x * e}px;top:${y * e}px;width:${l * e + 0.6}px;height:${h * e}px;${extra}">`;
  let html = img(c.src, c.x, c.y, c.l, c.h);
  if (largo) for (const lado of c.espelhos) html += img(c.src, lado * CIDADE.l, c.y, c.l, c.h, 'transform:scaleX(-1)');
  if (nome === 'tour') html += BRILHOS.map(([src, x, y, l, h], i) => img(src, x, y, l, h, `animation-delay:${-i * 0.87}s`).replace('<img', '<img class="eclat"')).join('');
  return html;
}

export function montarVoo({ animar, acordar, ouvir, sobre, vibrar }) {
  const raiz = um('#voo'), palco = um('.palco', raiz), capa = um('.capa', raiz), lugar = um('.lugar', raiz), puxar = um('#puxar');
  const planos = Object.fromEntries(todos('.plano', raiz).map(el => [el.dataset.calque, el]));
  const sol = um('.sol', raiz), jour = um('.jour', raiz), penumbra = um('.penumbra', raiz), lentas = um('.lentas', raiz);
  const cabine = um('.cabine', raiz), janelas = um('.janelas', raiz), paredes = todos('.parede', raiz);
  const definicao = um('.definicao', raiz), regras = um('.regras', raiz), bilhete = um('#bilhete');

  const REPOUSO = 0.5, ABERTA = 0.93, SOZINHA = 0.64;
  let W = 0, H = 0, u = 1, grande = false, hublots = [], sA = 1, sB = 1, sMax = 1, dpr = 1;
  let marcos = {}, y = 0, persiana = REPOUSO, aberta = false, abertura = null, rato = { x: 0, y: 0 }, vista = { x: 0, y: 0 };

  const fixo = document.createElement('div');
  um('.mares', raiz).innerHTML = [1, 2, 3].map(i => `<img src="${IMG}mer-${i}.webp" alt="">`).join('');
  const mares = todos('.mares img', raiz);
  const veu = Object.assign(fixo, { className: 'veu' });
  veu.style.cssText = 'position:absolute;inset:35% 0 0;opacity:0;background:linear-gradient(rgba(220,241,242,0),#dcf1f2 78%)';
  um('.mares', raiz).append(veu);

  // As nuvens que a câmera atravessa: vêm do fundo, crescem e passam ao lado
  const tropa = (() => {
    const r = alea(64);
    return Array.from({ length: 15 }, (_, i) => {
      const angulo = r() * 6.28, distancia = 120 + r() * 190;
      return { x: Math.cos(angulo) * distancia, y: Math.sin(angulo) * distancia * 1.25, inicio: i / 15, espelho: r() < 0.5 ? -1 : 1, img: NUVENS[i % 3] };
    });
  })();
  um('.passagem', raiz).innerHTML = tropa.map(n => `<img src="${IMG}${n.img[0]}.webp" alt="" width="${n.img[1]}" height="${n.img[2]}" style="opacity:0">`).join('');
  const passagem = todos('.passagem img', raiz);

  // ── A parede ── furada por um ou mais hublots, à noite ou com luz
  function contorno({ x, y: cy, w, h }, mais = 0) {
    const l = w + mais, t = h + mais, r = l * 0.46;
    return `M${x - l / 2 + r} ${cy - t / 2}h${l - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${t - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - l}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - t}a${r} ${r} 0 0 1 ${r} ${-r}z`;
  }
  function pintarParede(tela, comLuz) {
    tela.width = Math.round(W * dpr); tela.height = Math.round(H * dpr);
    const c = tela.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const linear = (x0, y0, x1, y1, cores) => { const g = c.createLinearGradient(x0, y0, x1, y1); cores.forEach(([o, cor]) => g.addColorStop(o, cor)); return g; };
    const radial = (x, cy, r, cores) => { const g = c.createRadialGradient(x, cy, 0, x, cy, r); cores.forEach(([o, cor]) => g.addColorStop(o, cor)); return g; };
    const furos = hublots.map(h => contorno(h)).join('');
    const muro  = new Path2D(`M0 0H${W}V${H}H0z${furos}`);
    const [p]   = hublots, t = borne(p.h / 300, 0.45, 1.3);

    c.fillStyle = linear(0, 0, W, H, [[0, '#F3F7F5'], [0.5, '#E3EBE8'], [1, '#C5D4D2']]);
    c.fill(muro, 'evenodd');

    // Juntas dos painéis e dobra da parede
    c.lineWidth = 1.4;
    const juntas = grande
      ? [p.x - p.w / 2 - 70 * t, ...hublots.slice(1).map((h, i) => (h.x + hublots[i].x) / 2)]
      : [14 * u, W - 14 * u];
    for (const x of juntas) {
      const curva = grande ? 0 : (x < W / 2 ? -12 : 12) * u;
      for (const [dx, cor] of [[0, '#B4C6C4'], [1.6, '#FFFFFF']]) {
        c.strokeStyle = cor; c.beginPath(); c.moveTo(x + dx, -40); c.quadraticCurveTo(x + curva + dx, p.y, x + dx, H + 10); c.stroke();
      }
    }
    if (grande) {
      const dobra = p.y + p.h / 2 + 74 * t;
      for (const [dy, cor] of [[0, '#A9BEBD'], [1.8, '#FFFFFF']]) { c.strokeStyle = cor; c.beginPath(); c.moveTo(-20, dobra + dy); c.quadraticCurveTo(W / 2, dobra + 16 + dy, W + 20, dobra + dy); c.stroke(); }
    }
    const sombra = Math.min(170 * u, H * 0.34);
    c.fillStyle = linear(0, 0, 0, sombra, [[0, 'rgba(125,150,152,.5)'], [0.5, 'rgba(125,150,152,.16)'], [1, 'rgba(125,150,152,0)']]);
    c.fill(new Path2D(`M0 0H${W}V${sombra}H0z${furos}`), 'evenodd');

    // As molduras
    for (const h of hublots) {
      const [x0, y0, x1, y1] = [h.x - h.w / 2 - 37 * t, h.y - h.h / 2 - 37 * t, h.x + h.w / 2, h.y + h.h / 2 + 37 * t];
      c.save();
      c.shadowColor = 'rgba(40,70,74,.35)'; c.shadowBlur = 26 * t * dpr; c.shadowOffsetY = 8 * t * dpr;
      c.fillStyle = linear(x0, y0, x1, y1, [[0, '#FFFFFF'], [0.55, '#DFE8E5'], [1, '#A9BFBE']]);
      c.fill(new Path2D(contorno(h, 74 * t) + contorno(h, 28 * t)), 'evenodd');
      c.restore();
      c.strokeStyle = 'rgba(148,173,173,.6)'; c.lineWidth = 1; c.stroke(new Path2D(contorno(h, 74 * t)));
      c.fillStyle = linear(x0, y0, h.x, y1, [[0, '#8FA9A9'], [0.5, '#D3DFDC'], [1, '#FFFFFF']]);
      c.fill(new Path2D(contorno(h, 30 * t) + contorno(h)), 'evenodd');
      c.strokeStyle = '#5C7E81'; c.lineWidth = 2; c.stroke(new Path2D(contorno(h)));
    }

    if (comLuz) {
      for (const [i, h] of hublots.entries()) {
        c.globalAlpha = i ? 0.45 : 0.85;
        c.fillStyle = radial(h.x, h.y, h.h * 1.12, [[0.3, 'rgba(255,217,163,.95)'], [0.62, 'rgba(255,230,196,.35)'], [1, 'rgba(255,230,196,0)']]);
        c.fill(muro, 'evenodd');
      }
      c.globalAlpha = 0.32;
      const base = p.y + p.h / 2, claro = new Path2D(`M${p.x - p.w * 0.42} ${base + 60 * t}H${p.x + p.w * 0.42}L${p.x + p.w * 0.2} ${base + 320 * t}H${p.x - p.w * 1.05}z`);
      c.fillStyle = linear(0, base, 0, base + 300 * t, [[0, 'rgba(255,224,176,.8)'], [1, 'rgba(255,224,176,0)']]);
      c.fill(claro);
    } else {
      c.globalAlpha = 0.86; c.fillStyle = '#04222A'; c.fill(muro, 'evenodd');
      // O amanhecer já entra por baixo da persiana e toca a moldura
      for (const [i, h] of hublots.entries()) {
        c.globalAlpha = i ? 0.35 : 1;
        c.globalCompositeOperation = 'lighter';
        c.fillStyle = radial(h.x, h.y + h.h * 0.34, h.h * 0.95, [[0, 'rgba(255,190,120,.42)'], [0.5, 'rgba(255,190,120,.13)'], [1, 'rgba(255,190,120,0)']]);
        c.fill(muro, 'evenodd');
        c.globalCompositeOperation = 'source-over';
        c.save();
        c.beginPath(); c.rect(0, h.y + h.h * 0.05, W, H); c.clip();
        c.strokeStyle = linear(0, h.y, 0, h.y + h.h / 2, [[0, 'rgba(255,215,154,0)'], [1, 'rgba(255,225,170,.95)']]); c.lineWidth = 2.6; c.stroke(new Path2D(contorno(h, 1)));
        c.restore();
      }
      c.globalAlpha = 1;
    }
    // O vidro
    for (const h of hublots) {
      c.globalAlpha = 1;
      c.save(); c.clip(new Path2D(contorno(h)));
      c.fillStyle = linear(0, h.y - h.h / 2, 0, h.y - h.h / 2 + 46 * t, [[0, `rgba(2,35,43,${comLuz ? 0.24 : 0.5})`], [1, 'rgba(2,35,43,0)']]);
      c.fillRect(h.x - h.w / 2, h.y - h.h / 2, h.w, 46 * t);
      if (!comLuz) {
        const faixa = (dx, larg, alfa) => { c.fillStyle = `rgba(255,255,255,${alfa})`; c.fill(new Path2D(`M${h.x + h.w * dx} ${h.y - h.h / 2}h${h.w * larg}l${-h.h * 0.53} ${h.h}h${-h.w * larg}z`)); };
        faixa(0.02, 0.2, 0.1); faixa(0.38, 0.07, 0.07);
      }
      c.restore();
    }
    c.globalAlpha = 1;
  }

  // ── Medidas ── refeitas quando a largura muda
  function medir() {
    W = palco.clientWidth; H = palco.clientHeight;
    grande = W >= 900; u = borne(W / 390, 1, 1.9); dpr = Math.min(devicePixelRatio || 1, 2);
    if (grande) {
      const h = Math.min(H * 0.62, 620), w = h * 0.7, esquerda = Math.max(24, (W - 1200) / 2);
      const x = Math.max(esquerda + 480 + w / 2 + 110, W * 0.61), passo = w + 74 * borne(h / 300, 0.45, 1.3) + 44;
      hublots = [{ x, y: H * 0.525, w, h }];
      for (let i = 1; x + passo * i - w / 2 < W + 40; i++) hublots.push({ x: x + passo * i, y: H * 0.525, w, h });
    } else {
      const alto = lugar.clientHeight, h = Math.min((alto - 18) / 1.2467, 460, W * 0.98), w = Math.min(h * 0.74, W - 130);
      hublots = [{ x: W / 2, y: lugar.offsetTop + alto / 2, w, h }];
    }
    const [p] = hublots;
    sA = (p.h * 1.02) / 547;
    // No celular, a torre começa logo abaixo do texto
    const texto = um('.definicao > div', raiz);
    sB = grande ? (H * 0.84) / 547 : borne((H - 84 - texto.offsetHeight - 12) / 547, W / 745, (H * 0.64) / 547);
    sMax = sB * 1.16;
    for (const [nome, el] of Object.entries(planos)) el.innerHTML = pintarPlano(nome, sMax, W > CIDADE.l * sB * 0.9);
    paredes.forEach((tela, i) => pintarParede(tela, i === 1));
    cabine.style.transformOrigin = `${p.x}px ${p.y}px`;
    janelas.innerHTML = hublots.map(h => `<div class="persiana" style="left:${h.x - h.w / 2 - 1}px;top:${h.y - h.h / 2 - 1}px;width:${h.w + 2}px;height:${h.h + 2}px"><div class="noite"></div><i style="scale:${borne(h.w / 260, 0.5, 1.2)}"></i></div>`).join('');
    Object.assign(puxar.style, { left: `${p.x - p.w / 2}px`, top: `${p.y - p.h / 2}px`, width: `${p.w}px`, height: `${p.h}px` });
    lentas.innerHTML = [0, 1, 2].map(i => {
      const [src, l, h] = NUVENS[i % 3], e = (0.34 + i * 0.08) * (grande ? 1.7 : 1);
      return `<img src="${IMG}${src}.webp" alt="" width="${l}" height="${h}" style="top:${p.y - p.h * (0.42 - i * 0.12)}px;opacity:${0.5 + 0.1 * i};--ex:${e};--ey:${e * 0.66};animation-duration:${(grande ? 150 : 74) - i * 14}s;animation-delay:${-i * 23 - 8}s">`;
    }).join('');
    mares.forEach((img, i) => {
      const e = ((330 + i * 30) / 210) * Math.min(u, 1.45), l = Math.max(860 + i * 60, W * 1.22 + i * 80);
      Object.assign(img.style, { width: `${l}px`, height: `${[197, 180, 180][i] * e}px` });
      img.lado = (W - l) / 2; img.desce = [13, 30, 30][i] * e;
    });
    sol.style.marginLeft = sol.style.marginTop = '-244px';
    const topo = raiz.offsetTop;
    marcos = {
      topo, folga: H * 0.16, chegada: H * 1.02,
      cola: definicao.offsetTop - parseFloat(getComputedStyle(um('.definicao > div', raiz)).top),
      sobe: definicao.offsetTop + definicao.offsetHeight - H * 0.86,
      nuvens: regras.offsetTop + H * 0.1,
      descoberta: regras.offsetTop + bilhete.offsetTop - H * 0.72,
      fim: raiz.offsetHeight - H * 1.75, acaba: raiz.offsetHeight - H * 1.02,
    };
  }

  function abrir() {
    if (aberta) return;
    aberta = true;
    abertura = { de: persiana, t: 0, dura: 0.95 * (1 - persiana) + 0.3 };
    raiz.classList.add('dia');
    acordar();
  }

  function quadro(t, dt) {
    const alvo = scrollY - marcos.topo;
    y = sobre.matches || Math.abs(alvo - y) > H * 1.6 ? alvo : y + (alvo - y) * (1 - Math.exp(-dt * 14));
    let vivo = Math.abs(alvo - y) > 0.3;
    for (const eixo of ['x', 'y']) {
      vista[eixo] += (rato[eixo] - vista[eixo]) * (1 - Math.exp(-dt * 5));
      if (Math.abs(rato[eixo] - vista[eixo]) > 0.002) vivo = true;
    }
    const [p] = hublots;

    // A persiana acompanha o dedo que rola; passado um ponto, termina sozinha
    if (!aberta) {
      // Parada, ela respira: dá vontade de levantar
      const folego = y < 4 ? Math.max(0, Math.sin(t * 1.5)) ** 6 * 0.055 : 0;
      if (!puxando) { persiana = REPOUSO + folego + Math.max(0, y) / p.h; vivo = true; }
      if (persiana > SOZINHA) abrir();
    }
    if (abertura) {
      abertura.t += dt;
      const k = borne(abertura.t / abertura.dura);
      persiana = mel(abertura.de, ABERTA, 1 - (1 - k) ** 3);
      if (k < 1) vivo = true;
    }
    [...janelas.children].forEach((el, i) => {
      const v = i ? (aberta ? mel(0.16, ABERTA, doux(borne(((abertura?.t ?? 9) - 0.12 * i) / 1.1))) : 0.16) : persiana;
      if (i && aberta && abertura.t < 1.4) vivo = true;
      el.style.transform = `translate3d(0,${-v * p.h}px,0)`;
    });

    const parado = sobre.matches;
    const a   = parado ? 0 : doux(borne((y - marcos.folga) / (marcos.chegada - marcos.folga)));
    const alt = parado ? 0 : doux(borne((y - marcos.sobe) / (marcos.nuvens + H * 0.55 - marcos.sobe)));
    const fim = parado ? 0 : borne((y - marcos.fim) / (marcos.acaba - marcos.fim));

    // A cabine se aproxima: passamos pelo hublot
    const escala = 1 + 4.6 * Math.max(1, 290 / p.h) * a ** 2, some = 1 - pas(0.5, 0.92, a);
    cabine.style.transform = `scale(${escala})`;
    cabine.style.opacity = some;
    cabine.style.visibility = some > 0.01 ? '' : 'hidden';
    const texto = 1 - pas(0.004, 0.13, a);
    capa.style.opacity = texto;
    capa.style.transform = `translate3d(0,${-60 * (1 - texto)}px,0)`;
    capa.style.visibility = texto > 0.01 ? '' : 'hidden';
    puxar.style.visibility = a > 0.02 ? 'hidden' : '';

    // Paris: os planos próximos se movem mais
    const chao = mel(p.y + p.h / 2 + p.h * 0.06, H + 6, a);
    const base = mel(sA, sB, a), centro = mel(p.x + p.h * 0.05, grande ? Math.max(p.x, W * 0.66) : W * 0.56, a);
    for (const [nome, el] of Object.entries(planos)) {
      const { p: f } = CALQUES[nome], e = base * (1 + a * f * 0.16);
      const tx = centro - CIDADE.torre * e - vista.x * (10 + 34 * f);
      const ty = chao - CIDADE.h * e + alt * H * (0.62 + f * 0.8) - vista.y * 10 * f;
      el.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${e / sMax})`;
      el.style.visibility = alt < 0.995 ? '' : 'hidden';
    }
    const solX = mel(centro + base * 70, W * (grande ? 0.74 : 0.77), alt), solY = mel(chao - base * 180, H * 0.46, alt);
    sol.style.transform = `translate3d(${solX}px,${solY}px,0) scale(${mel(0.62, 1.1, Math.max(a, alt)) * Math.min(u, 1.6) * (p.h < 300 && a < 0.5 ? mel(p.h / 300, 1, a * 2) : 1)})`;
    jour.style.opacity = pas(0.1, 0.8, alt);
    penumbra.style.opacity = pas(0.55, 1, a) * (1 - pas(0.05, 0.6, alt));
    // O texto só aparece quando chega ao seu lugar, no alto do céu
    if (!parado) definicao.firstElementChild.style.opacity = pas(marcos.cola - H * 0.1, marcos.cola + H * 0.06, y) * (1 - pas(marcos.sobe + H * 0.02, marcos.sobe + H * 0.2, y));
    lentas.style.opacity = 1 - pas(0, 0.25, a);
    lentas.style.visibility = a > 0.3 ? 'hidden' : '';

    // As nuvens
    const q = parado ? 0 : borne((y - marcos.sobe) / (marcos.acaba - marcos.sobe)), ritmo = Math.sin(Math.PI * q) ** 0.7 || 0;
    tropa.forEach((n, i) => {
      const img = passagem[i];
      if (ritmo < 0.01) { img.style.opacity = 0; return; }
      const z = (n.inicio + q * 3.4) % 1, d = 1.03 - z, k = 0.42 / d;
      img.style.opacity = Math.min(1, z * 4) * Math.min(1, d * 5) * Math.min(1, ritmo * 1.5);
      img.style.transform = `translate3d(${W / 2 + n.x * k * (W / 390) * (grande ? 0.62 : 1) - n.img[1] / 2}px,${H * 0.45 + n.y * k * (H / 800) - n.img[2] / 2}px,0) scale(${k * 1.5 * Math.min(u, 1.6) * n.espelho},${k * 1.5 * Math.min(u, 1.6)})`;
    });
    mares.forEach((img, i) => {
      const alto = mel(H + 60 + i * 40, H - 250 * Math.min(u, 1.3) + i * 78, alt) + img.desce - doux(fim) * H * (0.72 - i * 0.08);
      img.style.transform = `translate3d(${img.lado + Math.sin(y / H * 0.7 + i * 2) * 46 - vista.x * 20 * (i + 1)}px,${alto}px,0)`;
      img.style.visibility = alt > 0.01 ? '' : 'hidden';
    });
    veu.style.opacity = pas(0.12, 0.72, fim);

    if (!parado) bilhete.classList.toggle('dobrado', y < marcos.descoberta);
    // Le ton de l'en-tête suit le décor (voir components/site/Topo.tsx)
    const tom = a < 0.42 ? (aberta ? 'claro' : 'noite') : fim > 0.3 || y > marcos.descoberta + H * 0.72 - 66 ? 'solido' : 'noite';
    if (raiz.dataset.tom !== tom) { raiz.dataset.tom = tom; document.dispatchEvent(new Event('voo')); }
    return vivo;
  }

  // ── Puxar com o mouse; um toque também abre ──
  let puxando = null;
  ouvir(puxar, 'pointerdown', e => {
    if (e.pointerType !== 'mouse' || aberta) return;
    puxando = { y: e.clientY, de: persiana };
    puxar.setPointerCapture(e.pointerId);
  });
  ouvir(puxar, 'pointermove', e => {
    if (!puxando) return;
    persiana = borne(puxando.de + (puxando.y - e.clientY) / hublots[0].h, 0.06, ABERTA);
    acordar();
  });
  ouvir(puxar, 'pointerup', () => { puxando = null; acordar(); });
  ouvir(puxar, 'click', () => { vibrar(14); abrir(); });

  if (matchMedia('(hover: hover)').matches) ouvir(palco, 'pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    rato = { x: e.clientX / W - 0.5, y: e.clientY / H - 0.5 };
    acordar();
  });

  let ultima = 0;
  function iniciar() {
    ultima = innerWidth;
    medir();
    y = scrollY - marcos.topo;
    if (sobre.matches || y > H * 0.5) { aberta = true; abertura = { de: REPOUSO, t: 9, dura: 0.1 }; persiana = ABERTA; raiz.classList.add('dia'); }
    if (sobre.matches) bilhete.classList.remove('dobrado');
    animar(raiz, quadro);
    raiz.classList.add('pronto');
    ouvir(window, 'resize', () => { if (innerWidth !== ultima || Math.abs(palco.clientHeight - H) > 4) { ultima = innerWidth; if (raiz.offsetHeight) { medir(); acordar(); } } });
  }
  iniciar();
}

/** Paris à l'arrêt, pour le guide et le bas de page. Rend la fonction de nettoyage. */
export function pintarCidade(alvo) {
  function pintar() {
    const W = alvo.clientWidth, H = alvo.clientHeight;
    if (!W) return;
    const grande = W >= 900, e = (H * (grande ? 0.8 : 0.47)) / 547, centro = W * (grande ? 0.72 : 0.6);
    alvo.innerHTML = `<div class="cidade">${['sol', 'loin', 'toits', 'tour', 'avant'].map(nome => nome === 'sol'
      ? `<img src="${IMG}soleil.webp" alt="" width="488" height="488" style="left:${centro + 80 * e - 244}px;top:${H - 190 * e - 244}px;transform:scale(${1.1 * Math.max(1, e)})">`
      : `<div class="plano" data-p="${CALQUES[nome].p}" style="transform:translate3d(${centro - CIDADE.torre * e}px,${H - CIDADE.h * e + 40 * e * CALQUES[nome].p}px,0)">${pintarPlano(nome, e, W > CIDADE.l * e * 0.8)}</div>`).join('')}</div>`;
  }
  const olho = new ResizeObserver(pintar);
  olho.observe(alvo);
  return () => olho.disconnect();
}
