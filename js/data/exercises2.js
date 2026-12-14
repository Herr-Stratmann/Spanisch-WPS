// Weitere Aufgaben je Station, geordnet nach Paso (Lernschritt):
//   1 Entender  – erkennen und zuordnen
//   2 Practicar – Formen bilden, Sätze bauen
//   3 Aplicar   – im Zusammenhang anwenden: Lückentexte, Fehler verbessern, umformen
//   4 Producir  – eigene (Teil-)Sätze schreiben
// Typen:
//   match: { t:'match', q, pairs:[[links, rechts], …] }
//   order: { t:'order', w:'Wort|Wort|…', a:['Lösungssatz', …], de:'Bedeutung' }
//   cloze: { t:'cloze', title, text:'… {lösung|hinweis} …' }  (mehrere Lösungen mit / trennen)
//   fix:   { t:'fix', q:'fehlerhafter Satz', a:['korrigiert', …], e }
//   tr:    { t:'tr', q:'Ausgangssatz', how:'Anweisung', a:[…] }
//   write: { t:'write', q:'Schreibauftrag', need:[[regex, 'Hinweis'], …], min:Wörter, model:'Beispiel' }
//          (\\b in den Mustern wird als Wortgrenze mit Akzentbuchstaben gelesen, siehe needRe)

import { EX3 } from './exercises3.js';

// TODO: Aufgaben je Grammatikstation eintragen, sobald die Themen für WPS feststehen (Schlüssel = GRAMMAR-id aus topics.js).
export const EX2 = {
};

for (const [k, list] of Object.entries(EX3)) (EX2[k] ||= []).push(...list);

const B = '(?:(?<![\\p{L}\\p{N}])(?=[\\p{L}\\p{N}])|(?<=[\\p{L}\\p{N}])(?![\\p{L}\\p{N}]))';
/** Regex für write-Aufgaben: \\b berücksichtigt auch á, é, ñ … */
export const needRe = (src) => new RegExp(src.replaceAll('\\b', B), 'iu');
