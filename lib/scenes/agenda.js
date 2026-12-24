// Les dates, dans la langue de la page, et le calcul du planning.
// Mêmes délais que l'app : data/calendrier/BR-FR.ts et lib/rappels/calcul.ts.
import { preencher } from './outils';

const CONSULTA_ANTES = 60, AVANCO = 14;
const mais = (d, dias) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + dias);

export function criarAgenda(t, docs) {
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  const dia = d => (d.getDate() === 1 ? t.primeiro : d.getDate());
  const mes = d => t.meses[d.getMonth()];
  const maiuscula = s => s[0].toUpperCase() + s.slice(1);

  const datas = {
    mes,
    semana: d => t.semana[d.getDay()],
    dia: d => preencher(t.dia, { d: dia(d), mes: mes(d) }),
    longa: d => preencher(t.longa, { d: dia(d), mes: mes(d), ano: d.getFullYear() }),
    curta: d => `${String(d.getDate()).padStart(2, '0')} ${t.curtos[d.getMonth()]}`,
    mesAno: d => preencher(t.mesAno, { mes: mes(d), ano: d.getFullYear() }),
    mesCurto: d => maiuscula(t.curtos[d.getMonth()].toLowerCase()),
    mesCurtoAno: d => preencher(t.mesCurto, { mes: t.curtos[d.getMonth()].toLowerCase(), ano: d.getFullYear() }),
    carimbo: preencher(t.carimbo, { d: hoje.getDate(), mes: t.curtos[hoje.getMonth()], ano: hoje.getFullYear() }),
    hora: t.hora,
  };

  /** Le planning d'un mois de départ ("2027-07"). Le rendez-vous est estimé 60 jours avant. */
  function planejar(quando) {
    const [ano, m] = quando.split('-').map(Number);
    const partida = new Date(ano, m - 1, 1), consulta = mais(partida, -CONSULTA_ANTES);
    const linhas = docs.map(doc => {
      const data = mais(consulta, -doc.jours);
      return { doc, data, agora: !!doc.libre || hoje >= mais(data, -AVANCO) };
    });
    linhas.sort((a, b) => b.agora - a.agora || !!b.doc.priorite - !!a.doc.priorite || b.doc.jours - a.doc.jours);
    return { consulta, apertado: consulta <= mais(hoje, AVANCO), partida: datas.mesAno(partida), partidaEm: partida, linhas };
  }

  return { hoje, datas, planejar, mais };
}
