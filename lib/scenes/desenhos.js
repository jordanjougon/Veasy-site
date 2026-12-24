// Les tampons : même forme et même encre que dans l'app, pour chaque document (components/VeasyTampon.tsx).
import { MOTIVOS } from './motifs';
import { alea } from './outils';

export const INCLINA = [-9, 7, 5, -12];
const TINTAS = ['#00707F', '#D9482A', '#25408F', '#2F7A4D'];
export const tintaDe = doc => TINTAS[(doc.n * 3 + (doc.n >> 2)) % 4];
const GASTO = (() => {
  const r = alea(90210);
  return Array.from({ length: 110 }, () => {
    const [x, y, q] = [r() * 120, r() * 120, 0.2 + r() * 0.45].map(n => +n.toFixed(2));
    return `M${(x - q).toFixed(2)} ${y}a${q} ${q} 0 1 0 ${2 * q} 0a${q} ${q} 0 1 0 ${-2 * q} 0`;
  }).join('');
})();
const ajustar = (texto, corpo, largura) => Math.min(corpo, largura / (texto.length * 0.71));
function emLinhas(palavra) {
  if (palavra.length <= 13) return [palavra];
  const meio = palavra.length / 2;
  const corte = [...palavra].reduce((melhor, c, i) => c === ' ' && (melhor < 0 || Math.abs(i - meio) < Math.abs(melhor - meio)) ? i : melhor, -1);
  return corte < 0 ? [palavra] : [palavra.slice(0, corte), palavra.slice(corte + 1)];
}

export const motivoSvg = (motivo, classe = '') => {
  const [lado, d] = MOTIVOS[motivo];
  return `<svg class="${classe}" viewBox="0 0 ${lado} ${lado}" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;
};

/** `pronto` et `data` sont les mots gravés sur le tampon, dans la langue de la page. */
export function criarCarimbos({ pronto, data }) {
  let chave = 0;
  /** Le tampon d'un document, ou sa place en pointillés. */
  function carimboSvg(doc, vazio = false) {
    const [lado, d] = MOTIVOS[doc.motif], forma = doc.n % 4, tinta = tintaDe(doc);
    if (vazio) {
      const traco = 'stroke="#8FAEB3" fill="none" stroke-width="2.5" stroke-dasharray="8 6" stroke-linecap="round" stroke-linejoin="round"';
      const contorno = [`<circle cx="60" cy="60" r="55" ${traco}/>`, `<rect x="6" y="18" width="108" height="84" rx="12" ${traco}/>`, `<ellipse cx="60" cy="60" rx="57" ry="50" ${traco}/>`, `<path d="M33 8h54l27 52-27 52H33L6 60z" ${traco}/>`][forma];
      return `<svg viewBox="0 0 120 120" aria-hidden="true">${contorno}<path transform="translate(39 39) scale(${42 / lado})" d="${d}" fill="#8FAEB3"/></svg>`;
    }
    const linha = (texto, y, corpo, largura) => `<text x="60" y="${y}" font-size="${ajustar(texto, corpo, largura).toFixed(2)}" text-anchor="middle">${texto}</text>`;
    const figura = (y, tam = 26) => `<path transform="translate(${60 - tam / 2} ${y}) scale(${tam / lado})" d="${d}"/>`;
    const nome = doc.nome.toUpperCase(), k = `c${++chave}`;
    let dentro;
    if (forma === 0) {
      dentro = `<path id="${k}a" d="M16 60a44 44 0 0 1 88 0" fill="none"/><path id="${k}b" d="M10 60a50 50 0 0 0 100 0" fill="none"/>
        <g fill="none" stroke="${tinta}"><circle cx="60" cy="60" r="55" stroke-width="4"/><circle cx="60" cy="60" r="38" stroke-width="1.6"/></g>
        <text font-size="${ajustar(nome, 10.5, 124).toFixed(2)}" text-anchor="middle"><textPath href="#${k}a" startOffset="50%">${nome}</textPath></text>
        <text font-size="8.5" text-anchor="middle"><textPath href="#${k}b" startOffset="50%">VEASY · ${data}</textPath></text>
        ${figura(33)}${linha(pronto, 77, 15, 60)}`;
    } else {
      const linhas = emLinhas(nome), duas = linhas.length > 1;
      const borda = [null,
        '<rect x="6" y="18" width="108" height="84" rx="12" stroke-width="4"/><rect x="12" y="24" width="96" height="72" rx="7" stroke-width="1.6"/>',
        '<ellipse cx="60" cy="60" rx="57" ry="50" stroke-width="4"/><ellipse cx="60" cy="60" rx="50" ry="43" stroke-width="1.6"/>',
        '<path d="M33 8h54l27 52-27 52H33L6 60z" stroke-width="4"/><path d="M36.5 15h47l23 45-23 45h-47l-23-45z" stroke-width="1.6"/>'][forma];
      const base = (forma === 2 ? 82 : duas ? 86 : 83) + (forma === 2 && duas ? 2 : 0);
      dentro = `<g fill="none" stroke="${tinta}" stroke-linejoin="round">${borda}</g>${figura(duas ? 28 : 30, duas ? 22 : 26)}
        ${linhas.map((l, i) => linha(l, (duas ? 62 : 69) + i * 10.5, 10.5, 84)).join('')}${linha(`${pronto} · ${data}`, base, 7.5, forma === 2 ? 72 : 84)}`;
    }
    return `<svg viewBox="0 0 120 120" aria-hidden="true"><g fill="${tinta}" font-family="inherit" font-weight="800">${dentro}</g><path d="${GASTO}" fill="#fff"/></svg>`;
  }
  return carimboSvg;
}

/** Le tampon à main de l'app (components/intro/TamponEncreur.tsx). */
export const CARIMBADOR = `<svg width="132" height="176" viewBox="0 0 132 176" aria-hidden="true">
  <defs>
    <linearGradient id="cabo"><stop offset="0" stop-color="#00525E"/><stop offset=".32" stop-color="#0A93A6"/><stop offset=".46" stop-color="#7FD3DC"/><stop offset=".62" stop-color="#007889"/><stop offset="1" stop-color="#003F49"/></linearGradient>
    <linearGradient id="anel"><stop offset="0" stop-color="#8A6410"/><stop offset=".4" stop-color="#FFE6A6"/><stop offset=".6" stop-color="#D7A52C"/><stop offset="1" stop-color="#7A560A"/></linearGradient>
    <linearGradient id="sola"><stop offset="0" stop-color="#062F37"/><stop offset=".4" stop-color="#1A6A77"/><stop offset="1" stop-color="#04252B"/></linearGradient>
  </defs>
  <path d="M66 3c22 0 35 14 35 32 0 16-12 24-17 36-4 10-4 22-4 30H52c0-8 0-20-4-30-5-12-17-20-17-36C31 17 44 3 66 3z" fill="url(#cabo)"/>
  <ellipse cx="54" cy="24" rx="9" ry="14" fill="#fff" opacity=".28" transform="rotate(18 54 24)"/>
  <rect x="46" y="98" width="40" height="11" rx="4" fill="url(#anel)"/>
  <path d="M40 109h52c5 10 24 13 27 26v17H13v-17c3-13 22-16 27-26z" fill="url(#sola)"/>
  <path d="M13 136h106" stroke="#fff" stroke-opacity=".2"/><rect x="10" y="150" width="112" height="13" rx="4" fill="#0A3A43"/>
  <rect class="sola-tinta" x="15" y="162" width="102" height="10" rx="3" fill="#D9482A"/></svg>`;
