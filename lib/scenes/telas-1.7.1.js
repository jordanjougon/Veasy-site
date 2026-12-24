// Les écrans de l'app 1.7.1, ceux que l'on trouve aujourd'hui dans les stores.
// Mots et disposition : app/(tabs)/*.tsx, verification-self-check.tsx et VeasyHomeHeroCard.tsx.
import { motivoSvg } from './desenhos';
import { icone, preencher } from './outils';

const FRANCA = '<svg class="v-bandeira" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M0 0h24v24H0z"/><path fill="#1f3f94" d="M0 0h8v24H0z"/><path fill="#e1000f" d="M16 0h8v24h-8z"/></svg>';

export function telas171({ t: textos, docs, datas, hoje, mais }) {
  const t = textos.tel, c = textos.cartao;
  const de = n => docs.find(d => d.n === n);
  const passaporte = de(4);
  const abas = aqui => `<div class="t-abas">${['casa', 'pasta', 'calendario', 'pessoa'].map((i, k) => `<span${k === aqui ? ' class="aqui"' : ''}>${icone(i)}${t.abas[k]}</span>`).join('')}</div>`;
  const linha = (doc, selo = '') => `<li><i>${motivoSvg(doc.motif)}</i><div><b>${doc.nome}</b>${selo}</div>${icone('seta')}</li>`;
  const feito = `<span class="v-selo">${t.concluido}</span>`;
  const vale = doc => (doc.mois ? `<small>≤ ${preencher(textos.ficha.meses, { n: doc.mois })}</small>` : '');

  // L'exemple : un rendez-vous dans deux mois, un jour ouvré
  const dia = mais(hoje, 58);
  while (dia.getDay() === 0 || dia.getDay() === 6) dia.setDate(dia.getDate() + 1);
  const quando = preencher(t.quando, { semana: datas.semana(dia), dia: datas.dia(dia), hora: datas.hora });
  const enviado = datas.dia(mais(hoje, -3));

  return {
    inicio: () => `<div class="v-topo"><b>${t.ola}</b><span>${t.sousTitulo}</span></div>
      <div class="v-foto">${FRANCA}<b>${t.programa}</b></div>
      <div class="v-aviso">${icone('info')}<span>${t.elegibilidade}</span>${icone('seta')}</div>
      <div class="v-carta"><span class="v-etapa">${t.etapa}</span>
        <div class="v-linha"><i class="v-pasta">${icone('pasta')}</i><div><b>${t.prepare}</b><p>${t.prepareTexto}</p></div></div>
        <div class="v-prioridade"><b>${t.prioritarios}</b><p><strong>1</strong> / <strong>2</strong> ${t.concluidos}</p><div class="t-barra" style="--p:50%"></div></div>
        <span class="v-botao">${t.continuar} →</span></div>${abas(0)}`,
    documento: () => `<div class="v-cabeca">${icone('seta')}<b>${t.verificacao}</b></div><div class="v-nome">${passaporte.nome}</div>
      <div class="v-dica">${t.verificacaoTexto}</div>
      ${passaporte.pontos.map((p, i) => `<div class="v-ponto"><div><i>${i + 1}</i><b>${p}</b></div><div class="v-escolha"><span class="${i < 2 ? 'sim' : ''}">${icone('certo')}${t.conforme}</span><span>${icone('fechar')}${t.naoConforme}</span></div></div>`).join('')}
      <div class="v-pe"><span class="v-botao">${t.validar}</span></div>`,
    dossie: () => {
      const envios = [[de(5), 'PDF', '184 KB'], [de(6), 'PDF', '212 KB', true], [de(2), 'JPG', '1,4 MB']];
      return `<div class="v-topo"><b>${textos.dossie}</b><span>${t.dossieTexto}</span></div>
        <div class="v-categorias"><span class="aqui">${icone('pasta')}<b>${t.tudo}</b><small>${preencher(t.arquivos, { n: 3 })}</small></span>${envios.slice(0, 2).map(([d]) => `<span>${motivoSvg(d.motif)}<b>${d.nome}</b></span>`).join('')}</div>
        ${envios.map(([d, tipo, peso, erro]) => `<div class="v-arquivo"><b>${d.nome}</b>${erro ? `<em>${t.corrigir}</em>` : ''}<div><i>${tipo}</i><span>${d.curto[0] + d.curto.slice(1).toLowerCase()}.${tipo.toLowerCase()}<small>${peso} · ${enviado}</small></span></div></div>`).join('')}${abas(1)}`;
    },
    planejamento: () => `<div class="v-topo"><b>${t.planejamento}</b></div>
      <div class="v-data"><small>${t.confirmado}</small><b>${t.agendada}</b><span>${quando}</span></div>
      <div class="v-grupo">${t.esteMes}</div><ul class="v-lista">${linha(de(12), vale(de(12)))}${linha(de(11), vale(de(11)))}</ul>
      <div class="v-grupo">${t.proximoMes}</div><ul class="v-lista">${linha(de(7), vale(de(7)))}${linha(de(2), feito)}</ul>${abas(2)}`,
    consulta: () => `<div class="v-topo"><b>${t.planejamento}</b></div>
      <div class="v-data"><small>${t.confirmado}</small><b>${t.agendada}</b><span>${quando}</span></div>
      <div class="v-endereco"><small>${t.endereco}</small><b>${c.consulado}</b><span>Av. Paulista, 1842, Bela Vista<br>São Paulo, SP</span></div>
      <div class="v-carta v-levar"><b>${t.levar}</b><ul>${c.lista.map((l, i) => `<li class="${i < 2 ? 'sim' : ''}">${l}</li>`).join('')}</ul></div>${abas(2)}`,
  };
}
