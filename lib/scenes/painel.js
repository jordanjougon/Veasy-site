// Le panneau des départs qui calcule le planning.
// Chaque lettre est une palette qui tombe, comme dans l'app (components/intro/TableauDeparts.tsx).
import { LETRA } from './letra';
import { alea, borne, preencher, todos, um } from './outils';

export function montarPainel({ t, datas, docs, estado, guardar, hoje, planejar, abrirFicha, animar, acordar, ouvir, sobre }) {
  const LETRAS = " ABCDEFGHIJKLMNOPQRSTUVWXYZÁÂÃÀÇÉÊÈÍÎÏÓÔÕÚÛÙ0123456789-'";
  const CORES  = ['#FFF6E2', '#FFCB6B', '#A9D6DC'];
  const FILA = 44, PASSO = 0.105;
  const tela = um('#quadro-tela'), c = tela.getContext('2d'), quadroEl = um('#quadro'), topo = um('#quadro-topo'), lista = um('#quadro-linhas'), chips = um('#meses');

  let L = 0, cel = 18, alt = 27, dpr = 1, colunas = [], atlas = null, celas = [], relogio = 0, ligado = false;

  // ── O molde das letras ── cada uma desenhada uma vez, nas três cores
  function fundir() {
    const l = Math.round(cel * dpr), h = Math.round(alt * dpr), v = Math.max(1, Math.round(dpr));
    atlas = document.createElement('canvas');
    atlas.width = l * LETRAS.length; atlas.height = h * CORES.length;
    const a = atlas.getContext('2d');
    a.textAlign = 'center'; a.textBaseline = 'alphabetic';
    a.font = `800 ${Math.round(l * 0.94)}px ${LETRA}`;
    CORES.forEach((cor, j) => [...LETRAS].forEach((letra, i) => {
      const x = i * l, y = j * h, r = Math.max(2, l * 0.16);
      a.fillStyle = '#1A444F'; a.beginPath(); a.roundRect(x + v / 2, y, l - v, h / 2, [r, r, 0, 0]); a.fill();
      a.fillStyle = '#113640'; a.beginPath(); a.roundRect(x + v / 2, y + h / 2, l - v, h / 2, [0, 0, r, r]); a.fill();
      if (letra !== ' ') {
        const largo = a.measureText(letra).width, max = l - v * 3;
        a.save(); a.translate(x + l / 2, y + h * 0.5 + l * 0.335); if (largo > max) a.scale(max / largo, 1);
        a.fillStyle = cor; a.fillText(letra, 0, 0); a.restore();
      }
      a.fillStyle = 'rgba(3,24,30,.75)'; a.fillRect(x + v / 2, y + h / 2 - v / 2, l - v, v);
    }));
    atlas.l = l; atlas.h = h;
  }

  function medir() {
    L = tela.parentElement.clientWidth - parseFloat(getComputedStyle(quadroEl).paddingLeft) * 2;
    dpr = Math.min(devicePixelRatio || 1, 2);
    // Data, nome, validade: o que couber
    const cabe = L / 45 >= 17.5 ? 3 : L / 31.5 >= 17 ? 2 : 1;
    const n0 = Math.max(6, t.painel.agora.length), nome = n0 + (cabe === 3 ? 1 : 0.5);
    colunas = [{ de: 0, n: n0 }, { de: nome, n: cabe === 1 ? 12 : 25 }];
    if (cabe === 3) colunas.push({ de: nome + 26, n: 12 });
    const fim = colunas.at(-1);
    cel = Math.min(L / (fim.de + fim.n), 27); alt = Math.min(cel * 1.6, 36);
    tela.width = Math.round(L * dpr); tela.height = FILA * 14 * dpr;
    tela.style.height = `${FILA * 14}px`;
    topo.innerHTML = t.painel.colunas.slice(0, colunas.length).map((nome, i) => `<span style="width:${((colunas[i + 1]?.de ?? colunas[i].de + colunas[i].n) - colunas[i].de) * cel}px">${nome}</span>`).join('');
    lista.style.top = `${tela.offsetTop}px`;
    fundir();
  }

  /** As letras de uma linha do planejamento, com a cor de cada coluna. */
  function escrever({ doc, data, agora }) {
    const textos = [[agora ? t.painel.agora : datas.curta(data), agora ? 1 : 0], [colunas[1].n === 12 ? doc.curto : doc.nome.toUpperCase(), 0], [doc.mois ? preencher(t.painel.vale, { n: doc.mois }) : '', 2]];
    return colunas.flatMap((col, i) => [...textos[i][0].padEnd(col.n).slice(0, col.n)].map((letra, j) => ({ x: (col.de + j) * cel, g: Math.max(0, LETRAS.indexOf(letra)), cor: textos[i][1] })));
  }

  const r = alea(1907);
  function virar(direto = false) {
    const { linhas } = planejar(estado.mes);
    const novas = linhas.flatMap((linha, fila) => escrever(linha).map((alvo, i) => ({ ...alvo, fila, i })));
    const mesmas = celas.length === novas.length;
    celas = novas.map((nova, n) => {
      const antes = mesmas ? celas[n] : { g: 0, cor: 0 };
      if (direto || (antes.g === nova.g && antes.cor === nova.cor)) return { ...nova, seq: null };
      const meio = Array.from({ length: 1 + Math.floor(r() * 3) }, () => 1 + Math.floor(r() * 26));
      return { ...nova, seq: [antes.g, ...meio, nova.g], corAntes: antes.cor, inicio: relogio + nova.i * (colunas.length === 3 ? 0.024 : 0.042) + nova.fila * 0.05 };
    });
    lista.innerHTML = linhas.map(({ doc, data, agora }) => `<li style="height:${FILA}px"><button type="button" data-doc="${doc.n}"><span class="so-leitor">${preencher(agora ? t.painel.linhaAgora : t.painel.linhaDesde, { doc: doc.nome, data: datas.longa(data) })}</span></button></li>`).join('');
    desenhar(true);
    acordar();
  }

  function peca(g, cor, parte, x, y, l, h, escuro = 0) {
    const { l: al, h: ah } = atlas, metade = ah / 2;
    c.drawImage(atlas, g * al, cor * ah + (parte ? metade : 0), al, metade, x, y, l, h);
    if (escuro > 0.01) { c.fillStyle = `rgba(3,24,30,${escuro})`; c.fillRect(x + 0.5, y, l - 1, h); }
  }
  function desenhar(tudo) {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (tudo) c.clearRect(0, 0, L, FILA * 14);
    let vivo = false;
    for (const q of celas) {
      if (!q.seq && !tudo) continue;
      const x = q.x, y = q.fila * FILA + (FILA - alt) / 2, m = alt / 2;
      const pos = q.seq ? (relogio - q.inicio) / PASSO : 99;
      if (!q.seq || pos >= q.seq.length - 1) {
        q.seq = null;
        c.clearRect(x, y, cel, alt);
        peca(q.g, q.cor, 0, x, y, cel, m); peca(q.g, q.cor, 1, x, y + m, cel, m);
        continue;
      }
      vivo = true;
      if (pos < 0 && !tudo) continue;
      const n = Math.max(0, Math.floor(pos)), f = borne(pos - n), a = q.seq[n], b = q.seq[n + 1];
      const corA = n === 0 ? q.corAntes : q.cor;
      c.clearRect(x, y, cel, alt);
      peca(b, q.cor, 0, x, y, cel, m); peca(a, corA, 1, x, y + m, cel, m);
      if (f < 0.5) { const e = Math.cos(f * Math.PI); peca(a, corA, 0, x, y + m * (1 - e), cel, m * e, f * 1.1); }
      else { const e = Math.sin((f - 0.5) * Math.PI); peca(b, q.cor, 1, x, y + m, cel, m * e, (1 - f) * 0.9); }
    }
    return vivo;
  }

  function quadro(_, dt) {
    if (!L) return false;
    relogio += dt;
    if (!ligado) { ligado = true; virar(sobre.matches); }
    return desenhar(false);
  }

  function escolher(mes) {
    estado.mes = mes; guardar();
    todos('button', chips).forEach(b => { const sim = b.value === mes; b.setAttribute('aria-checked', sim); b.tabIndex = sim ? 0 : -1; });
    const { consulta, apertado, partida } = planejar(mes);
    um('#estimativa').innerHTML = preencher(apertado ? t.painel.apertado : t.painel.estimativa, { partida, mes: datas.mes(consulta) });
    if (ligado) virar(sobre.matches);
    document.dispatchEvent(new Event('mes'));
  }

  const opcoes = Array.from({ length: 12 }, (_, i) => new Date(hoje.getFullYear(), hoje.getMonth() + 2 + i, 1)).map(d => [`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`, d]);
  chips.innerHTML = opcoes.map(([v, d]) => `<button type="button" role="radio" value="${v}" id="mes-${v}">${datas.mesCurto(d)}<small>${d.getFullYear()}</small></button>`).join('');
  ouvir(chips, 'click', e => { const b = e.target.closest('button'); if (b) escolher(b.value); });
  ouvir(chips, 'keydown', e => {
    const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!passo) return;
    e.preventDefault();
    const bs = todos('button', chips), b = bs[(bs.indexOf(document.activeElement) + passo + bs.length) % bs.length];
    escolher(b.value); b.focus();
  });
  ouvir(lista, 'click', e => { const b = e.target.closest('button'); if (b) abrirFicha(docs.find(d => d.n === +b.dataset.doc)); });
  escolher(estado.mes);
  const b = um(`#mes-${estado.mes}`);
  chips.scrollLeft = b.offsetLeft - chips.clientWidth / 2 + b.offsetWidth / 2;
  medir();
  animar(quadroEl, quadro);
  let antes = innerWidth;
  ouvir(window, 'resize', () => { if (innerWidth !== antes) { antes = innerWidth; medir(); if (ligado) { celas = []; virar(true); } else acordar(); } });
  document.fonts.ready.then(() => { if (L) { fundir(); if (celas.length) desenhar(true); } });
}
