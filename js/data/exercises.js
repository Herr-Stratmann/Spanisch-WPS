// Übungen zu Wortschatz und Grammatik. Alle Sätze sind eigene Einzelsätze.
// Typen:
//   gap: { t:'gap', q:'Satz mit ___', h:'Hinweis', a:['Lösung', 'Alternative'], e:'Erklärung (optional)' }
//   mc:  { t:'mc', q:'Frage', o:['richtig', 'falsch', …], e:'…' }   → die ERSTE Option ist richtig (wird gemischt)
//   tab: { t:'tab', verb:'querer', a:[6 Formen] }                      → Konjugationstabelle

export const PERSONS = ['yo', 'tú', 'él / ella', 'nosotros/-as', 'vosotros/-as', 'ellos / ellas'];

// TODO: Übungen je Grammatikstation eintragen, sobald die Themen für WPS feststehen (Schlüssel = GRAMMAR-id aus topics.js).
export const EX = {
};

// ---------- Zahlen: werden zufällig erzeugt ----------
const U = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
  'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco',
  'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const T = { 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa' };
const H = { 1: 'ciento', 2: 'doscientos', 3: 'trescientos', 4: 'cuatrocientos', 5: 'quinientos', 6: 'seiscientos', 7: 'setecientos', 8: 'ochocientos', 9: 'novecientos' };

export function numEs(n) {
  if (n < 30) return U[n];
  if (n < 100) { const t = Math.floor(n / 10) * 10, u = n % 10; return u ? `${T[t]} y ${U[u]}` : T[t]; }
  if (n === 100) return 'cien';
  if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return r ? `${H[h]} ${numEs(r)}` : H[h]; }
  const k = Math.floor(n / 1000), r = n % 1000;
  const head = k === 1 ? 'mil' : `${numEs(k)} mil`;
  return r ? `${head} ${numEs(r)}` : head;
}

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
function randomNumber() {
  const r = Math.random();
  if (r < 0.55) return rnd(11, 99);
  if (r < 0.65) return [100, 16, 21, 22, 23, 26][rnd(0, 5)];
  if (r < 0.9) return rnd(101, 999);
  return rnd(1000, 2100);
}

export function numberItems(count = 8) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const n = randomNumber();
    if (i % 2 === 0) out.push({ t: 'gap', q: `Schreibe die Zahl aus: <b>${n}</b>`, a: [numEs(n)] });
    else {
      // Verwechslungsgefahr: Zahlendreher und Nachbarzehner
      const s = String(n);
      const cands = new Set([n]);
      if (s.length === 2 && s[0] !== s[1]) cands.add(Number(s[1] + s[0]));
      cands.add(n + 10 <= 2100 ? n + 10 : n - 10);
      cands.add(n > 10 ? n - 1 : n + 1);
      while (cands.size < 4) cands.add(n + rnd(-20, 20) || n + 3);
      out.push({ t: 'mc', q: `<i>${numEs(n)}</i> = ?`, o: [String(n), ...[...cands].filter((x) => x !== n && x >= 0).slice(0, 3).map(String)] });
    }
  }
  return out;
}
