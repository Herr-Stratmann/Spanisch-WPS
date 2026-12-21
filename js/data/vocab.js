// Wortschatz Unidad 1 „Lugares de vacaciones“ (Lista cronológica, Schülerbuch S. 192–194).
// Nur Wort und Bedeutung, eigene knappe Übersetzungen, keine Beispielsätze aus dem Lehrwerk.
// Weihnachtswortschatz: Abschnitt „nav“ (Liste der Lehrkraft, Vocabulario de Navidad 01 und 02).
// Format: [spanisch, deutsch, optionen]
//   optionen.a  = Liste akzeptierter Antworten beim Tippen (sonst automatisch aus "spanisch")
//   optionen.mc = true → nur Auswahl-Modus (z. B. Wendungen mit "…")

// Aktuell: Band 2, Unidad 1. Die Abschnitte tragen den Namen der Lehrbuchteile.
export const CURRENT = { band: 'Band 2', unit: 'Unidad 1', title: 'Lugares de vacaciones' };

// Wiederholung: Wortschatz aus Band 1 (Unidad 1–8). Komplett eingetragen in vocab-repaso-band1.js
// (Hauptvokabeln aus dem Vocabulario-Teil des Lehrwerks, Granularität je Unidad). PLAN_BAND1 ist damit leer.
export const PLAN_BAND1 = [];

import { REPASO_SECTIONS, REPASO_RAW } from './vocab-repaso-band1.js';

export const SECTIONS = [
  { id: 'primer', title: 'Primer paso', sub: 'Regionen, Küste, Essen', page: 'S. 192' },
  { id: 'a', title: 'Bloque A', sub: 'Bilbao früher und heute', page: 'S. 192–193' },
  { id: 'b', title: 'Bloque B', sub: 'Mallorca, Aussicht, Gefühle, Erzählen', page: 'S. 193–194' },
  { id: 'nav', title: 'Navidad', sub: 'Weihnachtswortschatz', page: 'Arbeitsblatt' },
  ...REPASO_SECTIONS,
];

const RAW = {
  nav: [
    ['la estrella', 'der Stern'],
    ['el árbol de Navidad', 'der Weihnachtsbaum'],
    ['el regalo', 'das Geschenk'],
    ['el deseo', 'der Wunsch'],
    ['la Navidad', 'Weihnachten'],
    ['la Nochebuena', 'Heiligabend'],
    ['la Nochevieja', 'Silvester'],
    ['el Año Nuevo', 'Neujahr'],
    ['el día de los Inocentes', 'der Tag der unschuldigen Kinder'],
    ['la broma', 'der Scherz, der Spaß, der (schlechte) Witz'],
    ['la travesura', 'der Streich, der Jux'],
    ['la uva', 'die Weintraube'],
    ['las galletas navideñas', 'die Weihnachtskekse'],
    ['los fuegos artificiales', 'das Feuerwerk'],
    ['la iglesia', 'die Kirche'],
    ['la vela', 'die Kerze'],
    ['el belén', 'die Krippe'],
    ['el nacimiento', 'die Geburt, die Weihnachtskrippe'],
    ['la bufanda', 'der Schal'],
    ['el gorro', 'die Mütze'],
    ['los guantes', 'die Handschuhe'],
    ['las bolas de Navidad', 'die Weihnachtskugeln'],
    ['el postre', 'die Nachspeise'],
    ['la campana', 'die Glocke'],
    ['la campanada', 'der Glockenschlag'],
    ['el reno', 'das Rentier'],
    ['el ángel', 'der Engel'],
    ['el muñeco de nieve', 'der Schneemann'],
    ['el chocolate caliente', 'die heiße Schokolade'],
    ['la nieve', 'der Schnee'],
    ['el niño Jesús', 'das Jesuskind'],
    ['las luces de Navidad', 'die Weihnachtsbeleuchtung'],
    ['la decoración de Navidad', 'die Weihnachtsdekoration'],
    ['la flor de pascua', 'der Weihnachtsstern (Pflanze)'],
    ['la cadena de luces', 'die Lichterkette'],
    ['el villancico', 'das Weihnachtslied'],
    ['la lotería de Navidad', 'die Weihnachtslotterie'],
    ['el décimo (de lotería)', 'das Zehntellos', { a: ['el décimo', 'el décimo de lotería'] }],
    ['el gordo', 'Hauptgewinn der Lotterie'],
    ['los dulces', 'die Süßigkeiten'],
    ['el turrón', 'der Nougat'],
    ['el caramelo', 'das Bonbon'],
    ['el polvorón', 'kleiner bröckeliger Kuchen aus Mehl, Schmalz und Zucker'],
    ['el pavo', 'der Truthahn'],
    ['los mariscos', 'die Meeresfrüchte'],
    ['el camello', 'das Kamel'],
    ['la cabalgata de Reyes', 'der Dreikönigsumzug'],
    ['incienso, oro y mirra', 'Weihrauch, Gold und Myrrhe', { mc: true }],
    ['la zambomba', 'die Stabreibtrommel'],
    ['celebrar', 'feiern'],
    ['decorar', 'dekorieren'],
    ['regalar', 'schenken'],
    ['abrir los regalos', 'die Geschenke öffnen', { mc: true }],
    ['pasar tiempo con la familia', 'Zeit mit der Familie verbringen', { mc: true }],
    ['cantar villancicos', 'Weihnachtslieder singen', { mc: true }],
    ['nevar', 'schneien'],
    ['patinar sobre hielo', 'Schlittschuhlaufen', { mc: true }],
    ['brindar con (champán / cava)', 'anstoßen mit (Sekt)', { a: ['brindar con', 'brindar'] }],
    ['navideño, -a', 'weihnachtlich', { a: ['navideño', 'navideña', 'navideño, -a'] }],
    ['¡Feliz Navidad!', 'Frohe Weihnachten!', { mc: true }],
    ['¡Próspero Año Nuevo!', 'Ein frohes neues Jahr!', { mc: true }],
    ['los Reyes Magos', 'die heiligen drei Könige'],
    ['Papá Noel', 'der Weihnachtsmann'],
  ],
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
    ['la mascota (Maskottchen)', 'das Maskottchen'],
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
    ['curioso, -a (neugierig)', 'neugierig', { a: ['curioso', 'curiosa'] }],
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
    ['curioso, -a (seltsam)', 'seltsam, merkwürdig', { a: ['curioso', 'curiosa'] }],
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

Object.assign(RAW, REPASO_RAW);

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
