// TODO: Hörtexte für den WPS-Kurs eintragen, sobald Themen feststehen.
// Sprecher-IDs verweisen auf TTS-Stimmen (siehe audio/README.md und tools/audio-manifest.json). Fehlt eine MP3, liest der Browser vor.
// Fragen in drei Stufen: global → selektiv → detail. Typen wie bei den Übungen (mc: erste Option richtig).

export const TEXTS = [
];

export const textById = (id) => TEXTS.find((t) => t.id === id);
