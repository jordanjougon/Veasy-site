// La table, le tampon qui frappe et le carnet qui se remplit.
// Mêmes durées et mêmes courbes que dans l'app (TamponOverlay, VeasyCarnet).
import { CARIMBADOR, INCLINA, tintaDe } from './desenhos';
import { alea, borne, preencher, todos, um } from './outils';

export function montarCarimbo({ t: textos, datas, docs: DOCS, estado, guardar, planejar, abrirFicha, carimboSvg, ouvir, sobre, vibrar, sinal }) {
  const t = textos.carimbo;
  const secao = um('#carimbo'), mesa = um('#mesa'), caderno = um('#caderno'), conta = um('#caderno-conta'), guia = um('#carimbo-guia');
  const antes = um('#pagina-antes'), depois = um('#pagina-depois'), inteiro = um('#caderno-inteiro');
  const DEITADA = 'perspective(850px) translateY(20px) rotateX(46deg) rotateZ(-5deg)', DE_PE = 'perspective(850px) translateY(0px) rotateX(0deg) rotateZ(-2deg)', EMBAIXO = 'perspective(850px) translateY(560px) rotateX(10deg) rotateZ(8deg)';
  const ALTO = 'translateY(-34px) rotate(-5deg)', BATIDA = 'translateY(26px) rotate(-2deg)';

  let atual = null, ocupado = false, virada = 0, tempo = 1, livro, folhas = [], pecas = {};
  const pronto = doc => estado.carimbos.includes(doc.n);
  const paginaDe = doc => { const i = DOCS.indexOf(doc); return i < 4 ? 1 : i < 12 ? 2 : 3; };
  const dorme = ms => new Promise(ok => setTimeout(ok, sobre.matches ? 0 : ms * tempo));
  const mover = (el, quadros, dura, easing = 'ease-out', delay = 0) => el.animate(quadros, { duration: sobre.matches ? 1 : dura * tempo, delay: sobre.matches ? 0 : delay * tempo, easing, fill: 'both' });
  const limpar = (...els) => els.forEach(el => el.getAnimations().forEach(a => a.cancel()));

  // ── A mesa ──
  const r = alea(77);
  mesa.innerHTML = `<div class="mesa-sombra"></div><div class="mesa-onda"></div>
    <div class="mesa-folha"><b></b><i style="width:92%"></i><i></i><i style="width:78%"></i><div class="marca-tinta"></div></div>
    ${Array.from({ length: 10 }, () => { const q = 4 + r() * 6; return `<span class="mesa-gota" style="width:${q}px;height:${q}px"></span>`; }).join('')}
    <div class="mesa-outil espera">${CARIMBADOR}</div>
    <button class="mesa-toque" type="button" id="bater"></button>`;
  pecas = { folha: um('.mesa-folha', mesa), titulo: um('.mesa-folha b', mesa), marca: um('.marca-tinta', mesa), onda: um('.mesa-onda', mesa), sombra: um('.mesa-sombra', mesa), outil: um('.mesa-outil', mesa), toque: um('.mesa-toque', mesa), gotas: todos('.mesa-gota', mesa) };

  /** Põe na mesa o próximo documento da lista. */
  function servir(primeira = false) {
    if (sinal.aborted) return;
    atual = DOCS.find(d => !pronto(d));
    const acabou = !atual;
    mesa.hidden = acabou; um('#caderno-fim').hidden = !acabou;
    secao.classList.toggle('completo', acabou);
    inteiro.textContent = acabou ? t.recomecar : t.inteiro;
    if (acabou) { guia.textContent = t.completo; return; }
    guia.textContent = estado.carimbos.length ? t.mais : t.primeiro;
    pecas.titulo.textContent = atual.nome;
    pecas.toque.setAttribute('aria-label', preencher(t.carimbar, { doc: atual.nome }));
    pecas.marca.innerHTML = carimboSvg(atual);
    um('.sola-tinta', mesa).setAttribute('fill', tintaDe(atual));
    limpar(pecas.folha, pecas.outil, pecas.marca);
    if (!primeira) {
      mover(pecas.folha, [{ transform: EMBAIXO, opacity: 0 }, { transform: DEITADA, opacity: 1 }], 460, 'cubic-bezier(.2,.8,.3,1)');
      mover(pecas.outil, [{ transform: 'translateY(-420px) rotate(14deg)', opacity: 0 }, { transform: ALTO, opacity: 1 }], 420, 'cubic-bezier(.2,.8,.3,1)', 160);
    }
    pecas.outil.classList.add('espera');
  }

  async function bater() {
    if (ocupado || !atual) return;
    ocupado = true;
    const doc = atual, tinta = tintaDe(doc);
    pecas.outil.classList.remove('espera');
    limpar(pecas.folha, pecas.outil);
    await mover(pecas.outil, [{ transform: ALTO }, { transform: 'translateY(-60px) rotate(-7deg)', offset: 0.55, easing: 'cubic-bezier(.6,0,1,.8)' }, { transform: BATIDA }], 270, 'ease-out').finished;

    // O golpe: a folha treme, a tinta salta
    vibrar(24);
    mover(pecas.marca, [{ opacity: 1 }, { opacity: 1 }], 1);
    mover(mesa, [{ transform: 'none' }, { transform: 'translate(5px,3px)' }, { transform: 'translate(-4px,1px)' }, { transform: 'translate(2px,0)' }, { transform: 'none' }], 260);
    mover(pecas.outil.firstElementChild, [{ transform: 'scale(1.07,.93)' }, { transform: 'scale(.98,1.02)' }, { transform: 'none' }], 240).finished.then(a => a.cancel());
    mover(pecas.onda, [{ transform: 'scale(.6)', opacity: 0.95 }, { transform: 'scale(2.1)', opacity: 0 }], 480);
    pecas.gotas.forEach((gota, i) => {
      const a = (i / 10) * 6.28 + 0.3, d = 74 + (i * 37) % 52;
      gota.style.background = tinta;
      mover(gota, [{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d * 0.6 - 20}px)`, opacity: 1, offset: 0.6 }, { transform: `translate(${Math.cos(a) * d * 1.15}px,${Math.sin(a) * d * 0.6 + 14}px) scale(.3)`, opacity: 0 }], 520);
    });
    mover(pecas.outil, [{ transform: BATIDA, opacity: 1 }, { transform: 'translateY(-420px) rotate(12deg)', opacity: 0 }], 380, 'cubic-bezier(.5,-.2,.8,.4)', 170);
    if (virada !== paginaDe(doc)) abrirEm(paginaDe(doc));
    await mover(pecas.folha, [{ transform: DEITADA }, { transform: DE_PE }], 620, 'cubic-bezier(.3,1.5,.5,1)', 290).finished;
    await dorme(tempo === 1 ? 520 : 300);

    // O carimbo voa até o lugar dele no caderno
    const casa = um(`[data-casa="${doc.n}"]`, caderno), base = secao.getBoundingClientRect();
    const de = pecas.marca.getBoundingClientRect(), ate = casa.getBoundingClientRect();
    const voando = document.createElement('div');
    voando.className = 'voando';
    voando.innerHTML = carimboSvg(doc);
    voando.style.cssText = `left:${de.left + de.width / 2 - base.left - 79}px;top:${de.top + de.height / 2 - base.top - 79}px`;
    secao.append(voando);
    limpar(pecas.marca);
    mover(pecas.folha, [{ transform: DE_PE, opacity: 1 }, { transform: 'perspective(850px) translateY(60px) rotateX(20deg) rotateZ(-6deg)', opacity: 0 }], 360, 'ease-in');
    const dx = ate.left + ate.width / 2 - (de.left + de.width / 2), dy = ate.top + ate.height / 2 - (de.top + de.height / 2), giro = INCLINA[DOCS.indexOf(doc) % 4];
    await mover(voando, [{ transform: 'rotate(-13deg)' }, { transform: `translate(${dx * 0.42}px,${dy * 0.42 - 90}px) rotate(4deg) scale(1.12)`, offset: 0.45 }, { transform: `translate(${dx}px,${dy}px) rotate(${giro}deg) scale(${Math.min(ate.width, ate.height) / 158})` }], 720, 'cubic-bezier(.45,.05,.45,1)').finished;
    voando.remove();
    vibrar(10);
    estado.carimbos.push(doc.n); guardar();
    pintarCasa(doc, true); contar();
    tempo = 0.62;
    ocupado = false;
    servir();
  }

  // ── O caderno ── três folhas: capa, documentos 1 a 8, documentos 9 a 14
  const casa = doc => `<button class="casa" type="button" data-casa="${doc.n}"></button>`;
  const pagina = (de, ate) => `<div class="papelzinho casas">${DOCS.slice(de, ate).map(casa).join('')}${ate > 14 ? `<p class="boa-viagem">${t.boaViagem}</p>` : ''}</div>`;
  function montar() {
    caderno.innerHTML = `<div class="caderno-sombra"></div><div class="livro">
      <div class="lado fixo"><div class="capa-couro"><svg aria-hidden="true" style="width:74px;height:28px"><use href="#i-logo"/></svg></div></div>
      ${[[`<div class="capa-couro"><svg aria-hidden="true"><use href="#i-aviao"/></svg><span>${t.capa}</span><small>${t.rota}</small></div>`, '<div class="papelzinho identidade" id="identidade"></div>'], [pagina(0, 4), pagina(4, 8)], [pagina(8, 12), pagina(12, 16)]]
        .map(([frente, verso]) => `<div class="pagina"><div class="lado">${frente}</div><div class="lado verso">${verso}</div></div>`).join('')}</div>`;
    livro = um('.livro', caderno); folhas = todos('.pagina', caderno);
    DOCS.forEach(d => pintarCasa(d));
    ouvir(caderno, 'click', e => {
      const b = e.target.closest('.casa');
      if (b) abrirFicha(DOCS.find(d => d.n === +b.dataset.casa));
      else if (virada === 0) abrirEm(1);
    });
  }
  function pintarCasa(doc, nova = false) {
    const b = um(`[data-casa="${doc.n}"]`, caderno), sim = pronto(doc), giro = INCLINA[DOCS.indexOf(doc) % 4];
    b.className = `casa${sim ? ' pronta' : ''}${nova ? ' nova' : ''}`;
    b.innerHTML = carimboSvg(doc, !sim) + (sim ? '' : `<span>${doc.nome}</span>`);
    b.firstElementChild.style.rotate = `${sim ? giro : giro / 2}deg`;
    b.setAttribute('aria-label', preencher(sim ? t.casaPronta : t.casaVazia, { doc: doc.nome }));
  }
  function identificar() {
    const { consulta, partida } = planejar(estado.mes), faltam = 14 - estado.carimbos.length;
    um('#identidade', caderno).innerHTML = `<div>${t.dono}<b>${t.voce}</b></div><div>${t.partida}<b>${partida}</b></div><div>${t.consulta}<b>${preencher(t.porVolta, { mes: datas.mes(consulta) })}</b></div><div><b>${!faltam ? t.todos : faltam === 1 ? t.falta1 : preencher(t.faltam, { n: faltam })}</b></div>`;
  }
  function contar() {
    const n = estado.carimbos.length;
    conta.textContent = preencher(t.conta, { n });
    identificar();
  }
  function abrirEm(n) {
    virada = borne(n, 0, 3);
    livro.style.transform = `rotateX(18deg) translateX(${virada === 0 ? -25 : 0}%)`;
    folhas.forEach((f, i) => {
      const virou = i < virada;
      f.style.transform = `rotateY(${virou ? -180 : 0}deg) translateZ(${virou ? -(i + 1) * 0.8 : (3 - i) * 0.8}px)`;
      f.style.zIndex = virou ? i + 1 : 5 - i;
      // Só a página visível recebe o toque e o foco
      const [frente, verso] = f.children;
      frente.inert = i !== virada; verso.inert = i !== virada - 1;
    });
    antes.disabled = virada === 0; depois.disabled = virada === 3;
  }
  function medir() {
    const largo = um('.caderno-lado').clientWidth, p = Math.min(largo / 2, largo > 460 ? 240 : 186);
    Object.assign(caderno.style, { width: `${p * 2}px`, height: `${p * 1.4}px` });
    caderno.classList.toggle('grande', p > 200);
  }

  async function completar() {
    if (ocupado) return;
    if (!atual) { // recomeçar
      estado.carimbos = []; guardar(); DOCS.forEach(d => pintarCasa(d)); contar(); abrirEm(0); tempo = 1; servir(); return;
    }
    ocupado = true;
    for (const doc of DOCS) {
      if (pronto(doc)) continue;
      if (virada !== paginaDe(doc)) { abrirEm(paginaDe(doc)); await dorme(900); }
      estado.carimbos.push(doc.n);
      pintarCasa(doc, true); contar();
      await dorme(210);
    }
    guardar();
    ocupado = false;
    servir();
  }

  montar(); medir(); contar();
  abrirEm(estado.carimbos.length ? paginaDe(DOCS.find(d => !pronto(d)) ?? DOCS[13]) : 0);
  servir(true);
  ouvir(pecas.toque, 'click', bater);
  ouvir(antes, 'click', () => abrirEm(virada - 1));
  ouvir(depois, 'click', () => abrirEm(virada + 1));
  ouvir(inteiro, 'click', completar);
  ouvir(document, 'mes', identificar);
  ouvir(window, 'resize', medir);
}
