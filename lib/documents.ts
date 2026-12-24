/**
 * Les 14 documents du PVT Brésil → France, dans l'ordre du planning.
 * Délais : data/calendrier/BR-FR.ts de l'app. Les textes sont dans dictionaries/*.ts,
 * dans le même ordre.
 *
 * n       : place dans la liste de l'app, qui donne la forme et l'encre du tampon
 * jours   : à préparer tant de jours avant le rendez-vous
 * libre   : ne dépend pas de la date du rendez-vous
 * mois    : durée de validité
 */
export type DocumentInfo = {
  n: number;
  motif: string;
  jours: number;
  libre?: boolean;
  priorite?: boolean;
  mois?: number;
};

export const DOCUMENTS: DocumentInfo[] = [
  { n: 4, motif: "monde", jours: 90, libre: true, priorite: true },
  { n: 3, motif: "identite", jours: 90, libre: true, priorite: true },
  { n: 5, motif: "stylo", jours: 90, libre: true },
  { n: 6, motif: "identite", jours: 90, libre: true },
  { n: 13, motif: "monde", jours: 90, libre: true },
  { n: 12, motif: "liste", jours: 60, mois: 3 },
  { n: 11, motif: "sante", jours: 60, mois: 3 },
  { n: 7, motif: "euro", jours: 30, mois: 3 },
  { n: 8, motif: "avion", jours: 30, mois: 3 },
  { n: 2, motif: "lieu", jours: 30, mois: 3 },
  { n: 1, motif: "photo", jours: 21, mois: 6 },
  { n: 0, motif: "liste", jours: 14 },
  { n: 10, motif: "lieu", jours: 14 },
  { n: 9, motif: "bouclier", jours: 7 },
];
