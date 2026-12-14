// Schreibanlässe: je ein Teilaspekt, bewusst andere Situationen als in den Vorschlägen zur Leistungsmessung.
// Kein Mustertext. Jede Aufgabe führt in vier Schritten zum Text (siehe js/views/schreiben.js):
//   points  Leitpunkte. Je Punkt: de (Text), ok (grobe Inhaltsprüfung, nur Hinweis),
//           words (Wortschatz-Hilfe, Stufe 1) und phrases (Redemittel, werden einzeln aufgedeckt).
//   frame   optionale Redemittel für Anfang und Schluss (Brief, Nachricht).
//   lupe    Textlupe zum Verbessern, passend zur Aufgabe: { label, find, need, tip, ex }.
//   check   Selbstcheck „Sprache“ vor dem Abschließen.
//   persons Erwartete Person für die Prüfung „Person und Bezug“ (js/satzcheck.js, checkPersons):
//           { mode: 'third' } = Text über eine andere Person, { address: true } = Text spricht jemanden mit tú an.

// ---------- Wortlisten für Textlupe und Inhaltsprüfung ----------
// W(…) findet ganze Wörter auch mit Akzenten (ohne Lookbehind, damit ältere Safari-Versionen laufen).
const W = (alts) => new RegExp(`(^|[^\\p{L}])(${alts})(?=[^\\p{L}]|$)`, 'giu');

/** Verschiedene Treffer eines W-Musters, z. B. ['muy', 'un poco'] */
export function distinct(re, text, key = (s) => s) {
  const seen = new Map();
  for (const m of text.matchAll(re)) {
    const s = m[2].toLowerCase();
    const k = key(s);
    if (!seen.has(k)) seen.set(k, s);
  }
  return [...seen.values()];
}

const ADJ = W([
  '(?:simp[aá]tic|antip[aá]tic|alt|baj|guap|fe|t[ií]mid|divertid|aburrid|seri|estrict|tranquil|ruidos|modern|antigu|bonit|peque[ñn]|delgad|rubi|moren|list|maj|pesad|abiert|perezos|nuev|viej|limpi|suci|famos|precios|tont|cari[ñn]os|creativ)(?:o|a|os|as)',
  'deportistas?', 'inteligentes?', 'interesantes?', 'grandes?', 'alegres?', 'amables?', 'sociables?', 'responsables?',
  'agradables?', 'incre[ií]bles?', 'horribles?', 'j[oó]ven(?:es)?', 'mayor(?:es)?', 'menor(?:es)?', 'genial(?:es)?',
  'especial(?:es)?', 'fatal', 'guay', 'trabajador(?:a|as|es)?',
].join('|'));
const adjKey = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/(as|os|es|a|o|s)$/, '');
const CONN = W('y|pero|tambi[eé]n|adem[aá]s|porque|por eso|cuando|primero|luego|despu[eé]s|al final|entonces|sin embargo');
const INTENS = W('muy|bastante|un poco|demasiado|s[uú]per|tan');
const FREQ = W('siempre|casi siempre|normalmente|a menudo|a veces|de vez en cuando|casi nunca|nunca|todos los d[ií]as|cada d[ií]a|los fines de semana|los (?:lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bados|domingos)');
const PLACE = W('cerca de|lejos de|al lado de|enfrente de|delante de|detr[aá]s de|en el centro|en el norte|en el sur|en el este|en el oeste|a la izquierda|a la derecha|entre');
const TIME = W('el (?:lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)|ma[ñn]ana|pasado ma[ñn]ana|por la ma[ñn]ana|por la tarde|por la noche|a las \\d+|a la una|el fin de semana|la semana que viene');
const QUANT = W('mucho|mucha|muchos|muchas|poco|poca|pocos|pocas|bastantes');
const QUESTION = /¿[^?¿]{2,}\?/g;

const adj = (t) => distinct(ADJ, t, adjKey);
const conn = (t) => distinct(CONN, t);
const questions = (t) => (t.match(QUESTION) || []).map((q) => q.length > 28 ? q.slice(0, 26) + '…?' : q);

// Bausteine für die Textlupe (find liefert die gefundenen Wörter)
const L = {
  conn: (need = 3) => ({ label: 'Sätze verbinden', find: conn, need,
    tip: `Verbinde deine Sätze mit mindestens ${need} verschiedenen Verbindungswörtern.`, ex: ['y', 'pero', 'también', 'además', 'porque', 'por eso'] }),
  adj: (need, who = 'Personen') => ({ label: 'Adjektive', find: adj, need,
    tip: `Beschreib ${who} genauer: mindestens ${need} verschiedene Adjektive. Achte auf die Endung (-o/-a, -os/-as).`,
    ex: ['simpático/-a', 'divertido/-a', 'tranquilo/-a', 'inteligente', 'un poco tímido/-a'] }),
  intens: () => ({ label: 'Genauer sagen, wie sehr', find: (t) => distinct(INTENS, t), need: 1,
    tip: 'Mach deine Beschreibung genauer mit muy, bastante oder un poco.', ex: ['muy simpática', 'bastante grande', 'un poco estricto'] }),
  question: (ex) => ({ label: 'Eine Frage an deine Leserin oder deinen Leser', find: questions, need: 1,
    tip: 'Ende mit einer Frage. So wird dein Text persönlicher und lädt zum Antworten ein. Denk an ¿ … ?', ex }),
  freq: (need = 2) => ({ label: 'Wie oft?', find: (t) => distinct(FREQ, t), need,
    tip: `Sag, wie oft ihr etwas macht: mindestens ${need} Häufigkeitsangaben.`, ex: ['siempre', 'normalmente', 'a veces', 'nunca', 'los fines de semana'] }),
};

// TODO: Schreibaufgaben für den WPS-Kurs eintragen, sobald Themen feststehen.
// Format je Aufgabe: { id, can, title, de, min, situation, points:[{de, ok, words, phrases}], frame?, lupe:[...], check:[...] }
export const TASKS = [
];

export const taskById = (id) => TASKS.find((t) => t.id === id);

/** Satzanfänge: Hinweis, wenn drei oder mehr Sätze mit demselben Wort beginnen (gilt für alle Aufgaben). */
export function sameStarts(text) {
  const firsts = text.split(/[.!?¡¿\n]+/).map((s) => (s.trim().match(/^[\p{L}]+/u) || [''])[0].toLowerCase()).filter(Boolean);
  const count = {};
  firsts.forEach((f) => { count[f] = (count[f] || 0) + 1; });
  return Object.entries(count).filter(([, n]) => n >= 3).map(([f]) => f);
}

// TODO: Typische Fehler für den WPS-Kurs ergänzen (dient nur als Nachschlageliste; Schritt 4 prüft über js/satzcheck.js).
export const FEHLER = [
];
