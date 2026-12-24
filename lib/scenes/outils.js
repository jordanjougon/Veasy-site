// Petites fonctions communes à toutes les scènes.
export const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mel = (a, b, k) => a + (b - a) * k;
export const pas = (a, b, v) => { const t = borne((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const doux = k => (k < 0.5 ? 4 * k ** 3 : 1 - ((-2 * k + 2) ** 3) / 2);
/** Hasard toujours identique pour une même graine : le décor ne change pas d'une visite à l'autre. */
export const alea = graine => { let g = graine; return () => (g = (g * 16807) % 2147483647) / 2147483647; };
export const um = (seletor, dentro = document) => dentro.querySelector(seletor);
export const todos = (seletor, dentro = document) => [...dentro.querySelectorAll(seletor)];
export const icone = nome => `<svg aria-hidden="true"><use href="#i-${nome}"/></svg>`;
/** « Falta {n} » + { n: 3 } → « Falta 3 » */
export const preencher = (texto, valores) => texto.replace(/\{(\w+)\}/g, (_, k) => valores[k]);
