// La carte du rendez-vous et les écrans de l'app, refaits en HTML.
// Les écrans suivent la version disponible dans les stores (voir lib/app-version.ts).
import { APP_1_8 } from '@/lib/app-version';
import { INCLINA, motivoSvg } from './desenhos';
import { icone, preencher, todos, um } from './outils';
import { telas171 } from './telas-1.7.1';

const comClasse = (svg, classe) => svg.replace('<svg', `<svg class="${classe}"`);

/** La date de l'exemple : le rendez-vous estimé, ramené à un jour ouvré. */
function diaDaConsulta({ planejar, estado }) {
  const d = new Date(planejar(estado.mes).consulta);
  while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
  return d;
}

export function cartaoHtml(ctx) {
  const { t, datas } = ctx, c = t.cartao, d = diaDaConsulta(ctx);
  return `<div class="face"><div class="face-alto">
      <b>${c.titulo}</b>
      <div class="rota"><div><b>BR</b><span>${t.globo[0]}</span></div><i>${icone('aviao')}</i><div><b>FR</b><span>${t.globo[1]}</span></div></div>
      <div class="campo"><span>${c.nome}</span><b>João Silva</b></div>
      <div class="campo"><span>${c.local}</span><b>${c.consulado}</b></div>
    </div><div class="face-baixo">
      <div class="quando"><div><span>${datas.semana(d)}</span><b>${datas.dia(d)}</b></div><div><span>${c.hora}</span><b>${datas.hora}</b></div></div>
      <p>${c.nota}</p>
    </div></div>
    <div class="face verso"><div class="face-alto"><b>${c.levar}</b><ul>${c.lista.map(l => `<li>${l}</li>`).join('')}</ul></div><div class="face-baixo">${c.chegue}</div></div>`;
}

/** Les écrans de la 1.8.0, prêts pour sa sortie. */
function telas18(ctx) {
  const { t: textos, docs, datas, estado, planejar, carimboSvg } = ctx, t = textos.tel;
  const [passaporte, identidade, carta] = docs;
  const abas = aqui => `<div class="t-abas">${['casa', 'pasta', 'calendario', 'pessoa'].map((i, k) => `<span${k === aqui ? ' class="aqui"' : ''}>${icone(i)}${t.abas[k]}</span>`).join('')}</div>`;
  const linha = (doc, nota) => `<li>${motivoSvg(doc.motif)}<div><b>${doc.nome}</b>${nota ? `<small>${nota}</small>` : ''}</div>${icone('seta')}</li>`;
  const plano = () => planejar(estado.mes);
  return {
    inicio: () => `<div class="foto"></div><div class="ola"><b>${t.ola}</b><span>${t.programa}</span></div>
      <div class="t-carta"><header><div><small>${t.fazerEtapa}</small><b>${passaporte.nome}</b></div><span class="t-icone">${motivoSvg('monde')}</span></header>
        <p>${t.nada}</p><span class="t-botao">${t.comecar}</span><div><p>${t.desbloquear}</p><div class="t-barra" style="margin-top:8px"></div></div></div>
      <div class="t-atalhos"><span>${icone('calendario')}${preencher(t.partidaMes, { mes: datas.mesCurtoAno(plano().partidaEm) })}</span><span>${icone('estrela')}Veasy Premium</span><span>${icone('certo')}${t.minhaElegibilidade}</span></div>
      <div class="t-grupo">${t.fazerAgora}<span>5</span></div>
      <ul class="t-lista">${linha(passaporte, t.desbloqueia)}${linha(identidade, t.desbloqueia)}${linha(carta)}</ul>${abas(0)}`,
    documento: () => `<div class="t-titulo">${passaporte.nome}</div><p class="t-texto">${t.passaporteTexto}</p>
      <div class="t-carta" style="margin-top:22px"><header><div><small>${t.verificar}</small><b>${t.pontos}</b></div><span class="t-icone">${motivoSvg('monde')}</span></header>
        <ul class="t-pontos">${passaporte.pontos.map((p, i) => `<li class="${i < 2 ? 'sim' : ''}">${p}</li>`).join('')}</ul><span class="t-botao">${t.verifiquei}</span></div>
      <div class="t-carta" style="margin-top:14px"><p><b style="display:block;color:var(--tinta)">${t.saber}</b>${passaporte.dica}</p></div>${abas(1)}`,
    caderno: () => `<div class="t-titulo">${t.caderno}</div><p class="t-texto">${t.cadernoTexto}</p>
      <div class="t-caderno">${docs.slice(0, 8).map((d, i) => `<span style="rotate:${INCLINA[i % 4]}deg">${carimboSvg(d, i > 3)}</span>`).join('')}</div>
      <div class="t-carta" style="margin-top:22px"><p><b style="display:block;color:var(--tinta);font-size:18px">${t.faltam10}</b>${preencher(t.partidaPrevista, plano())}</p></div>${abas(1)}`,
    planejamento: () => {
      const { linhas, consulta, partida } = plano(), depois = linhas.filter(l => !l.doc.libre).slice(0, 5);
      return `<div class="t-titulo">${t.planejamento}</div><p class="t-texto">${preencher(t.partidaEm, { partida })}</p>
        <div class="t-carta" style="margin-top:20px"><header><div><small>${t.noConsulado}</small><b>${preencher(t.porVolta, { mes: datas.mes(consulta) })}</b></div><span class="t-icone">${icone('calendario')}</span></header><p>${t.estimativa}</p></div>
        <div class="t-grupo">${t.maisPerto}<span>9</span></div>
        <ul class="t-lista">${depois.map(l => linha(l.doc, l.agora ? t.fazerAgora : preencher(t.desde, { data: datas.dia(l.data) }))).join('')}</ul>${abas(2)}`;
    },
    consulta: () => `<div class="t-titulo">${t.anotada}</div><p class="t-texto">${t.toque}</p>
      <div style="display:grid;place-items:center;margin-top:26px"><div class="cartao">${cartaoHtml(ctx)}</div></div>
      <ul class="t-lista" style="margin-top:22px"><li>${icone('sino')}<div><b>${t.lembretes}</b><small>${t.lembretesTexto}</small></div>${comClasse(icone('certo'), 'feito')}</li></ul>`,
  };
}

/** Remplit chaque `[data-telefone]` : un seul écran, ou « passeio » pour la visite. */
export function montarTelefones(ctx) {
  const { ouvir, t } = ctx, lugares = todos('[data-telefone]');
  if (!lugares.length) return;
  const telas = APP_1_8 ? telas18(ctx) : telas171(ctx);
  const tela = nome => `<div class="tela ${APP_1_8 ? '' : 'v17'}" data-de="${nome}"><div class="hora">9:41</div>${telas[nome]()}</div>`;
  const artigos = todos('.passeio-textos article');

  // La visite : l'écran suit le texte qui est au milieu de la fenêtre
  function mostrar() {
    if (!artigos.length) return;
    const meio = innerHeight * (innerWidth < 900 ? 0.82 : 0.6);
    const lido = artigos.filter(a => a.getBoundingClientRect().top < meio).at(-1) ?? artigos[0];
    todos('.passeio .tela').forEach(el => el.classList.toggle('ativa', el.dataset.de === lido.dataset.tela));
  }
  function pintar() {
    for (const lugar of lugares) {
      const nomes = lugar.dataset.telefone === 'passeio' ? artigos.map(a => a.dataset.tela) : [lugar.dataset.telefone];
      lugar.innerHTML = `<div class="telefone" role="img" aria-label="${t.tel.aria}"><div class="ecra" aria-hidden="true">${nomes.map(tela).join('')}</div></div>`;
    }
    mostrar();
  }
  pintar();
  ouvir(document, 'mes', pintar);
  if (artigos.length) { ouvir(window, 'scroll', mostrar, { passive: true }); ouvir(window, 'resize', mostrar); }
}

/** La carte grandeur nature de l'accueil, qui se retourne. */
export function montarCartao(ctx) {
  const { ouvir, t } = ctx, cartao = um('#cartao'), botao = um('#virar');
  const pintar = () => { cartao.innerHTML = cartaoHtml(ctx); };
  const virar = () => { botao.textContent = cartao.classList.toggle('virado') ? t.cartao.frente : t.cartao.virar; };
  pintar();
  ouvir(document, 'mes', pintar);
  ouvir(botao, 'click', virar);
  ouvir(cartao, 'click', virar);
}

