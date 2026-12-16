// Schreibanlässe zu Unidad 1: Resumen (Präsens), Antes y ahora, Ferientag, Bericht über die Weihnachtsferien.
// Eigene Situationen, keine Nachbildung von Prüfungsaufgaben.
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

// ---------- Zeitformen für Textlupe und Inhaltsprüfung ----------
const NOT_PAST = new Set(['qué', 'café', 'té', 'aquí', 'así', 'sí', 'allí', 'ahí', 'mamá', 'papá', 'sofá']);
const IMPF = W('(?!(?:d|t)[ií]as?(?![\\p{L}]))\\p{L}+(?:aba|abas|ábamos|abais|aban|ía|ías|íamos|íais|ían)|era|eras|éramos|erais|eran|iba|ibas|íbamos|ibais|iban');
const INDF = W('fui|fuiste|fue|fuimos|fueron|estuv\\p{L}+|hic\\p{L}+|hizo|dij\\p{L}+|pud\\p{L}+|tuv\\p{L}+|vi|vio|vimos|vieron|\\p{L}+(?:é|aste|ó|aron|í|ió|ieron)');
const impf = (t) => distinct(IMPF, t);
const indf = (t) => distinct(INDF, t).filter((x) => !NOT_PAST.has(x) && !/^(más|además|después|también|atrás)$/.test(x));
const PAST_SIGNAL = W('un d[ií]a|aquel d[ií]a|de repente|de pronto|entonces|cuando|mientras|primero|luego|despu[eé]s|m[aá]s tarde|al final');
const OLD_NEW = W('antes|en aquel tiempo|hoy en d[ií]a|ahora|actualmente|todav[ií]a');
const CONTRAST = W('sin embargo|en cambio|pero');
const LO = W('lo (?:mejor|peor|bueno|malo|m[aá]s [\\p{L}]+)');
const ORDER = W('primero|despu[eé]s|luego|m[aá]s tarde|al final|por [uú]ltimo');
const REPORT = W('dice que|cuenta que|explica que|escribe que|pregunta|quiere|opina que|piensa que|cree que');
const OPINION = W('me gust[oó] mogoll[oó]n|lo mejor (?:fue|es)|fue (?:incre[ií]ble|genial|chulo|chula|fant[aá]stic[oa])|me gust[oó]|me encant[oó]|[qQ]u[eé] (?:bonito|chulo|incre[ií]ble|vergüenza)');

const Lz = {
  impf: (need = 3) => ({ label: 'Beschreibungen im Imperfecto', find: impf, need,
    tip: `Beschreibe, wie es war: mindestens ${need} verschiedene Verbformen im Imperfecto (era, hacía, estaba, íbamos …).`, ex: ['era', 'hacía', 'estaba', 'íbamos', 'jugaba'] }),
  indf: (need = 2) => ({ label: 'Ereignisse im Indefinido', find: indf, need,
    tip: `Erzähle, was passierte: mindestens ${need} verschiedene Formen im Indefinido (fui, fuimos, vi, empezó, llegó …).`, ex: ['fuimos', 'vi', 'hice', 'empezó a llover', 'conocí a …'] }),
  signal: (need = 2) => ({ label: 'Signalwörter', find: (t) => distinct(PAST_SIGNAL, t), need,
    tip: `Ordne deine Geschichte mit mindestens ${need} Signalwörtern.`, ex: ['un día', 'de repente', 'entonces', 'cuando', 'mientras', 'al final'] }),
  oldnew: (need = 2) => ({ label: 'Früher und heute', find: (t) => distinct(OLD_NEW, t), need,
    tip: `Mach den Unterschied deutlich: mindestens ${need} Wörter wie antes und hoy en día.`, ex: ['antes', 'en aquel tiempo', 'hoy en día', 'ahora', 'actualmente'] }),
  contrast: () => ({ label: 'Gegensatz', find: (t) => distinct(CONTRAST, t), need: 1,
    tip: 'Zeig den Gegensatz mit sin embargo, en cambio oder pero.', ex: ['Antes era gris. En cambio, hoy es muy bonito.', 'Sin embargo, todavía existe …'] }),
  lo: () => ({ label: 'lo + Adjektiv', find: (t) => distinct(LO, t), need: 1,
    tip: 'Sag, was am besten oder schlimmsten war: lo mejor, lo peor, lo más bonito …', ex: ['Lo mejor fue …', 'Lo peor era …', 'Lo más bonito es …'] }),
  order: (need = 3) => ({ label: 'Reihenfolge', find: (t) => distinct(ORDER, t), need,
    tip: `Ordne den Inhalt mit mindestens ${need} Wörtern wie primero, después, luego, más tarde, al final.`, ex: ['Primero …', 'Después …', 'Más tarde …', 'Al final …'] }),
  report: () => ({ label: 'Aussagen wiedergeben', find: (t) => distinct(REPORT, t), need: 1,
    tip: 'Gib wieder, was jemand sagt: dice que …, cuenta que …, quiere …', ex: ['La abuela cuenta que …', 'Marcos dice que …', 'El padre quiere …'] }),
  opinion: () => ({ label: 'Meinung', find: (t) => distinct(OPINION, t), need: 1,
    tip: 'Sag, wie dir die Ferien gefallen haben.', ex: ['Me gustó mogollón.', 'Lo mejor fue …', 'Fue increíble.'] }),
};

// Resumen: Präsens-Lupe. find liefert die Vergangenheitsformen, need 0 nicht möglich, deshalb steht die Prüfung auch im Selbstcheck.
const RESUMEN_CHECK = [
  'Ich habe alles im Präsens geschrieben, auch wenn der Text von früher erzählt.',
  'Ich habe nur das Wesentliche aufgeschrieben, keine Details und Beispiele.',
  'Ich habe mit eigenen Worten geschrieben und keine Sätze aus dem Text abgeschrieben.',
  'Verbformen, Endungen, Akzente und Rechtschreibung stimmen.',
];
const PRES_REPORT = (who) => [`${who} cuenta que …`, `${who} dice que …`];

export const TASKS = [
  {
    id: 'resumen-barrio', can: 's-resumen-barrio', source: 'barrio', persons: { mode: 'third' },
    title: 'Resumen: Un barrio cambia', de: 'Den Dialog im Präsens zusammenfassen', min: 35,
    situation: 'Eine Mitschülerin hat den Text „Un barrio cambia“ nicht gelesen. Fasse ihn für sie in wenigen Sätzen zusammen: im Präsens, in eigenen Worten, nur das Wesentliche.',
    points: [
      { de: 'wer spricht und worüber (¿Quién? ¿Dónde? ¿Qué pasa?)', ok: (t) => /luc[ií]a|abuela|nieta/i.test(t) && /barrio/i.test(t),
        words: 'hablar con, preguntar, contar, el barrio, la abuela, la nieta',
        phrases: [['Lucía habla con su abuela sobre el barrio.', 'Lucía spricht mit ihrer Großmutter über das Viertel.'], ['La abuela cuenta cómo es su barrio.', 'Die Großmutter erzählt, wie ihr Viertel ist.']] },
      { de: 'wie das Viertel früher war (grau, Fabriken, Verkehr, Industriegebiet)', ok: (t) => /f[aá]brica|industrial|gris|tr[aá]fico|contaminaci[oó]n|antes|en aquel tiempo/i.test(t),
        words: 'gris, la fábrica, la zona industrial, el tráfico, la contaminación, antes',
        phrases: [['La abuela cuenta que en su barrio hay fábricas, tráfico y mucha contaminación.', 'Die Großmutter erzählt, dass es in ihrem Viertel Fabriken, Verkehr und viel Verschmutzung gibt. (Im Resumen bleibt alles im Präsens.)'], ['La abuela dice que en su barrio hay una zona industrial.', 'Die Großmutter sagt, dass es in ihrem Viertel ein Industriegebiet gibt.']] },
      { de: 'wie das Viertel heute ist (Fußgängerzone, Brücke, Touristen)', ok: (t) => /peatonal|puente|turista|hoy en d[ií]a|ahora|actualmente/i.test(t),
        words: 'la zona peatonal, el puente, los turistas, hoy en día, ahora',
        phrases: [['Hoy en día el barrio tiene una zona peatonal y muchos turistas.', 'Heute hat das Viertel eine Fußgängerzone und viele Touristen.'], ['En cambio, ahora hay un puente nuevo.', 'Dagegen gibt es jetzt eine neue Brücke.']] },
      { de: 'was die beiden über das heutige Viertel denken', ok: (t) => /le gusta|les gusta|opina|piensa|cree|mogoll[oó]n|bonito/i.test(t),
        words: 'gustar, opinar, pensar, bonito, mogollón',
        phrases: [['A las dos les gusta el barrio de hoy.', 'Beiden gefällt das Viertel von heute.'], ['Para la abuela, lo más bonito es el río.', 'Für die Großmutter ist das Schönste der Fluss.']] },
    ],
    lupe: [
      Lz.order(2),
      Lz.report(),
      Lz.oldnew(2),
      Lz.contrast(),
      { label: 'Hauptaussage in einem Satz', find: (t) => (t.split(/[.!?]/)[0].trim().split(/\s+/).length >= 6 ? ['Einstiegssatz'] : []), need: 1,
        tip: 'Dein erster Satz sagt, worum es geht: ¿Quién? ¿Dónde? ¿Qué pasa? (mindestens sechs Wörter).', ex: ['Lucía habla con su abuela sobre el barrio donde vive la abuela.'] },
    ],
    check: RESUMEN_CHECK,
  },
  {
    id: 'resumen-sierra', can: 's-resumen-sierra', source: 'sierra', persons: { mode: 'third' },
    title: 'Resumen: Un fin de semana en la sierra', de: 'Eine E-Mail im Präsens zusammenfassen', min: 45,
    situation: 'Fasse die E-Mail von Álvaro in wenigen Sätzen zusammen. Schreib im Präsens (auch wenn Álvaro von der Vergangenheit erzählt), in eigenen Worten und in der richtigen Reihenfolge.',
    points: [
      { de: 'wer schreibt wem und worüber', ok: (t) => /[aá]lvaro/i.test(t) && /paula|prima/i.test(t),
        words: 'escribir, un correo electrónico, la prima, el fin de semana',
        phrases: [['Álvaro escribe un correo electrónico a su prima Paula.', 'Álvaro schreibt seiner Cousine Paula eine E-Mail.'], ['Cuenta que va a la sierra con su tío y sus primos.', 'Er erzählt, dass er mit seinem Onkel und seinen Cousins in die Sierra fährt.']] },
      { de: 'was am Samstag passiert (in der richtigen Reihenfolge)', ok: (t) => /primero|despu[eé]s|luego|m[aá]s tarde|al final/i.test(t) && /camin|monta[nñ]a|pueblo|coche|llov/i.test(t),
        words: 'ir en coche, caminar por la montaña, comer, llover, volver, llegar a casa de la abuela',
        phrases: [['Primero van en coche a un pueblo pequeño.', 'Zuerst fahren sie mit dem Auto in ein kleines Dorf.'], ['Después caminan tres horas por la montaña.', 'Danach wandern sie drei Stunden durch die Berge.'], ['Más tarde empieza a llover y vuelven al coche.', 'Später fängt es an zu regnen und sie gehen zurück zum Auto.']] },
      { de: 'was der Onkel übertreibt', ok: (t) => /exager|mil a[nñ]os|torre/i.test(t),
        words: 'el tío, la torre, mil años, exagerado, no creer',
        phrases: [['El tío dice que la torre tiene mil años, pero Ana no lo cree.', 'Der Onkel sagt, der Turm sei tausend Jahre alt, aber Ana glaubt es nicht.']] },
      { de: 'wie Álvaro das Wochenende findet', ok: (t) => /incre[ií]ble|mejor|le gusta|cena/i.test(t),
        words: 'increíble, lo mejor, la cena, la abuela',
        phrases: [['Para Álvaro el fin de semana es increíble.', 'Für Álvaro ist das Wochenende unglaublich.'], ['Lo mejor es la cena de su abuela.', 'Das Beste ist das Abendessen seiner Großmutter.']] },
    ],
    lupe: [Lz.order(3), Lz.report(), { label: 'Verbindungswörter', find: (t) => distinct(W('y|pero|porque|por eso|tambi[eé]n|adem[aá]s'), t), need: 2,
      tip: 'Verbinde deine Sätze mit mindestens zwei Verbindungswörtern.', ex: ['y', 'pero', 'porque', 'además'] }],
    check: RESUMEN_CHECK,
  },
  {
    id: 'resumen-navidad', can: 's-resumen-navidad', source: 'navidad-abuela', persons: { mode: 'third' },
    title: 'Resumen: La Navidad en casa de la abuela', de: 'Einen Text über Weihnachten im Präsens zusammenfassen', min: 45,
    situation: 'Fasse Lolas Text in wenigen Sätzen zusammen. Schreib im Präsens, in eigenen Worten und in der richtigen Reihenfolge (Nochebuena, Nochevieja, Reyes).',
    points: [
      { de: 'wer erzählt und worüber', ok: (t) => /lola/i.test(t) && /navidad|nochebuena|vacaciones/i.test(t),
        words: 'contar, la Navidad, la Nochebuena, la familia',
        phrases: [['Lola cuenta cómo pasa la Navidad con su familia.', 'Lola erzählt, wie sie Weihnachten mit ihrer Familie verbringt.']] },
      { de: 'was an Heiligabend passiert (Essen, Lieder)', ok: (t) => /pavo|turr[oó]n|villancicos|abuela/i.test(t),
        words: 'ir a casa de la abuela, el pavo, el turrón, cantar villancicos',
        phrases: [['Por la tarde van a casa de la abuela y comen pavo.', 'Am Nachmittag gehen sie zur Großmutter und essen Truthahn.'], ['Después cantan villancicos con la zambomba.', 'Danach singen sie Weihnachtslieder mit der Reibetrommel.']] },
      { de: 'die anderen Feste (Inocentes, Nochevieja, Reyes)', ok: (t) => /inocentes|bromas|uvas|nochevieja|reyes|cabalgata/i.test(t),
        words: 'el día de los Inocentes, gastar bromas, las uvas, la cabalgata de Reyes',
        phrases: [['En Nochevieja toman las doce uvas.', 'An Silvester essen sie die zwölf Trauben.'], ['El 5 de enero van a la cabalgata de Reyes.', 'Am 5. Januar gehen sie zum Dreikönigsumzug.']] },
      { de: 'was Lola von der Weihnachtszeit hält', ok: (t) => /le gusta|le encanta|mucho|familia/i.test(t),
        words: 'gustar, pasar tiempo con la familia',
        phrases: [['A Lola le gusta la Navidad porque pasa tiempo con su familia.', 'Lola mag Weihnachten, weil sie Zeit mit ihrer Familie verbringt.']] },
    ],
    lupe: [Lz.order(3), Lz.report(), { label: 'Verbindungswörter', find: (t) => distinct(W('y|pero|porque|por eso|tambi[eé]n|adem[aá]s|despu[eé]s|luego'), t), need: 2,
      tip: 'Verbinde deine Sätze mit mindestens zwei Verbindungswörtern.', ex: ['y', 'después', 'porque', 'también'] }],
    check: RESUMEN_CHECK,
  },
  {
    id: 'resumen-verguenza', can: 's-resumen-verguenza', source: 'verguenza', persons: { mode: 'third' },
    title: 'Resumen: ¡Qué vergüenza!', de: 'Eine Nachricht im Präsens zusammenfassen', min: 40,
    situation: 'Fasse die Nachricht von Marta in wenigen Sätzen zusammen: im Präsens, in eigenen Worten, nur die wichtigsten Punkte.',
    points: [
      { de: 'wer schreibt wem und was ist das Thema', ok: (t) => /marta/i.test(t) && /julia|amiga/i.test(t),
        words: 'escribir, un mensaje, la amiga, la vergüenza',
        phrases: [['Marta escribe un mensaje a su amiga Julia.', 'Marta schreibt ihrer Freundin Julia eine Nachricht.'], ['Cuenta algo muy vergonzoso.', 'Sie erzählt etwas sehr Peinliches.']] },
      { de: 'was Marta in der Pizzeria erlebt', ok: (t) => /pizzer[ií]a|chico|madre/i.test(t),
        words: 'la pizzería, la madre, el chico, guapo, mirar',
        phrases: [['Marta va a una pizzería con su madre.', 'Marta geht mit ihrer Mutter in eine Pizzeria.'], ['Allí hay un chico muy guapo y ella lo mira mucho.', 'Dort sitzt ein sehr hübscher Junge und sie schaut ihn oft an.']] },
      { de: 'wer der Junge ist und wie Marta reagiert', ok: (t) => /profesor/i.test(t),
        words: 'el profesor de inglés, ponerse rojo, no contestar, reírse de alguien',
        phrases: [['El chico es su nuevo profesor de inglés.', 'Der Junge ist ihr neuer Englischlehrer.'], ['Marta no contesta y su madre se ríe de ella.', 'Marta antwortet nicht und ihre Mutter lacht über sie.']] },
      { de: 'was Marta am Ende fragt', ok: (t) => /correo|qu[eé] hace|contestar|no sabe/i.test(t),
        words: 'el correo electrónico, contestar, no saber',
        phrases: [['Hoy el profesor manda un correo electrónico y Marta no sabe qué contestar.', 'Heute schickt der Lehrer eine E-Mail und Marta weiß nicht, was sie antworten soll.']] },
    ],
    lupe: [Lz.order(2), Lz.report(), { label: 'Verbindungswörter', find: (t) => distinct(W('y|pero|porque|por eso|tambi[eé]n|adem[aá]s|entonces'), t), need: 2,
      tip: 'Verbinde deine Sätze mit mindestens zwei Verbindungswörtern.', ex: ['y', 'pero', 'porque', 'entonces'] }],
    check: RESUMEN_CHECK,
  },
  {
    id: 'antes-ahora', can: 's-antes-ahora', title: 'Antes y ahora', de: 'Dein Ort oder Viertel früher und heute', min: 55,
    situation: 'Für eine Partnerschule schreibst du, wie dein Ort oder dein Viertel früher war und wie er heute ist. Wenn dir Informationen fehlen, darfst du sie dir ausdenken.',
    points: [
      { de: 'wo dein Ort liegt und wie er heißt oder was er ist', ok: (t) => /vivo en|est[aá] en|est[aá] cerca|norte|sur|centro|barrio|pueblo|ciudad/i.test(t),
        words: 'el barrio, el pueblo, la ciudad, en el norte, cerca de, vivir en',
        phrases: [['Vivo en un pueblo cerca de …', 'Ich wohne in einem Dorf in der Nähe von …'], ['Mi barrio está en el centro de …', 'Mein Viertel liegt im Zentrum von …']] },
      { de: 'wie er früher war (mindestens zwei Beschreibungen im Imperfecto)', ok: (t) => impf(t).length >= 2,
        words: 'era, estaba, tenía, la fábrica, el tráfico, la contaminación, gris, pequeño',
        phrases: [['Antes mi barrio era muy pequeño y tranquilo.', 'Früher war mein Viertel sehr klein und ruhig.'], ['En aquel tiempo tenía pocas tiendas.', 'Zu der Zeit hatte es wenige Geschäfte.']] },
      { de: 'wie er heute ist (hoy en día, ahora, actualmente)', ok: (t) => /hoy en d[ií]a|ahora|actualmente/i.test(t),
        words: 'hoy en día, ahora, actualmente, la zona peatonal, moderno, el puente',
        phrases: [['Hoy en día tiene una zona peatonal.', 'Heute hat es eine Fußgängerzone.'], ['Ahora es un barrio más moderno.', 'Jetzt ist es ein moderneres Viertel.']] },
      { de: 'was dir besser oder schlechter gefällt (lo mejor / lo peor)', ok: (t) => /\blo (mejor|peor|bueno|malo|m[aá]s [\p{L}]+)/iu.test(t),
        words: 'lo mejor, lo peor, lo bueno, lo malo, lo más bonito',
        phrases: [['Lo mejor de hoy es …', 'Das Beste an heute ist …'], ['Lo peor es …', 'Das Schlimmste ist …']] },
    ],
    lupe: [Lz.impf(3), Lz.oldnew(3), Lz.contrast(), Lz.lo(), { label: 'Verbindungswörter', find: (t) => distinct(W('y|porque|por eso|tambi[eé]n|adem[aá]s'), t), need: 2,
      tip: 'Verbinde deine Sätze mit mindestens zwei Verbindungswörtern.', ex: ['y', 'porque', 'también', 'además'] }],
    check: ['Alle Verben für „früher“ stehen im Imperfecto, alle für „heute“ im Präsens.', 'Die Akzente stimmen (éramos, íbamos, hacía, vivía).', 'Ich habe lo + Adjektiv richtig benutzt (lo mejor, lo bueno, nicht lo buena).'],
  },
  {
    id: 'un-dia', can: 's-un-dia', persons: { address: true }, title: 'Un día en las vacaciones', de: 'Eine Nachricht an eine Freundin oder einen Freund: ein besonderer Ferientag', min: 60,
    situation: 'Du schreibst einer Freundin oder einem Freund von einem besonderen Tag in den Ferien (echt oder ausgedacht). Beschreibe zuerst, wie es war (Ort, Wetter), und erzähle dann, was passierte.',
    points: [
      { de: 'wo du warst und wie das Wetter war (Imperfecto)', ok: (t) => /hac[ií]a|estaba|era/i.test(t),
        words: 'la playa, la isla, hacer calor, hacer frío, el sol, estar',
        phrases: [['Estaba en la playa y hacía mucho calor.', 'Ich war am Strand und es war sehr heiß.'], ['El mar estaba tranquilo.', 'Das Meer war ruhig.']] },
      { de: 'was ihr gemacht habt (mindestens zwei Ereignisse im Indefinido)', ok: (t) => indf(t).length >= 2,
        words: 'ir, hacer, ver, probar, comer, bailar, bañarse',
        phrases: [['Primero fuimos al puerto.', 'Zuerst gingen wir zum Hafen.'], ['Después probamos un dulce muy rico.', 'Danach probierten wir eine sehr leckere Süßspeise.']] },
      { de: 'was plötzlich passierte (de repente / de pronto + Indefinido)', ok: (t) => /de (repente|pronto)/i.test(t),
        words: 'de repente, de pronto, empezar a llover, ver, encontrar',
        phrases: [['De repente empezó a llover.', 'Plötzlich fing es an zu regnen.'], ['De pronto vi un delfín.', 'Plötzlich sah ich einen Delfin.']] },
      { de: 'wie dir der Tag gefallen hat', ok: (t) => /lo mejor|me gust[oó]|me encant[oó]|fue (incre[ií]ble|genial|chulo|fant[aá]stic)|mogoll[oó]n/i.test(t),
        words: 'increíble, genial, chulo, mogollón, lo mejor',
        phrases: [['Lo mejor fue …', 'Das Beste war …'], ['Me gustó mogollón.', 'Es hat mir sehr gefallen.']] },
    ],
    frame: [['Hola, …:', 'Hallo …,'], ['¡Contesta pronto! Un beso, …', 'Antworte bald! Liebe Grüße, …']],
    lupe: [Lz.impf(2), Lz.indf(3), Lz.signal(3), Lz.opinion(), { label: 'Eine Frage an dein Gegenüber', find: (t) => (t.match(/¿[^?¿]{2,}\?/g) || []), need: 1,
      tip: 'Ende mit einer Frage. Denk an ¿ … ?', ex: ['¿Y tú? ¿Qué hiciste en las vacaciones?'] }],
    check: ['Hintergrund und Wetter stehen im Imperfecto, neue Ereignisse im Indefinido.', 'Die Akzente stimmen (hablé, habló, comí – aber fui, fue, vi).', 'Ich habe Signalwörter benutzt (un día, de repente, entonces, cuando).'],
  },
  {
    id: 'navidad', can: 's-navidad', persons: { address: true }, title: 'Mis vacaciones de Navidad', de: 'Ein Bericht über die Weihnachtsferien (E-Mail mit Anrede und Gruß)', min: 70,
    situation: 'Du schreibst einer Freundin oder einem Freund eine E-Mail über deine Weihnachtsferien (echt oder ausgedacht). Du kannst Weihnachtswortschatz benutzen (la Nochebuena, el árbol de Navidad, cantar villancicos, abrir los regalos, las uvas …), erzählst aber in der Vergangenheit: wo du warst, wer dabei war und was ihr gemacht habt.',
    points: [
      { de: 'Anrede und Einstieg', ok: (t) => /^\s*(hola|querid[oa]|buenas)/i.test(t),
        words: 'hola, querido/-a, ¿qué tal?, escribir',
        phrases: [['Hola, …: ¿Qué tal?', 'Hallo …, wie geht es dir?'], ['Te escribo para contarte mis vacaciones.', 'Ich schreibe dir, um dir von meinen Ferien zu erzählen.']] },
      { de: 'wann, wo und mit wem (¿Cuándo? ¿Dónde? ¿Con quién?)', ok: (t) => /con (mi|mis|mi|unos|unas|mi)\b/i.test(t) && /en |a (la|el|casa)/i.test(t),
        words: 'las vacaciones, estar en, ir a, con mi familia, con mis abuelos, la Nochebuena, la Nochevieja',
        phrases: [['En vacaciones estuve en casa de mis abuelos.', 'In den Ferien war ich bei meinen Großeltern.'], ['Fuimos con mis primos a …', 'Wir fuhren mit meinen Cousins nach …']] },
      { de: 'Wetter, Orte und Gewohnheiten (mindestens zwei Formen im Imperfecto)', ok: (t) => impf(t).length >= 2,
        words: 'hacer frío, hacer calor, estar, ser, ir, todos los días, normalmente',
        phrases: [['Hacía frío, pero el barrio era muy bonito.', 'Es war kalt, aber das Viertel war sehr schön.'], ['Normalmente íbamos al centro por la tarde.', 'Normalerweise gingen wir nachmittags ins Zentrum.']] },
      { de: 'mindestens zwei einzelne Ereignisse (Indefinido, mit un día / de repente)', ok: (t) => indf(t).length >= 2 && /un d[ií]a|aquel d[ií]a|de repente|de pronto|entonces/i.test(t),
        words: 'un día, aquel día, de repente, de pronto, ir, ver, conocer, hacer',
        phrases: [['Un día fuimos al centro.', 'Eines Tages gingen wir ins Zentrum.'], ['De repente vi a un amigo y hablamos mucho.', 'Plötzlich sah ich einen Freund und wir sprachen viel.']] },
      { de: 'deine Meinung zu den Ferien', ok: (t) => /lo mejor|me gust[oó]|me encant[oó]|fue (incre[ií]ble|genial|chulo|fant[aá]stic)|mogoll[oó]n/i.test(t),
        words: 'increíble, genial, mogollón, lo mejor, lo peor, el regalo, el turrón',
        phrases: [['Me gustó mogollón.', 'Es hat mir sehr gefallen.'], ['Lo mejor fue …', 'Das Beste war …']] },
      { de: 'Schluss und Verabschiedung', ok: (t) => /(hasta pronto|hasta luego|un beso|besos|un abrazo|saludos|contesta pronto|escr[ií]beme pronto)/i.test(t),
        words: 'hasta pronto, un beso, un abrazo, contestar',
        phrases: [['¡Contesta pronto! Un beso, …', 'Antworte bald! Liebe Grüße, …'], ['¿Y tú? ¿Qué hiciste en las vacaciones?', 'Und du? Was hast du in den Ferien gemacht?']] },
    ],
    frame: [['Hola, …: ¿Qué tal? Te escribo para contarte …', 'Hallo …, wie geht es dir? Ich schreibe dir, um dir zu erzählen …'], ['¿Y tú? ¡Contesta pronto! Un beso, …', 'Und du? Antworte bald! Liebe Grüße, …']],
    lupe: [Lz.impf(3), Lz.indf(3), Lz.signal(3), Lz.opinion(), Lz.lo(),
      { label: 'Anrede und Gruß', find: (t) => [/^\s*(hola|querid[oa]|buenas)/i.test(t) && 'Anrede', /(hasta pronto|hasta luego|un beso|besos|un abrazo|saludos|contesta pronto|escr[ií]beme pronto)/i.test(t) && 'Gruß'].filter(Boolean), need: 2,
        tip: 'Eine E-Mail beginnt mit einer Anrede und endet mit einem Gruß.', ex: ['Hola, Marta:', '¡Hasta pronto! Un beso, …'] }],
    check: ['Beschreibungen und Gewohnheiten stehen im Imperfecto, einzelne Ereignisse im Indefinido.', 'Die Akzente stimmen (hablé, habló, comí, hacía, íbamos).', 'Ich habe Anrede, Einstieg, Bericht, Schluss und Verabschiedung geschrieben.', 'Ich habe Signalwörter benutzt (un día, aquel día, entonces, de pronto, de repente, cuando).'],
  },
];

export const taskById = (id) => TASKS.find((t) => t.id === id);

/** Satzanfänge: Hinweis, wenn drei oder mehr Sätze mit demselben Wort beginnen (gilt für alle Aufgaben). */
export function sameStarts(text) {
  const firsts = text.split(/[.!?¡¿\n]+/).map((s) => (s.trim().match(/^[\p{L}]+/u) || [''])[0].toLowerCase()).filter(Boolean);
  const count = {};
  firsts.forEach((f) => { count[f] = (count[f] || 0) + 1; });
  return Object.entries(count).filter(([, n]) => n >= 3).map(([f]) => f);
}

// Typische Fehler als Nachschlageliste (Schritt 4 prüft über js/satzcheck.js)
export const FEHLER = [
  ['yo vía, tú vías', 'ver im Imperfecto: veía, veías, veía …'],
  ['nosotros estudiabamos', 'Akzent: estudiábamos, íbamos, éramos'],
  ['yo comeba / comaba', 'Bei -er/-ir: comía, vivía (nicht -aba)'],
  ['fuí, vió', 'fui, fue, vi, vio, dio haben keinen Akzent'],
  ['yo se levantaba', 'Reflexivpronomen passt zur Person: me levantaba'],
  ['todo día', 'todo el día, todos los días'],
  ['lo bonita', 'Nach lo bleibt das Adjektiv männlich Singular: lo bonito'],
];
