// TODO: Wortschatz für den WPS-Kurs (Klasse 9/10) eintragen, sobald Lehrwerk/Themen feststehen.
// Format: [spanisch, deutsch, optionen]
//   optionen.a  = Liste akzeptierter Antworten beim Tippen (sonst automatisch aus "spanisch")
//   optionen.mc = true → nur Auswahl-Modus (z. B. Wendungen mit "…")

export const SECTIONS = [
  // { id: 'thema1', title: '…', sub: '…', page: '…' },
];

const RAW = {
  // thema1: [
  //   ['el ejemplo', 'das Beispiel'],
  // ],
};

const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const VOCAB = [];
for (const [sec, list] of Object.entries(RAW)) {
  for (const [es, de, opt = {}] of list) {
    VOCAB.push({ id: sec + ':' + slug(es), sec, es, de, a: opt.a || null, mc: !!opt.mc });
  }
}

export const vocabBySection = (sec) => VOCAB.filter((v) => v.sec === sec);
