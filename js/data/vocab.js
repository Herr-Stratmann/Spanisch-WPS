// Wortschatz Unidad 1 „Lugares de vacaciones“ (Lista cronológica, Schülerbuch S. 192–194).
// Nur Wort und Bedeutung, eigene knappe Übersetzungen, keine Beispielsätze aus dem Lehrwerk.
// Weihnachtswortschatz: folgt, sobald die Lehrkraft die Liste gibt.
// Format: [spanisch, deutsch, optionen]
//   optionen.a  = Liste akzeptierter Antworten beim Tippen (sonst automatisch aus "spanisch")
//   optionen.mc = true → nur Auswahl-Modus (z. B. Wendungen mit "…")

// Aktuell: Band 2, Unidad 1. Die Abschnitte tragen den Namen der Lehrbuchteile.
export const CURRENT = { band: 'Band 2', unit: 'Unidad 1', title: 'Lugares de vacaciones' };

// Wiederholung: Wortschatz aus Band 1 (Unidad 1–8, je Primer paso, Bloque A, Bloque B).
// Die Wörter folgen; bis dahin zeigt die Seite nur die Einteilung. Beim Befüllen:
// Abschnitte als { id: 'b1u1-pp', ... } in SECTIONS aufnehmen (id beginnt mit 'b1') und aus PLAN_BAND1 entfernen.
export const PLAN_BAND1 = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ unit: n, parts: ['Primer paso', 'Bloque A', 'Bloque B'] }));

export const SECTIONS = [
  { id: 'primer', title: 'Primer paso', sub: 'Regionen, Küste, Essen', page: 'S. 192' },
  { id: 'a', title: 'Bloque A', sub: 'Bilbao früher und heute', page: 'S. 192–193' },
  { id: 'b', title: 'Bloque B', sub: 'Mallorca, Aussicht, Gefühle, Erzählen', page: 'S. 193–194' },
];

const RAW = {
  primer: [
    ['la comunidad autónoma', 'die autonome Region'],
    ['la provincia', 'die Provinz'],
    ['la situación', 'die Lage, die Situation'],
    ['en el norte', 'im Norden', { mc: true }],
    ['limitar con …', 'grenzen an …', { mc: true }],
    ['la isla', 'die Insel'],
    ['el pincho', 'das Häppchen'],
    ['el País Vasco', 'das Baskenland'],
    ['el beso', 'der Kuss'],
    ['la señal', 'das (Verkehrs-)Schild'],
    ['el euskera', 'Baskisch'],
    ['practicar deporte', 'Sport treiben', { mc: true }],
    ['el remo', 'das Rudern'],
    ['la ría', 'der Meeresarm (der weit ins Land reicht)'],
    ['el puente', 'die Brücke'],
    ['la torre', 'der Turm'],
    ['la cala', 'die Bucht'],
    ['la ensaimada', 'die Ensaimada (Hefegebäck aus Mallorca)'],
    ['el dulce', 'die Süßspeise, das Gebäckstück'],
    ['la sierra', 'die Gebirgskette'],
    ['el barco', 'das Schiff, das Boot'],
    ['el puerto', 'der Hafen'],
    ['el catalán', 'Katalanisch'],
  ],
  a: [
    ['el colegio', 'die Schule'],
    ['el casco viejo', 'die Altstadt'],
    ['todo el … / toda la …', 'der/die/das ganze …', { mc: true }],
    ['la parte', 'der Teil'],
    ['probar algo', 'etw. probieren', { a: ['probar'] }],
    ['dar un paseo', 'spazierengehen', { mc: true }],
    ['el tráfico', 'der Verkehr'],
    ['la zona peatonal', 'die Fußgängerzone'],
    ['gritar', 'schreien'],
    ['el vasco', 'Baskisch (die baskische Sprache)'],
    ['antes', 'damals, vorher'],
    ['la zona industrial', 'das Industriegebiet'],
    ['la fábrica', 'die Fabrik'],
    ['la contaminación', 'die Umweltverschmutzung'],
    ['bastante', 'ziemlich'],
    ['en cambio', 'dagegen'],
    ['hoy en día', 'heutzutage'],
    ['la mascota', 'das Maskottchen'],
    ['bailar', 'tanzen'],
    ['en aquel tiempo', 'damals, zu der Zeit'],
    ['todavía (no)', 'noch (nicht)', { a: ['todavía', 'todavía no'] }],
    ['existir', 'existieren, bestehen'],
    ['¿Qué pone ahí?', 'Was steht denn da?'],
    ['difícil', 'schwierig, schwer'],
    ['actualmente', 'im Augenblick, zurzeit'],
    ['sin embargo', 'dagegen, trotzdem'],
    ['estar prohibido, -a', 'verboten sein', { mc: true }],
    ['tener razón', 'Recht haben', { mc: true }],
    ['entonces', 'damals, zu der Zeit'],
    ['curioso, -a', 'neugierig', { a: ['curioso', 'curiosa'] }],
    ['en primer plano', 'im Vordergrund', { mc: true }],
    ['en el centro', 'in der Mitte', { mc: true }],
    ['al fondo', 'hinten, im Hintergrund', { mc: true }],
    ['la verdad', 'die Wahrheit'],
    ['Es verdad.', 'Das ist wahr.', { mc: true }],
  ],
  b: [
    ['increíble', 'unglaublich'],
    ['el aeropuerto', 'der Flughafen'],
    ['la vista', 'die (Aus-)Sicht'],
    ['la ventana', 'das Fenster'],
    ['curioso, -a', 'seltsam, merkwürdig', { a: ['curioso', 'curiosa'] }],
    ['la llave', 'der Schlüssel'],
    ['la forma', 'die Form'],
    ['super-', 'super, extrem', { a: ['super', 'súper'] }],
    ['chulo, -a', 'toll (ugs.)', { a: ['chulo', 'chula', 'chulo, -a'] }],
    ['el paisaje', 'die Landschaft'],
    ['bañar(se)', 'baden', { a: ['bañar', 'bañarse', 'bañar(se)'] }],
    ['el mar', 'das Meer'],
    ['el tío', 'der Typ (ugs.)'],
    ['exagerado, -a', 'übertrieben', { a: ['exagerado', 'exagerada', 'exagerado, -a'] }],
    ['olvidar algo', 'etw. vergessen', { a: ['olvidar'] }],
    ['las gafas de bucear', 'die Taucherbrille'],
    ['mientras', 'während'],
    ['quitarse algo', '(sich) etw. abnehmen, (sich) etw. ausziehen', { a: ['quitarse', 'quitarse algo'] }],
    ['guapo, -a', 'hübsch, schön', { a: ['guapo', 'guapa', 'guapo, -a'] }],
    ['reírse (de algo/alguien)', 'über etw./jdn lachen', { a: ['reírse', 'reírse de', 'reirse'] }],
    ['¡Qué vergüenza!', 'Wie peinlich!', { mc: true }],
    ['contestar algo a alguien', 'jdm etw. antworten', { a: ['contestar'] }],
    ['la estrella', 'der Stern'],
    ['majo, -a', 'nett', { a: ['majo', 'maja', 'majo, -a'] }],
    ['empezar a hacer algo', 'anfangen, etw. zu tun', { a: ['empezar a', 'empezar'] }],
    ['la orilla', 'das Ufer'],
    ['de pronto', 'plötzlich'],
    ['siguiente', 'folgend'],
    ['al día siguiente', 'am nächsten Tag', { mc: true }],
    ['el delfín', 'der Delfin'],
    ['durar', 'dauern'],
    ['mogollón', 'sehr (ugs.)'],
    ['el amanecer', 'der Sonnenaufgang, der Tagesanbruch'],
    ['el puesto', 'der (Verkaufs-)Stand'],
    ['la mujer', 'die Frau'],
    ['darse cuenta de algo', 'sich einer Sache bewusst werden, etw. bemerken', { a: ['darse cuenta', 'darse cuenta de'] }],
    ['mandar algo', 'etw. schicken', { a: ['mandar'] }],
    ['el correo electrónico', 'die E-Mail'],
  ],
};

const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Wortart aus der Schreibweise: Verb (-ar/-er/-ir, auch -se), Nomen (Artikel), Adjektiv („, -a“), sonst Wendung.
export const TYPES = [
  { id: 'todo', label: 'Alles' }, { id: 'verbo', label: 'Verben' }, { id: 'nombre', label: 'Nomen' },
  { id: 'adj', label: 'Adjektive' }, { id: 'frase', label: 'Wendungen & Sonstiges' },
];
export function wordType(es) {
  const w = es.replace(/\(.*?\)/g, '').trim();
  if (/^(el|la|los|las|un|una|unos|unas)\s/i.test(w)) return 'nombre';
  if (/,\s*-[a-z]+/.test(w) || /^(difícil|increíble|siguiente|fácil|grande)$/i.test(w)) return 'adj';
  const first = w.split(/\s+/)[0];
  if (w.split(/\s+/).length <= 4 && /(ar|er|ir|ír|ar\(se\)|arse|erse|irse|írse)$/i.test(first) && !/^[¿¡]/.test(w)) return 'verbo';
  return 'frase';
}

export const VOCAB = [];
for (const [sec, list] of Object.entries(RAW)) {
  for (const [es, de, opt = {}] of list) {
    VOCAB.push({ id: sec + ':' + slug(es), sec, es, de, a: opt.a || null, mc: !!opt.mc, type: opt.t || wordType(es) });
  }
}

export const vocabBySection = (sec) => VOCAB.filter((v) => v.sec === sec);
