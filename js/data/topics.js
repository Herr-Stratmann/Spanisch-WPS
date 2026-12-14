// TODO: Grammatikthemen für den WPS-Kurs (Klasse 9/10) eintragen, sobald Lehrwerk/Themen feststehen.

export const AREAS = [
  { id: 'hoeren', es: 'Comprensión auditiva', de: 'Hörverstehen', icon: '🎧' },
  { id: 'wg', es: 'Vocabulario y gramática', de: 'Wortschatz und Grammatik', icon: '🧩' },
  { id: 'schreiben', es: 'Producción de textos', de: 'Textproduktion', icon: '✍️' },
];

export const GRAMMAR = [
  // {
  //   id: 'thema1', es: '…', de: '…', ref: '…',
  //   can: '…',
  //   explain: ['…'],
  //   ojo: '…',
  // },
];

export const VOCAB_TOPIC = {
  id: 'vocab', es: 'Vocabulario', de: 'Vokabeln', ref: '',
  can: 'Der Wortschatz des aktuellen Themas.',
};

export const HOEREN_CAN = [
  { id: 'h1', short: 'Worum geht es?', text: 'Nachrichten und Gespräche verstehen.' },
  { id: 'h2', short: 'Infos und Details heraushören', text: 'Erst das Thema erfassen, dann gezielt Informationen und Details heraushören.' },
];

export const SCHREIBEN_CAN = [
  { id: 's1', short: 'Mich vorstellen', text: 'Mich vorstellen (Name, Alter, Herkunft, Sprachen, Schule oder Arbeit).' },
];

export const grammarById = (id) => GRAMMAR.find((g) => g.id === id);
