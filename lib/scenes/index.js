// Monte les scènes de la page affichée. Tout s'arrête avec `sinal` quand on la quitte.
import { criarAgenda } from './agenda';
import { montarCarimbo } from './carimbo';
import { criarCarimbos } from './desenhos';
import { montarGlobo } from './globo';
import { criarMotor } from './moteur';
import { borne, um } from './outils';
import { montarPainel } from './painel';
import { montarPapeis } from './papeis';
import { montarCartao, montarTelefones } from './telefone';
import { montarTeste } from './teste';
import { montarVoo } from './voo';

const CHAVE = 'veasy-site';

/** Ce que la personne a fait sur la page. Reste sur son appareil. */
function lembrar(docs) {
  const estado = { idade: 24, respostas: [], passo: 0, mes: null, carimbos: [] };
  let salvo = {};
  try { salvo = JSON.parse(localStorage.getItem(CHAVE)) ?? {}; } catch { /* rien de gardé */ }
  if (Number.isInteger(salvo.idade)) estado.idade = borne(salvo.idade, 16, 40);
  if (Array.isArray(salvo.respostas)) estado.respostas = salvo.respostas.slice(0, 4).map(Boolean);
  if (Number.isInteger(salvo.passo)) estado.passo = borne(salvo.passo, 0, 5);
  if (/^\d{4}-(0[1-9]|1[0-2])$/.test(salvo.mes)) estado.mes = salvo.mes;
  if (Array.isArray(salvo.carimbos)) estado.carimbos = salvo.carimbos.filter(n => docs.some(d => d.n === n));
  const guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch { /* sans mémoire, tant pis */ } };
  return { estado, guardar };
}

/** Le mois affiché : celui choisi s'il est encore dans les douze proposés, sinon dans sept mois. */
function acertarMes(estado, hoje) {
  const nome = i => { const d = new Date(hoje.getFullYear(), hoje.getMonth() + i, 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; };
  if (!Array.from({ length: 12 }, (_, i) => nome(i + 2)).includes(estado.mes)) estado.mes = nome(7);
}

/**
 * @param {{ textos: import('@/dictionaries/pt-BR').Textos['cenas'], docs: import('@/lib/site').Documento[], sinal: AbortSignal, abrirFicha: (doc: import('@/lib/site').Documento, quando: { agora: boolean, data: string }) => void }} opcoes
 */
export function montarCenas({ textos, docs, sinal, abrirFicha }) {
  const agenda = criarAgenda(textos.datas, docs), { estado, guardar } = lembrar(docs);
  acertarMes(estado, agenda.hoje);
  const ctx = {
    ...criarMotor(sinal), ...agenda, t: textos, docs, estado, guardar,
    carimboSvg: criarCarimbos({ pronto: textos.carimbo.pronto, data: agenda.datas.carimbo }),
    abrirFicha: doc => {
      const { agora, data } = agenda.planejar(estado.mes).linhas.find(l => l.doc === doc);
      abrirFicha(doc, { agora, data: agenda.datas.longa(data) });
    },
  };
  if (um('#voo')) {
    montarVoo(ctx);
    const globo = montarGlobo(ctx);
    montarTeste({ ...ctx, globo });
    montarPapeis(ctx);
    montarPainel(ctx);
    montarCarimbo(ctx);
    montarCartao(ctx);
  }
  montarTelefones(ctx);
  return ctx;
}
