// Themen der Checkliste „Spanisch Klasse 10, Unidad 1 – Lugares de vacaciones“.
// Erklärungen und Beispiele sind eigene Formulierungen. Fundstellen nach Angabe der Lehrkraft (Gramática S. 27 §1–§5).

export const AREAS = [
  { id: 'lesen', es: 'Comprensión lectora', de: 'Leseverstehen', icon: '📖' },
  { id: 'wg', es: 'Vocabulario y gramática', de: 'Wortschatz und Grammatik', icon: '🧩' },
  { id: 'schreiben', es: 'Producción de textos', de: 'Textproduktion', icon: '✍️' },
];

export const GRAMMAR = [
  {
    id: 'imp-reg', es: 'El imperfecto regular', de: 'Imperfecto: regelmäßige Verben', ref: 'Gramática, S. 27 §1',
    can: 'regelmäßige Verben im Imperfecto bilden und in Texten erkennen.',
    explain: [
      '<b>-ar</b>: <i>estaba, estabas, estaba, estábamos, estabais, estaban</i>',
      '<b>-er / -ir</b>: <i>volvía, volvías, volvía, volvíamos, volvíais, volvían</i>',
      'Du hängst die Endung an den Stamm: <i>estudiar → estudiaba</i>, <i>existir → existía</i>. Es gibt keinen Stammwechsel.',
      'Die 1. und die 3. Person Singular sind gleich (<i>yo estaba, él estaba</i>). Das Subjekt zeigt, wer gemeint ist.',
    ],
    ojo: 'Akzente: bei <b>-ar</b> nur in der 1. Person Plural (<i>estudiábamos</i>), bei <b>-er/-ir</b> in <b>allen</b> Personen (<i>vivíamos, volvían</i>).',
  },
  {
    id: 'imp-irr', es: 'Ser, ir y ver en imperfecto', de: 'Imperfecto: die drei unregelmäßigen Verben', ref: 'Gramática, S. 27 §2',
    can: 'ser, ir und ver im Imperfecto konjugieren.',
    explain: [
      '<b>ser</b>: <i>era, eras, era, éramos, erais, eran</i>',
      '<b>ir</b>: <i>iba, ibas, iba, íbamos, ibais, iban</i>',
      '<b>ver</b>: <i>veía, veías, veía, veíamos, veíais, veían</i>',
      'Nur diese drei Verben sind im Imperfecto unregelmäßig. Alle anderen bildest du regelmäßig.',
    ],
    ojo: 'Akzente: <i>éramos</i> und <i>íbamos</i> (nur 1. Person Plural), bei <i>ver</i> in allen Personen (<i>veía</i>).',
  },
  {
    id: 'imp-uso', es: 'Cuándo usamos el imperfecto', de: 'Gebrauch des Imperfecto: Beschreibung, Gewohnheit, Hintergrund', ref: 'Gramática, S. 27 §5',
    can: 'erkennen, wann das Imperfecto steht, und passende Signalwörter nennen.',
    explain: [
      '<b>Beschreibung</b> in der Vergangenheit: wie jemand oder etwas war, wie das Wetter war. <i>La ciudad era gris. Hacía frío.</i>',
      '<b>Gewohnheit</b>: was man oft oder regelmäßig tat. <i>Todos los sábados íbamos al mercado.</i>',
      '<b>Hintergrund</b> einer Geschichte: was gerade lief oder wie die Lage war. <i>Estaba en casa y leía.</i>',
      'Signalwörter: <i>antes, en aquel tiempo, normalmente, siempre, todos los días, todos los fines de semana</i>.',
    ],
    ojo: 'Das Imperfecto sagt nichts darüber, wann etwas aufhörte. Es beschreibt, wie etwas <b>war</b> oder <b>immer wieder</b> geschah.',
  },
  {
    id: 'imp-refl', es: 'Verbos reflexivos en imperfecto', de: 'Reflexive Verben im Imperfecto', ref: 'Gramática, S. 17 (Kasten)',
    can: 'reflexive Verben im Imperfecto mit dem richtigen Pronomen bilden.',
    explain: [
      'Das Reflexivpronomen steht wie im Präsens <b>direkt vor</b> dem Verb: <i>me, te, se, nos, os, se</i>.',
      '<i>me despertaba, te despertabas, se despertaba, nos despertábamos, os despertabais, se despertaban</i>',
      'Weitere Beispiele: <i>se enfadaba</i> (er/sie ärgerte sich), <i>nos lavábamos</i> (wir wuschen uns), <i>me levantaba</i> (ich stand auf).',
    ],
    ojo: 'Das Pronomen muss zur Person passen: <i>nosotros nos lavábamos</i>, nicht <i>nosotros se lavaba</i>.',
  },
  {
    id: 'indef', es: 'El indefinido', de: 'Pretérito indefinido: einzelne Ereignisse', ref: 'Schülerbuch S. 23–24 und Gramática S. 27 §5',
    can: 'häufige Formen des Indefinido bilden und für einzelne, abgeschlossene Ereignisse benutzen.',
    explain: [
      'Das Indefinido erzählt ein <b>einzelnes Ereignis</b>, das passiert und abgeschlossen ist: <i>Ayer fuimos al puerto.</i>',
      '<b>-ar</b>: <i>hablé, hablaste, habló, hablamos, hablasteis, hablaron</i>',
      '<b>-er / -ir</b>: <i>comí, comiste, comió, comimos, comisteis, comieron</i>',
      '<b>Unregelmäßig</b> (diese Formen musst du lernen): <i>ser/ir: fui, fuiste, fue, fuimos … · estar: estuve … · hacer: hice, hiciste, hizo … · decir: dije, dijiste, dijo … · poder: pude … · tener: tuve … · ver: vi, viste, vio …</i>',
    ],
    ojo: 'Akzente bei <i>hablé / habló, comí / comió, conocí</i>. <i>fue, fui, vi, vio, dio</i> haben keinen Akzent. <i>ser</i> und <i>ir</i> haben im Indefinido dieselben Formen.',
  },
  {
    id: 'imp-indef', es: '¿Imperfecto o indefinido?', de: 'Hintergrund und neues Ereignis', ref: 'Gramática, S. 27 §5',
    can: 'Hintergrund (Imperfecto) und neues Ereignis (Indefinido) unterscheiden und in einer Geschichte verbinden.',
    explain: [
      '<b>Imperfecto</b> = Hintergrund: Situation, Beschreibung, was gerade lief. <i>Estaba en la playa y hacía sol.</i>',
      '<b>Indefinido</b> = neues Ereignis, das die Geschichte weiterbringt. <i>De repente empezó a llover.</i>',
      'Beides zusammen: <i>Comíamos en la terraza cuando llegó mi tío.</i> (Das Essen lief, dann passierte etwas Neues.)',
      'Signalwörter für ein neues Ereignis: <i>un día, aquel día, entonces, de pronto, de repente, cuando</i> + Indefinido.',
    ],
    ojo: '<i>entonces</i> kann „damals“ heißen (dann mit Imperfecto) oder „da, dann“ bei einem neuen Ereignis (dann mit Indefinido). Die Verbform zeigt, was gemeint ist.',
  },
  {
    id: 'todo', es: 'Todo, toda, todos, todas', de: 'todo: ganz, alle', ref: 'Gramática, S. 27 §3',
    can: 'todo/-a/-os/-as an das Nomen angleichen und mit Artikel oder Possessivbegleiter benutzen.',
    explain: [
      '<i>todo</i> gleicht sich an das Nomen an: <i>todo el día, toda la comida, todos los coches, todas las tardes</i>.',
      'Danach steht ein <b>Begleiter</b>: <i>el, la, los, las</i> oder <i>mi, tu, su …</i>. <i>todos mis amigos, toda mi familia</i>.',
      'Singular heißt „der/die/das ganze …“, Plural heißt „alle …“.',
    ],
    ojo: 'Nicht <i>todo día</i>, sondern <b>todo el día</b>. Zwischen <i>todo</i> und dem Nomen fehlt sonst der Begleiter.',
  },
  {
    id: 'lo-adj', es: 'Lo + adjetivo', de: 'lo + Adjektiv: „das Gute, das Schlimmste …“', ref: 'Gramática, S. 27 §4',
    can: 'mit lo + Adjektiv ausdrücken, was gut, schlecht oder wichtig war.',
    explain: [
      '<i>lo</i> + Adjektiv macht aus einer Eigenschaft eine Sache: <i>lo bueno</i> = das Gute, <i>lo malo</i> = das Schlechte.',
      'Mit Steigerung: <i>lo mejor, lo peor, lo más importante, lo más bonito</i> (das Beste, das Schlimmste, das Wichtigste, das Schönste).',
      'Das Adjektiv bleibt immer <b>männlich Singular</b>: <i>lo bonito</i>, auch wenn es um etwas Weibliches geht.',
      'Beispiel: <i>Lo mejor del viaje fue el mar.</i>',
    ],
    ojo: 'Nicht <i>lo bonita</i> und nicht <i>los buenos</i>. Nach <i>lo</i> bleibt das Adjektiv unverändert.',
  },
];

export const VOCAB_TOPIC = {
  id: 'vocab', es: 'Vocabulario', de: 'Vokabeln', ref: 'Vokabelteil S. 192–194',
  can: 'Der Wortschatz aus Unidad 1 „Lugares de vacaciones“.',
};

export const LESEN_CAN = [
  { id: 'l1', short: 'Hauptaussage finden', text: 'Einem spanischen Text die Hauptaussage entnehmen und Aussagen zum Text als richtig oder falsch bewerten.' },
  { id: 'l2', short: 'Informationen suchen und belegen', text: 'Informationen im Text gezielt suchen und mit Zeilenangaben belegen.' },
  { id: 'l3', short: 'Zeitformen erkennen', text: 'Beschreibungen (Imperfecto) von neuen Ereignissen (Indefinido) unterscheiden.' },
];

export const SCHREIBEN_CAN = [
  { id: 's1', short: 'Resumen schreiben', text: 'Die Hauptaussage eines Textes im Präsens in wenigen Sätzen zusammenfassen (Resumen).' },
  { id: 's2', short: 'Über Ferien berichten', text: 'In der Vergangenheit über Ferien berichten: Imperfecto für Beschreibungen, Indefinido für Ereignisse.' },
];

export const grammarById = (id) => GRAMMAR.find((g) => g.id === id);
