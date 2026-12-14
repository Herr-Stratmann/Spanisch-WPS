// Probeklausur: ein Eintrag mit drei Teilen (Hören, Wortschatz und Grammatik, Schreiben), eigene Situationen.
// Der Hörteil nutzt die vorhandenen MP3s und ihre Fragen (kein neues Audio nötig).

export const PROBE_MINUTES = 45;

// ---------- Teil 2: Wortschatz und Grammatik ----------
// Aufgabentypen: sel (Auswahl aus Liste), gap (tippen, mehrere Lösungen möglich), cloze (Text mit {Lösung|Hinweis}), fix (Satz verbessern)
// topic = Grammatik-Station (Verweis in der Auswertung), voc = Wortschatz
// TODO: Aufgaben für den WPS-Kurs eintragen, sobald die Themen feststehen.
export const PROBE_WG = [
];

// ---------- Teil 3: Schreiben ----------
// TODO: Schreibanlass für die Probeklausur eintragen.
export const PROBE_WRITE = {
  es: 'Escribe un mensaje.', min: 45,
  de: '',
  points: [
  ],
  selfcheck: [
  ],
  topics: [],
};
