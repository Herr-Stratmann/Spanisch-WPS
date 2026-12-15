// Satzprüfung für eigene Sätze (Paso 4 „Producir“, Aufgabentyp write).
// Läuft offline im Browser. Sucht typische Fehler, nicht „alle“ Fehler:
//   1. Person und Verb passen nicht (yo está, mis padres está, mi hermano y yo van …)
//   2. Angleichung: Adjektiv ↔ Nomen, mucho/poco ↔ Nomen, mi/mis ↔ Nomen
//   3. Infinitiv nach tener que / hay que und nach poder, querer, preferir
//   4. hay + el/la, a el / de el, ser statt estar beim Ort, estar de + Herkunft, Alter mit ser
//   5. falsche Stammwechsel (quieremos, podo …), ¿ ¡ und Akzente bei Fragewörtern
//   6. Regeln je Station (TOPIC_RULES) und optional je Aufgabe (it.bad)
// Jeder Treffer: { at: 'Fundstelle', msg: 'Hinweis auf Deutsch' }.
// Die Regeln sind bewusst vorsichtig: lieber einen Fehler übersehen als einen richtigen Satz anmeckern.
import { EX } from './data/exercises.js';
import { VOCAB } from './data/vocab.js';
import { EX2 } from './data/exercises2.js';

// ---------- Verbformen ----------
// aus den Konjugationstabellen der Übungen, ergänzt um häufige Verben des Kurses
const TABLES = {
  estar: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
  tener: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
  hacer: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
  ir: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
  poder: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
  querer: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
  preferir: ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren'],
  venir: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
  ser: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
  vivir: ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'],
  hablar: ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'],
  estudiar: ['estudio', 'estudias', 'estudia', 'estudiamos', 'estudiáis', 'estudian'],
  jugar: ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'],
  salir: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'],
  costar: ['cuesto', 'cuestas', 'cuesta', 'costamos', 'costáis', 'cuestan'],
  llevar: ['llevo', 'llevas', 'lleva', 'llevamos', 'lleváis', 'llevan'],
  escuchar: ['escucho', 'escuchas', 'escucha', 'escuchamos', 'escucháis', 'escuchan'],
  tomar: ['tomo', 'tomas', 'toma', 'tomamos', 'tomáis', 'toman'],
  comer: ['como', 'comes', 'come', 'comemos', 'coméis', 'comen'],
  leer: ['leo', 'lees', 'lee', 'leemos', 'leéis', 'leen'],
  poner: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'],
  traer: ['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen'],
  cantar: ['canto', 'cantas', 'canta', 'cantamos', 'cantáis', 'cantan'],
  bailar: ['bailo', 'bailas', 'baila', 'bailamos', 'bailáis', 'bailan'],
  tocar: ['toco', 'tocas', 'toca', 'tocamos', 'tocáis', 'tocan'],
  nadar: ['nado', 'nadas', 'nada', 'nadamos', 'nadáis', 'nadan'],
  llamar: ['llamo', 'llamas', 'llama', 'llamamos', 'llamáis', 'llaman'],
  ver: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
  dar: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
  saber: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
  decir: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
  conocer: ['conozco', 'conoces', 'conoce', 'conocemos', 'conocéis', 'conocen'],
  pensar: ['pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'],
  empezar: ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezáis', 'empiezan'],
  dormir: ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'],
  volver: ['vuelvo', 'vuelves', 'vuelve', 'volvemos', 'volvéis', 'vuelven'],
  encontrar: ['encuentro', 'encuentras', 'encuentra', 'encontramos', 'encontráis', 'encuentran'],
  entender: ['entiendo', 'entiendes', 'entiende', 'entendemos', 'entendéis', 'entienden'],
  pedir: ['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden'],
  creer: ['creo', 'crees', 'cree', 'creemos', 'creéis', 'creen'],
};
for (const list of Object.values(EX)) for (const it of list) if (it.t === 'tab' && it.a?.length === 6 && !TABLES[it.verb] && !it.a.some((f) => /\s/.test(f))) TABLES[it.verb] = it.a;
// Weitere regelmäßige Verben, damit „Nosotros quedo …“ auffällt.
// Verben, deren Formen auch Nomen sind (charla, forma, uso, repaso, recibo, mando), bleiben bewusst draußen.
const ENDINGS = { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] };
for (const inf of ['quedar', 'necesitar', 'practicar', 'organizar', 'preparar', 'comprender', 'escribir']) {
  const k = inf.slice(-2);
  if (!TABLES[inf]) TABLES[inf] = ENDINGS[k].map((e) => inf.slice(0, -2) + e);
}
const ALL_FORMS = new Set(Object.values(TABLES).flat());
// Form → [{ verb, p }] (p = Person 0–5); „como“ und „lee“ sind mehrdeutig/kurz und werden nicht als Subjekt-Verb geprüft
const FORMS = new Map();
for (const [verb, a] of Object.entries(TABLES)) a.forEach((f, p) => {
  if (['como', 'sal', 'lee', 'nada', 'canto'].includes(f)) return;
  (FORMS.get(f) || FORMS.set(f, []).get(f)).push({ verb, p });
});
const PERSON_DE = ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos / ellas'];
const PRON = { yo: 0, 'tú': 1, 'él': 2, ella: 2, usted: 2, nosotros: 3, nosotras: 3, vosotros: 4, vosotras: 4, ellos: 5, ellas: 5, ustedes: 5 };
const ADV = new Set(['no', 'también', 'siempre', 'normalmente', 'nunca', 'ya', 'ahora', 'hoy', 'mañana', 'casi', 'a', 'veces', 'todavía']);
const PREP = new Set(['con', 'en', 'de', 'a', 'para', 'por', 'sin', 'desde', 'hasta', 'entre', 'sobre', 'y', 'e', 'o', 'que', 'del', 'al', 'como', 'cerca', 'lejos', 'lado', 'delante', 'detrás', 'enfrente']);
// Zeitangaben können vor dem Verb stehen, ohne Subjekt zu sein (El domingo voy …)
const TIME_N = /^(lunes|martes|miércoles|miercoles|jueves|viernes|sábados?|sabados?|domingos?|fines?|días?|dias?|semanas?|mañanas?|tardes?|noches?|veranos?|inviernos?|años?|mes(es)?|vacaciones|recreos?)$/;

// ---------- Nomen: Geschlecht und Zahl (grob) ----------
const MASC = new Set(['día', 'dia', 'mapa', 'problema', 'idioma', 'sofá', 'planeta', 'clima', 'parque', 'coche', 'hombre', 'padre', 'cine', 'nombre', 'deporte', 'restaurante', 'puente', 'tomate', 'chocolate', 'bar', 'hotel', 'jardín', 'autobús', 'tren', 'avión', 'país', 'café', 'árbol', 'color', 'profesor', 'mar', 'pueblo', 'barrio', 'instituto', 'colegio', 'polideportivo', 'museo', 'centro', 'perro', 'gato', 'hermano', 'abuelo', 'tío', 'primo', 'amigo', 'piso', 'mes', 'lugar', 'móvil', 'ordenador', 'estadio', 'aeropuerto', 'zumo', 'refresco', 'bocadillo', 'queso', 'tráfico', 'ruido', 'río', 'lago', 'monumento', 'supermercado', 'mercado', 'hospital', 'edificio', 'estudiante', 'deber', 'deberes']);
const FEM = new Set(['mano', 'foto', 'moto', 'radio', 'calle', 'noche', 'clase', 'gente', 'tarde', 'leche', 'madre', 'ciudad', 'nariz', 'flor', 'catedral', 'estación', 'habitación', 'televisión', 'piscina', 'plaza', 'casa', 'tienda', 'iglesia', 'playa', 'música', 'hermana', 'abuela', 'tía', 'prima', 'amiga', 'familia', 'profesora', 'cafetería', 'biblioteca', 'escuela', 'calle', 'parada', 'pizza', 'fruta', 'naranja', 'gata', 'perra', 'mascota', 'región', 'capital', 'universidad', 'gente']);
const SG_S = new Set(['cumpleaños', 'paraguas', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'autobús', 'país', 'mes', 'inglés', 'francés', 'japonés', 'portugués', 'tenis', 'virus', 'análisis', 'gas', 'compás']);
function noun(w) {
  if (!w || w.length < 3) return null;
  let base = w, pl = false;
  if (w.endsWith('s') && !SG_S.has(w)) {
    pl = true;
    const s1 = w.slice(0, -1);
    base = MASC.has(s1) || FEM.has(s1) ? s1 : /[^aeiouáéíóú]es$/.test(w) ? w.slice(0, -2) : s1;
    if (base.endsWith('ion')) base = base.replace(/ion$/, 'ión');
  }
  let g = null;
  if (MASC.has(base)) g = 'm'; else if (FEM.has(base)) g = 'f';
  else if (/(ción|sión|dad|tad|tud)$/.test(base)) g = 'f';
  else if (base.endsWith('o')) g = 'm';
  else if (base.endsWith('a')) g = 'f';
  return { g, pl };
}

// ---------- Begleiter ----------
const DET = {
  el: ['m', false], la: ['f', false], los: ['m', true], las: ['f', true], un: ['m', false], una: ['f', false], unos: ['m', true], unas: ['f', true],
  este: ['m', false], esta: ['f', false], estos: ['m', true], estas: ['f', true],
  nuestro: ['m', false], nuestra: ['f', false], nuestros: ['m', true], nuestras: ['f', true],
  mi: [null, false], tu: [null, false], su: [null, false], mis: [null, true], tus: [null, true], sus: [null, true],
};

// ---------- Adjektive mit -o/-a (Geschlecht prüfbar) und andere (nur Zahl prüfbar) ----------
const ADJ_OA = /^(simpátic|simpatic|antipátic|alt|baj|guap|fe|tímid|timid|divertid|aburrid|seri|estrict|tranquil|ruidos|modern|antigu|bonit|pequeñ|delgad|rubi|moren|list|maj|pesad|abiert|perezos|nuev|viej|limpi|suci|famos|precios|cariños|creativ|buen|mal|car|barat|históric|blanc|negr|roj|amarill|precios|típic|tipic|perfect|ocupad|cansad|content|enfadad|nervios|preparad|abiert|cerrad|llen|vací)(o|a|os|as)$/;
const ADJ_INV = /^(inteligente|interesante|grande|alegre|amable|sociable|responsable|agradable|increíble|horrible|verde|joven|jóvenes|mayor|menor|genial|especial|azul|gris|fácil|difícil|feliz|popular|normal|importante|enorme|elegante)(s|es)?$/;
const INTENS = new Set(['muy', 'bastante', 'tan', 'demasiado', 'super', 'súper']);
const COPULA = new Set(['es', 'son', 'está', 'están', 'era', 'parece', 'parecen']);

function adjInfo(w) {
  const m = w.match(ADJ_OA);
  if (m) return { g: m[2].startsWith('o') ? 'm' : 'f', pl: m[2].endsWith('s'), oa: true, stem: m[1] };
  const k = w.match(ADJ_INV);
  if (k) return { g: null, pl: !!k[2] || w === 'jóvenes', oa: false, stem: k[1] };
  return null;
}
const adjForm = (a, g, pl) => a.oa ? a.stem + (g === 'm' ? 'o' : 'a') + (pl ? 's' : '') : null;

// ---------- Tokens ----------
function tokens(text) {
  const out = [];
  for (const m of text.matchAll(/[\p{L}]+|\d+|[¿?¡!.,;:()]/gu)) out.push({ o: m[0], w: m[0].toLowerCase(), i: m.index, word: /\p{L}/u.test(m[0]) });
  return out;
}
const isInf = (w) => /(ar|er|ir|ír)(se|me|te|nos|os|lo|la|le|los|las|les)?$/.test(w);

/**
 * Typische Fehler in einem Satz finden.
 * @param {string} text
 * @param {{topic?: string, bad?: Array<[string, string]>, persons?: object}} it  Aufgabe (topic = Station, persons = Optionen für checkPersons)
 * @param {(src: string) => RegExp} re  Regex-Bauer für Muster (z. B. needRe aus exercises2.js)
 * @returns {Array<{at: string, msg: string}>}
 */
export function checkSentence(text, it = {}, re = (s) => new RegExp(s, 'iu')) {
  const out = [];
  const seen = new Set();
  const add = (at, msg) => { const k = at.toLowerCase() + '|' + msg; if (!seen.has(k)) { seen.add(k); out.push({ at, msg }); } };
  const T = tokens(text);
  const W = (k) => (T[k] && T[k].word ? T[k].w : null);
  const span = (a, b) => text.slice(T[a].i, T[b].i + T[b].o.length);

  for (let k = 0; k < T.length; k++) {
    const w = W(k);
    if (!w) continue;
    const prev = W(k - 1);

    // 0 Hunderter passen sich an das Nomen an (quinientas alumnos → quinientos alumnos)
    if (/(cient|inient)(os|as)$/.test(w) && W(k + 1) && !FORMS.has(W(k + 1)) && !NUMW.includes(W(k + 1)) && !/^(mil|y)$/.test(W(k + 1))) {
      const nn = noun(W(k + 1));
      if (nn && nn.g === 'f' && w.endsWith('os')) add(span(k, k + 1), `${w.replace(/os$/, 'as')}: Vor einem weiblichen Nomen (${W(k + 1)}) steht die weibliche Form.`);
      if (nn && nn.g === 'm' && w.endsWith('as')) add(span(k, k + 1), `${w.replace(/as$/, 'os')}: Vor einem männlichen Nomen (${W(k + 1)}) steht die männliche Form.`);
    }

    // 1a Pronomen + Verb (yo está). „X y yo“ → nosotros
    if (w in PRON) {
      let j = k + 1;
      while (W(j) && ADV.has(W(j)) && W(j) !== 'a') j++;
      if (W(j) === 'a' && W(j + 1) === 'veces') j += 2;
      const f = FORMS.get(W(j));
      if (f) {
        const want = prev === 'y' && w === 'yo' ? 3 : (prev === 'y' ? null : PRON[w]);
        if (want != null && !f.some((x) => x.p === want)) {
          const right = TABLES[f[0].verb][want];
          add(span(prev === 'y' && w === 'yo' ? k - 1 : k, j), prev === 'y' && w === 'yo'
            ? `„… y yo“ ist „wir“: Das Verb steht in der nosotros-Form (${right}).`
            : `Zu ${w} gehört die Form ${right}.`);
        }
      }
    }

    // 2c mi/mis + Nomen (zuerst: wenn der Begleiter schon falsch ist, keine Folgefehler melden)
    if (['mi', 'tu', 'su', 'mis', 'tus', 'sus'].includes(w) && W(k + 1) && !FORMS.has(W(k + 1))) {
      const nn = noun(W(k + 1));
      const pl = w.endsWith('s');
      if (nn && nn.pl !== pl && nn.g) { add(span(k, k + 1), pl ? `Vor einem Nomen im Singular steht ${w.slice(0, -1)}.` : `Vor einem Nomen im Plural steht ${w}s.`); continue; }
    }
    const isDet = w in DET && !(w === 'un' && W(k + 1) === 'poco');

    // 1b Begleiter + Nomen (+ Adjektiv) + Verb (mis padres está)
    if (isDet && !PREP.has(prev || '') && W(k + 1)) {
      const n = W(k + 1);
      if (!TIME_N.test(n) && !FORMS.has(n)) {
        let j = k + 2;
        if (W(j) && adjInfo(W(j))) j++;
        if (W(j) === 'no') j++;
        const f = FORMS.get(W(j));
        const pl = DET[w][1];
        if (f && W(j + 1) !== 'y' && W(k + 2) !== 'y') {
          const want = pl ? 5 : 2;
          if (!f.some((x) => x.p === want) && f.some((x) => x.p !== 0)) {
            add(span(k, j), `${pl ? 'Mehrere Personen oder Dinge' : 'Eine Person oder Sache'} → Verb in der ${pl ? 'ellos' : 'él/ella'}-Form (${TABLES[f[0].verb][want]}).`);
          }
        }
      }
    }

    // 2a Adjektiv-Angleichung: Begleiter + Nomen + (muy) + Adjektiv  /  … + es/son/está + (muy) + Adjektiv (+ y Adjektiv)
    if (isDet && W(k + 1)) {
      const nn = noun(W(k + 1));
      const [dg, dpl] = DET[w];
      const g = dg || nn?.g;
      const pl = dpl;
      const subj = !PREP.has(prev || ''); // „la casa de mis abuelos es …“: mis abuelos ist nicht das Subjekt
      {
        let j = k + 2;
        const check = (from) => {
          let x = from;
          while (W(x)) {
            if (INTENS.has(W(x))) { x++; continue; }
            if (W(x) === 'un' && W(x + 1) === 'poco') { x += 2; continue; }
            const a = adjInfo(W(x));
            if (!a) break;
            const badG = a.oa && g && a.g !== g;
            const badN = a.pl !== pl;
            if (badG || badN) {
              const fix = adjForm(a, g || a.g, pl);
              add(T[x].o, `Das Adjektiv passt nicht zu „${span(k, k + 1)}“${fix ? ` → ${fix}` : pl ? ' → Plural' : ' → Singular'}.`);
            }
            x++;
            if ((W(x) === 'y' || W(x) === 'pero' || T[x]?.o === ',') && W(x + 1)) x++; else break;
          }
        };
        if (W(j) && (adjInfo(W(j)) || INTENS.has(W(j)))) check(j);
        else if (subj && W(j) && COPULA.has(W(j))) check(j + 1);
        else if (subj && W(j) === 'no' && COPULA.has(W(j + 1))) check(j + 2);
      }
    }

    // 2b mucho/poco + Nomen
    const mp = w.match(/^(much|poc)(o|a|os|as)$/);
    // „mucho esta semana“, „poco este año“: Demonstrativ und Zeitangaben sind kein Nomen, das mucho/poco bestimmt
    if (mp && W(k + 1) && !['más', 'menos', 'mejor', 'peor', 'este', 'esta', 'estos', 'estas', 'ese', 'esa', 'esos', 'esas', 'ahora', 'hoy'].includes(W(k + 1))) {
      const nn = noun(W(k + 1));
      if (nn && nn.g && !FORMS.has(W(k + 1)) && !isInf(W(k + 1)) && !adjInfo(W(k + 1))) {
        const right = mp[1] + (nn.g === 'm' ? 'o' : 'a') + (nn.pl ? 's' : '');
        if (right !== w) add(span(k, k + 1), `${mp[1] === 'much' ? 'mucho' : 'poco'} passt sich an das Nomen an → ${right} ${T[k + 1].o}.`);
      }
    }


    // 3 Infinitiv nach tener que / hay que / poder / querer / preferir
    if (w === 'que' && prev && (TABLES.tener.includes(prev) || prev === 'hay') && W(k + 1)) {
      const nx = W(k + 1);
      if (!isInf(nx)) add(span(k - 1, k + 1), `Nach ${prev} que steht der Infinitiv (z. B. hacer, ir, estudiar).`);
    }
    if (prev && [...TABLES.poder, ...TABLES.querer, ...TABLES.preferir].includes(prev) && ALL_FORMS.has(w) && !isInf(w)) {
      add(span(k - 1, k), `Nach ${prev} steht der Infinitiv, keine konjugierte Form.`);
    }
    if (prev && TABLES.tener.includes(prev) && W(k) === 'de' && W(k + 1) && isInf(W(k + 1))) {
      add(span(k - 1, k + 1), '„müssen“ heißt tener que + Infinitiv.');
    }

    // 4 hay + bestimmter Artikel, a el / de el, ser beim Ort, estar de + Herkunft, Alter
    if (w === 'hay' && ['el', 'la', 'los', 'las'].includes(W(k + 1))) add(span(k, k + 1), 'Nach hay steht kein bestimmter Artikel (el, la, los, las). Ort von etwas Bestimmtem: estar.');
    if (w === 'a' && T[k + 1]?.o === 'el') add(span(k, k + 1), 'a + el wird zu al.');
    if (w === 'de' && T[k + 1]?.o === 'el') add(span(k, k + 1), 'de + el wird zu del.');
    if (TABLES.ser.includes(w) && (['cerca', 'lejos', 'enfrente', 'delante', 'detrás'].includes(W(k + 1)) || (W(k + 1) === 'en' && ['el', 'la', 'los', 'las', 'mi', 'su', 'un', 'una'].includes(W(k + 2))))) {
      add(span(k, k + 1), 'Wo sich etwas befindet: estar (estoy, está, están …), nicht ser.');
    }
    if (TABLES.estar?.includes(w) && W(k + 1) === 'de' && T[k + 2] && /^\p{Lu}/u.test(T[k + 2].o)) add(span(k, k + 2), 'Herkunft: ser de (soy de, es de …).');
    if (TABLES.ser.includes(w) && T[k + 1] && (/^\d+$/.test(T[k + 1].o) || /^(diez|once|doce|trece|catorce|quince|dieci|veint|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa)/.test(W(k + 1) || '')) && /años/.test(text.slice(T[k + 1].i, T[k + 1].i + 40))) {
      add(span(k, k + 1), 'Das Alter sagt man mit tener: Tengo 16 años.');
    }

    // 5 falsche Stammwechsel / unregelmäßige Formen
    const WRONG = { quieremos: 'queremos', quieréis: 'queréis', tienemos: 'tenemos', tienéis: 'tenéis', puedemos: 'podemos', puedéis: 'podéis', vienemos: 'venimos', prefieremos: 'preferimos', cuestamos: 'costamos', juegamos: 'jugamos', pruebamos: 'probamos', quero: 'quiero', podo: 'puedo', preferro: 'prefiero', haco: 'hago', poneo: 'pongo', estó: 'estoy', váis: 'vais', vaís: 'vais', tieno: 'tengo', veno: 'vengo' };
    if (Object.hasOwn(WRONG, w)) add(T[k].o, `Richtige Form: ${WRONG[w]}.`);
  }

  // ¿ ¡ und Akzente bei Fragewörtern
  if (/\?/.test(text) && !/¿/.test(text)) add('?', 'Fragen beginnen im Spanischen mit ¿.');
  if (/!/.test(text) && !/¡/.test(text)) add('!', 'Ausrufe beginnen im Spanischen mit ¡.');
  for (const m of text.matchAll(/¿\s*(que|donde|adonde|cuanto|cuanta|cuantos|cuantas|como|cual|quien|cuando)(?=[^\p{L}]|$)/giu)) {
    const acc = { que: 'qué', donde: 'dónde', adonde: 'adónde', cuanto: 'cuánto', cuanta: 'cuánta', cuantos: 'cuántos', cuantas: 'cuántas', como: 'cómo', cual: 'cuál', quien: 'quién', cuando: 'cuándo' }[m[1].toLowerCase()];
    add(m[1], `Fragewörter haben einen Akzent: ${acc}.`);
  }

  // 6 Regeln der Station und der Aufgabe
  for (const [src, msg] of [...(TOPIC_RULES[it.topic] || []), ...(it.bad || [])]) {
    const m = text.match(re(src));
    if (m) add(m[0].trim() || m[0], msg);
  }
  // Person und Bezug (tú/vosotros ohne Bezug); Pronomen + Verb prüft schon Regel 1a
  for (const f of checkPersons(text, it.persons || { address: false })) add(f.at, f.msg);
  return out;
}

// ---------- Person und Bezug (für ganze Texte und einzelne Sätze) ----------
// Regelmäßige Verben aus dem Vokabelteil werden automatisch konjugiert (Präsens).
const END = { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] };
const NOT_VERB_INF = new Set(['ayer', 'mejor', 'peor', 'mayor', 'menor', 'lugar', 'hogar', 'alrededor', 'por', 'mar', 'bar', 'señor', 'interior', 'exterior', 'super', 'cualquier', 'mujer', 'placer', 'deber']);
const VERBS = { ...TABLES };
for (const v of VOCAB) {
  const inf = v.es.toLowerCase().split(/[\s,(/]/)[0].replace(/se$/, '');
  const m = inf.match(/^(\p{L}+?)(ar|er|ir)$/u);
  if (m && !VERBS[inf] && !NOT_VERB_INF.has(inf)) VERBS[inf] = END[m[2]].map((e) => m[1] + e);
}
// Wörter, die auch Nomen, Präpositionen o. Ä. sein können
const NOT_FORM = new Set(['para', 'como', 'nada', 'bajo', 'solo', 'sobre', 'entre', 'canto', 'casa', 'casas', 'paso', 'pasa', 'cena', 'compra', 'visita', 'baile', 'cuento', 'vino', 'libro', 'gana', 'ganas', 'gusto', 'cambio', 'deporte', 'sé']);
const plain = (x) => x.normalize('NFD').replace(/[̀-ͯ]/g, '');
const PFORMS = new Map(); // Form → [{ verb, p }]
const putForm = (f, verb, p) => (PFORMS.get(f) || PFORMS.set(f, []).get(f)).push({ verb, p });
for (const [verb, a] of Object.entries(VERBS)) a.forEach((f, p) => {
  if (NOT_FORM.has(f)) return;
  putForm(f, verb, p);
  if (p === 4 && plain(f) !== f) putForm(plain(f), verb, p); // paseais ohne Akzent
});
const NOUN_CTX = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'mi', 'tu', 'su', 'mis', 'tus', 'sus', 'este', 'esta', 'estos', 'estas', 'nuestro', 'nuestra', 'nuestros', 'nuestras', 'de', 'del', 'al', 'a', 'en', 'con', 'para', 'por', 'sin', 'muy', 'mucho', 'mucha', 'muchos', 'muchas', 'poco', 'poca', 'pocos', 'pocas', 'otro', 'otra', 'cada', 'buen', 'gran']);
const REFL = { me: 0, te: 1, nos: 3, os: 4, se: null };
const SUBJ = /(^|[^\p{L}])(yo|tú|él|ella|usted|nosotr[oa]s|vosotr[oa]s|ellos|ellas|ustedes)(?=[^\p{L}]|$)/iu;

/**
 * Prüft, ob die Verben zur gemeinten Person passen (Bezug).
 * @param {string} text
 * @param {{mode?: 'third' | 'any', address?: boolean}} opt
 *   mode 'third': Text beschreibt eine andere Person → Verben in der él/ella- oder ellos-Form erwartet
 *   address: true, wenn der Text jemanden mit tú anspricht (Nachricht, Antwort an eine Person)
 * Fragen (¿ … ?) und Sätze mit ausdrücklichem tú/vosotros/yo … werden nicht beanstandet.
 * @returns {Array<{at: string, msg: string}>}
 */
export function checkPersons(text, opt = {}) {
  const out = [];
  const seen = new Set();
  const sentences = text.replace(/[„“"«»][^„“"«»]*[„“"«»]/g, ' ').match(/[^.!?\n]+[.!?]*/g) || [];
  for (const sent of sentences) {
    if (/[¿?]/.test(sent)) continue;
    const explicit = SUBJ.test(sent);
    const toks = [...sent.matchAll(/\p{L}+/gu)].map((m) => ({ o: m[0], w: m[0].toLowerCase() }));
    for (let i = 0; i < toks.length; i++) {
      const { w } = toks[i];
      const prev = toks[i - 1]?.w;
      let refl = null;
      if (prev in REFL) refl = prev;
      else if (NOUN_CTX.has(prev)) continue;
      const cand = PFORMS.get(w);
      if (!cand) continue;
      let persons = [...new Set(cand.map((c) => c.p))];
      if (refl && REFL[refl] != null) persons = persons.filter((p) => p === REFL[refl]);
      if (!persons.length) continue;
      const verb = cand[0].verb, f = VERBS[verb];
      const at = refl ? `${toks[i - 1].o} ${toks[i].o}` : toks[i].o;
      const pre = refl ? 'se ' : '';
      if (seen.has(at.toLowerCase())) continue;
      if (opt.mode === 'third' && !explicit && persons.every((p) => [0, 1, 3, 4].includes(p))) {
        const pl = persons.every((p) => p >= 3);
        seen.add(at.toLowerCase());
        out.push({ at, msg: `Du beschreibst eine andere Person. Verb in der él/ella-Form: ${pre}${f[2]}${pl ? ` (bei mehreren Personen: ${pre}${f[5]})` : ''}.` });
        continue;
      }
      if (explicit) continue;
      const vos = persons.every((p) => p === 4);
      const tu = persons.every((p) => p === 1);
      if (vos || (tu && !opt.address)) {
        seen.add(at.toLowerCase());
        const ref = refl ? (p) => `${['me', 'te', 'se', 'nos', 'os', 'se'][p]} ${f[p]}` : (p) => f[p];
        out.push({ at, msg: `„${at}“ ist die ${vos ? 'vosotros-Form (ihr)' : 'tú-Form (du)'}. Wer ist gemeint? ich → ${ref(0)}, wir → ${ref(3)}, er/sie → ${ref(2)}.` });
      }
    }
  }
  return out;
}

// Zusätzliche Regeln je Station (Muster wie bei need; \\b = Wortgrenze mit Akzenten, wenn needRe benutzt wird)
export const TOPIC_RULES = {
  'imp-reg': [
    ['\\b(?:com|viv|le|volv|ten|sab|quer|sal|hac|beb|escrib|decid|recib)(?:aba|abas|aban|ábamos|abais)\\b', 'Verben auf -er/-ir haben im Imperfecto -ía, -ías … (nicht -aba).'],
    ['\\b\\p{L}+(?:abamos)\\b', 'Bei -ar steht in der 1. Person Plural ein Akzent: -ábamos.'],
    ['\\b(?:vivia|vivias|vivian|comia|comias|comian|volvia|volvias|volvian|tenia|tenias|tenian|sabia|sabias|sabian|queria|querias|querian|salia|salias|salian|hacia|hacias|hacian|leia|leias|leian)\\b', 'Bei -er/-ir-Verben hat das Imperfecto einen Akzent auf dem í: vivía, comía, volvía …'],
    ['\\b\\p{L}+(?:iamos|iais)\\b', 'Imperfecto bei -er/-ir: -íamos, -íais (mit Akzent auf dem í).'],
  ],
  'imp-irr': [
    ['\\b(?:eramos|ibamos)\\b', 'éramos und íbamos haben einen Akzent.'],
    ['\\b(?:vía|vías|vían|veiamos|veiais|veia|veias|veian)\\b', 'Das Imperfecto von ver heißt veía, veías, veía, veíamos, veíais, veían.'],
    ['\\b(?:erabamos|erábamos|erabais|eraba|erabas|eraban|ibaba|ibabas|ibaban|ibábamos)\\b', 'Unregelmäßig sind nur ser (era, éramos …) und ir (iba, íbamos …).'],
  ],
  'imp-uso': [
    ['\\b(?:antes|en aquel tiempo|siempre|normalmente|todos los días|todos los (?:sábados|domingos|veranos|fines de semana))\\s+(?:fui|fue|fuimos|fueron|hice|hizo|hicimos|estuve|estuvo|estuvimos|vi|vio|vimos)\\b', 'Nach Signalwörtern wie antes oder siempre steht das Imperfecto (era, iba, hacía …), nicht das Indefinido.'],
    ['\\b(?:eramos|ibamos)\\b', 'éramos und íbamos haben einen Akzent.'],
  ],
  'imp-refl': [
    ['\\byo\\s+(?:te|se|nos|os)\\s+\\p{L}+(?:aba|abas|aban|ía|ías|ían)\\b', 'Zu yo gehört das Pronomen me: yo me levantaba.'],
    ['\\btú\\s+(?:me|se|nos|os)\\s+\\p{L}+(?:aba|abas|aban|ía|ías|ían)\\b', 'Zu tú gehört das Pronomen te: tú te lavabas.'],
    ['\\bnosotros\\s+(?:me|te|se|os)\\s+\\p{L}+', 'Zu nosotros gehört das Pronomen nos: nosotros nos lavábamos.'],
    ['\\bvosotros\\s+(?:me|te|se|nos)\\s+\\p{L}+', 'Zu vosotros gehört das Pronomen os: vosotros os bañabais.'],
    ['\\bnos\\s+\\p{L}+(?:aba|abas|aban|ía|ías|ían)\\b', 'Nach nos steht die 1. Person Plural: -ábamos, -íamos.'],
    ['\\b\\p{L}+(?:abamos)\\b', 'Bei -ar steht in der 1. Person Plural ein Akzent: -ábamos.'],
  ],
  indef: [
    ['\\b(?:fuí|fué|vió|dió|hizó|dijó)\\b', 'fui, fue, vio, dio, hizo, dijo haben keinen Akzent.'],
    ['\\b(?:estuvemos|tuvemos|hicemos|dijemos|pudemos)\\b', 'Richtige Formen: estuvimos, tuvimos, hicimos, dijimos, pudimos.'],
    ['\\b(?:dijieron|dijiste?mos|dijeran)\\b', 'decir: dijeron (3. Person Plural).'],
    ['\\b(?:hací|hacé|hacio|hicí)\\b', 'hacer: hice, hiciste, hizo, hicimos, hicisteis, hicieron.'],
    ['\\b(?:estuví|estube|estubo|tuví|tube|tubo|pudí|pudó)\\b', 'estuve, tuve, pude (mit u, nicht mit Akzent).'],
    ['\\b(?:ayer|anoche|el (?:sábado|domingo|lunes|martes|miércoles|jueves|viernes) pasado|el verano pasado|aquel día)\\s+(?:\\p{L}+\\s+)?(?:iba|íbamos|ibamos|estaba|estábamos|hacía|veía|veíamos)\\b', 'Ein einzelnes Ereignis (ayer, aquel día …) steht im Indefinido: fui, fuimos, estuve, hice, vi …'],
  ],
  'imp-indef': [
    ['\\bde (?:repente|pronto)\\s+(?:era|eran|estaba|estaban|hacía|iba|iban|veía)\\b', 'Nach de repente / de pronto kommt ein neues Ereignis: Indefinido (sonó, llegó, empezó …).'],
    ['\\bmientras\\s+(?:\\p{L}+\\s+)?(?:fui|fuimos|hice|hicimos|estuve|estuvimos|vi|vimos|llegó|llegué)\\b', 'Nach mientras steht meist das Imperfecto: was gleichzeitig lief.'],
  ],
  todo: [
    ['\\btod[oa]s?\\s+(?:día|días|noche|noches|tarde|tardes|semana|semanas|mañana|mañanas|verano|veranos|mes|meses)\\b', 'Nach todo steht ein Begleiter: todo el día, toda la noche, todos los días, todas las tardes …'],
    ['\\btodo\\s+(?:la|los|las)\\b|\\btoda\\s+(?:el|los|las)\\b|\\btodos\\s+(?:el|la|las)\\b|\\btodas\\s+(?:el|la|los)\\b', 'todo gleicht sich an das Nomen an: todo el, toda la, todos los, todas las.'],
  ],
  'lo-adj': [
    ['\\blo\\s+(?:buena|buenas|buenos|mala|malas|malos|bonita|bonitas|bonitos|divertida|divertidas|divertidos|importantes)\\b', 'Nach lo bleibt das Adjektiv männlich Singular: lo bueno, lo malo, lo bonito, lo importante.'],
    ['\\blo\\s+(?:mejores|peores)\\b', 'lo mejor und lo peor bleiben im Singular.'],
    ['\\blo\\s+mas\\b', 'más hat einen Akzent.'],
    ['\\b(?:la|el|los|las)\\s+(?:mejor|peor)\\s+(?:fue|era|es)\\b', 'Das Beste / das Schlimmste heißt lo mejor / lo peor.'],
  ],
};

// Prüffragen zum Vergleich mit dem Beispiel, je Station (Schritt nach der automatischen Prüfung)
export const COMPARE = {
  'imp-reg': ['Die Endung passt zur Person (-aba, -abas …; -ía, -ías …).', 'Akzente stehen richtig: -ábamos bei -ar, -ía in allen Personen bei -er/-ir.'],
  'imp-irr': ['era, iba, veía passen zur Person (éramos, íbamos, veíamos …).', 'Die Akzente bei éramos, íbamos und veía sind gesetzt.'],
  'imp-uso': ['Das Imperfecto beschreibt, wie etwas war oder was man immer wieder tat.', 'Ein Signalwort (antes, siempre, todos los días …) passt zur Zeitform.'],
  'imp-refl': ['Das Reflexivpronomen passt zur Person (me, te, se, nos, os, se).', 'Das Pronomen steht vor dem Verb, die Verbform passt zur Person.'],
  indef: ['Das Indefinido erzählt ein einzelnes, abgeschlossenes Ereignis.', 'Die Form passt zur Person und die Akzente stimmen (hablé, habló – aber fui, fue, vi).'],
  'imp-indef': ['Hintergrund und Beschreibung stehen im Imperfecto, das neue Ereignis im Indefinido.', 'Signalwörter (de repente, un día, entonces, cuando) passen zur Zeitform.'],
  todo: ['todo gleicht sich an das Nomen an (todo el, toda la, todos los, todas las).', 'Nach todo steht ein Begleiter.'],
  'lo-adj': ['Nach lo bleibt das Adjektiv männlich Singular (lo bueno, lo bonito).', 'Mit Steigerung: lo mejor, lo peor, lo más + Adjektiv.'],
};
export const COMPARE_ALL = 'Akzente, ¿ … ? und ¡ … ! stimmen.';

// ---------- Plausibilität: ist das überhaupt ein spanischer Satz mit bekannten Wörtern? ----------
const FUNC = 'a al algo allí aquí así bien bastante cada casi con como cómo cuál cuándo cuánto cuánta cuántos cuántas cuando de del donde dónde el ella ellas ellos en entre es esa ese eso esta están estar este esto estos estas estoy estás fin hay hasta la las le les lo los más mas me mi mis mucho mucha muchos muchas muy ni no nos nosotros nosotras nuestro nuestra nuestros nuestras o os otro otra otros otras para pero poco poca pocos pocas por porque que qué se si sí sin sobre son soy su sus también tan tanto te tengo tiene tienen tienes tenemos todo toda todos todas tu tus un una unos unas va vamos van voy y yo tú él usted ustedes vosotros vosotras ya ahora hoy mañana siempre nunca normalmente a veces después antes luego entonces mejor peor mal menos mismo misma ser estoy cerca lejos lado delante detrás enfrente derecha izquierda sur norte este oeste centro'.split(' ');
const NUMW = 'cero uno una un dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintiún veintiuna veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve treinta cuarenta cincuenta sesenta setenta ochenta noventa cien ciento mil primero segundo tercero euro euros kilómetro kilómetros metro metros años año'.split(' ');
const stem = (w) => plain(w.toLowerCase()).replace(/(es|s)$/, '').replace(/[aoe]$/, '');
const KNOWN = new Set();
const addKnown = (str) => { for (const m of String(str).matchAll(/\p{L}+/gu)) KNOWN.add(stem(m[0])); };
// Grundwortschatz der Klassen 8 bis 10 (Alltag, Familie, Schule, Freizeit, Reisen), damit die Prüfung eigene Sätze nicht als „unbekannt“ abstempelt
const BASE = 'abuelo abuela abuelos padre madre padres hermano hermana hermanos primo prima primos tío tía tíos familia amigo amiga amigos amigas chico chica chicos chicas niño niña niños niñas gente persona personas profesor profesora clase colegio instituto escuela casa piso habitación cocina jardín calle ciudad pueblo barrio centro parque plaza playa mar isla montaña campo río puerto hotel restaurante bar tienda mercado supermercado cine museo biblioteca estación aeropuerto autobús tren coche bici bicicleta avión barco viaje viajes vacaciones verano invierno primavera otoño día días noche noches mañana tarde tardes semana semanas mes año años hora horas minuto fin domingo sábado lunes martes miércoles jueves viernes ayer anoche hoy ahora luego después antes siempre nunca todavía ya pronto tarde temprano comida cena desayuno almuerzo pan queso leche agua café té fruta verdura carne pescado pizza helado bocadillo tapa tapas bebida bebidas dulce dinero euros euro precio móvil ordenador tele televisión música canción película películas libro libros foto fotos mensaje mensajes correo carta deporte fútbol baloncesto tenis natación piscina fiesta fiestas cumpleaños regalo juego juegos tiempo calor frío sol lluvia viento nieve cielo estrella estrellas luz color colores grande pequeño pequeña bonito bonita feo fea bueno buena malo mala nuevo nueva viejo vieja antiguo antigua moderno moderna joven jóvenes mayor simpático simpática divertido divertida aburrido aburrida cansado cansada contento contenta triste feliz tranquilo tranquila ruidoso ruidosa rápido lento largo larga corto corta alto alta bajo baja fácil difícil importante interesante especial diferente igual mismo mucho poco bastante demasiado muy más menos mejor peor mayor menor ser estar tener hacer ir venir ver mirar oír escuchar hablar decir contar preguntar contestar llamar llegar salir entrar volver llevar traer coger tomar comer beber cenar desayunar cocinar comprar vender pagar costar buscar encontrar perder olvidar recordar pensar creer saber conocer querer poder deber necesitar gustar encantar preferir empezar terminar acabar jugar bailar cantar nadar correr caminar viajar visitar pasear descansar dormir despertar levantar acostar lavar duchar vestir trabajar estudiar aprender enseñar leer escribir dibujar practicar ayudar esperar vivir nacer morir cambiar abrir cerrar poner dejar seguir parecer ocurrir pasar llover nevar sonar durar llamarse sentir sentirse gritar reír enfadar bañar quitar mandar probar dar'.split(' ');
FUNC.concat(NUMW, BASE).forEach(addKnown);
// Vergangenheitsformen: Imperfecto und Indefinido aller regelmäßigen Verben aus dem Grundwortschatz und dem Vokabelteil, dazu die unregelmäßigen Formen
const IMPF = { ar: ['aba', 'abas', 'ábamos', 'abais', 'aban'], er: ['ía', 'ías', 'íamos', 'íais', 'ían'], ir: ['ía', 'ías', 'íamos', 'íais', 'ían'] };
const INDF = { ar: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'], er: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'], ir: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'] };
for (const inf of [...BASE, ...VOCAB.map((v) => v.es.toLowerCase().split(/[\s,(/]/)[0].replace(/se$/, ''))]) {
  const m = inf.match(/^(\p{L}{2,}?)(ar|er|ir)$/u);
  if (m) [...IMPF[m[2]], ...INDF[m[2]]].forEach((e) => addKnown(m[1] + e));
}
'fui fuiste fue fuimos fuisteis fueron estuve estuviste estuvo estuvimos estuvisteis estuvieron hice hiciste hizo hicimos hicisteis hicieron dije dijiste dijo dijimos dijisteis dijeron pude pudiste pudo pudimos pudisteis pudieron tuve tuviste tuvo tuvimos tuvisteis tuvieron vi viste vio vimos visteis vieron era eras éramos erais eran iba ibas íbamos ibais iban veía veías veíamos veíais veían hacía hacías hacíamos hacíais hacían'.split(' ').forEach(addKnown);
for (const v of VOCAB) addKnown(v.es);
for (const list of Object.values(EX)) for (const x of list) { if (x.model) addKnown(x.model); if (x.a) [].concat(x.a).forEach((y) => typeof y === 'string' && addKnown(y)); }
for (const list of Object.values(EX2)) for (const x of list) { if (x.model) addKnown(x.model); if (x.t === 'cloze') addKnown(x.text.replace(/\{([^|}]*)\|[^}]*\}/g, '$1')); if (x.t === 'order') addKnown(x.a.join(' ')); }
for (const f of ALL_FORMS) addKnown(f);
for (const arr of Object.values(VERBS)) arr.forEach(addKnown);
const COUNT_OK = new Set(['de', 'la', 'el', 'y', 'en', 'a', 'que', 'un', 'una', 'los', 'las', 'mucho', 'es', 'son', 'hay', 'muy', 'mi', 'mis', 'con', 'no', 'del', 'al']);

/**
 * Grobe Plausibilitätsprüfung: Mehr als die Hälfte unbekannter Wörter oder dasselbe Wort dreimal
 * → kein sinnvoller spanischer Satz. Eigennamen (Großbuchstabe mitten im Satz) zählen nicht mit.
 * @returns {string|null} Hinweis oder null
 */
export function plausibility(text) {
  const T = tokens(text).filter((t) => t.word);
  if (!T.length) return null;
  const cnt = {};
  for (const t of T) cnt[t.w] = (cnt[t.w] || 0) + 1;
  const rep = Object.entries(cnt).find(([w, n]) => n >= 3 && !COUNT_OK.has(w));
  if (rep) return `Das Wort „${rep[0]}“ steht dreimal. Schreib einen richtigen Satz mit verschiedenen Wörtern.`;
  const words = T.filter((t, i) => !(i > 0 && /^\p{Lu}/u.test(t.o)));
  const unknown = words.filter((t) => !KNOWN.has(stem(t.w)));
  if (words.length && unknown.length / words.length > 0.5) {
    return `Die Seite erkennt die meisten Wörter nicht (z. B. „${unknown[0].o}“). Schreib einen Satz auf Spanisch mit Wörtern aus dem aktuellen Thema.`;
  }
  return null;
}

/** Zahl als Wort enthalten? (Aufgaben, die „Schreib die Zahl als Wort“ verlangen) */
export const hasNumberWord = (text) => tokens(text).some((t) => t.word && (NUMW.includes(t.w) || /(cient|inient)(os|as)$/.test(t.w) || /^(veinti|dieci)\p{L}+$/u.test(t.w)));
