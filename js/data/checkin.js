// Check-in: kurze Standortbestimmung. Eigene Sätze, bewusst Einzelsätze ohne Dialog- oder Textrahmen.
// type: 'mc' (Auswahl) | 'gap' (Eintippen). topic: Grammatik-ID oder 'vocab:<abschnitt>'.

export const CHECKIN_ITEMS = [
  { topic: 'imp-reg', type: 'mc', q: 'Antes mi padre ___ en una fábrica.', options: ['trabajaba', 'trabajó', 'trabaja', 'trabajaban'], a: 'trabajaba' },
  { topic: 'imp-reg', type: 'gap', q: 'Nosotros ___ en la calle todos los días. <span class="hint">(jugar)</span>', a: ['jugábamos'] },
  { topic: 'imp-reg', type: 'mc', q: 'Yo ___ mucho dulce de pequeño.', options: ['comía', 'comaba', 'comeba', 'comió'], a: 'comía' },

  { topic: 'imp-irr', type: 'mc', q: 'Antes mi barrio ___ muy tranquilo.', options: ['era', 'fue', 'iba', 'eran'], a: 'era' },
  { topic: 'imp-irr', type: 'gap', q: 'Mis abuelos ___ al río cada sábado. <span class="hint">(ir)</span>', a: ['iban'] },
  { topic: 'imp-irr', type: 'mc', q: 'Yo no ___ el mar desde mi ventana.', options: ['veía', 'vía', 'veo', 'vi'], a: 'veía' },

  { topic: 'imp-uso', type: 'mc', q: 'Welches Signalwort passt zum Imperfecto?', options: ['todos los días', 'de repente', 'un día', 'ayer'], a: 'todos los días' },
  { topic: 'imp-uso', type: 'mc', q: 'Hacía frío y el mar estaba gris. Wofür steht das Imperfecto?', options: ['Beschreibung', 'neues Ereignis', 'einmalige Handlung'], a: 'Beschreibung' },
  { topic: 'imp-uso', type: 'gap', q: 'En aquel tiempo no ___ móviles. <span class="hint">(existir)</span>', a: ['existían'] },

  { topic: 'imp-refl', type: 'mc', q: 'Yo ___ siempre muy tarde.', options: ['me levantaba', 'se levantaba', 'me levantaban', 'te levantaba'], a: 'me levantaba' },
  { topic: 'imp-refl', type: 'gap', q: 'Nosotros ___ con agua fría. <span class="hint">(lavarse)</span>', a: ['nos lavábamos'] },
  { topic: 'imp-refl', type: 'mc', q: 'Mi hermano ___ por todo.', options: ['se enfadaba', 'me enfadaba', 'se enfadaban', 'os enfadabais'], a: 'se enfadaba' },

  { topic: 'indef', type: 'mc', q: 'Ayer nosotros ___ al puerto.', options: ['fuimos', 'íbamos', 'fueron', 'fui'], a: 'fuimos' },
  { topic: 'indef', type: 'gap', q: 'El sábado yo ___ una foto del puente. <span class="hint">(hacer)</span>', a: ['hice'] },
  { topic: 'indef', type: 'mc', q: 'Mi tío me ___ que sí.', options: ['dijo', 'decía', 'dició', 'dije'], a: 'dijo' },

  { topic: 'imp-indef', type: 'mc', q: 'Estaba en la playa cuando ___ a llover.', options: ['empezó', 'empezaba', 'empezaban', 'empiezó'], a: 'empezó' },
  { topic: 'imp-indef', type: 'mc', q: 'Hacía sol y yo ___ en el mar.', options: ['nadaba', 'nadé', 'nado', 'nadó'], a: 'nadaba' },
  { topic: 'imp-indef', type: 'gap', q: 'Leía un libro y, de repente, ___ el teléfono. <span class="hint">(sonar)</span>', a: ['sonó'] },

  { topic: 'todo', type: 'mc', q: 'Estudio ___ el día.', options: ['todo', 'toda', 'todos', 'todas'], a: 'todo' },
  { topic: 'todo', type: 'mc', q: '___ mis amigos viven cerca.', options: ['Todos', 'Todo', 'Toda', 'Todas'], a: 'Todos' },
  { topic: 'todo', type: 'gap', q: 'Veo a mi abuela ___ las tardes. <span class="hint">(todo)</span>', a: ['todas'] },

  { topic: 'lo-adj', type: 'mc', q: 'Lo ___ del viaje fue el mar.', options: ['mejor', 'mejores', 'buena', 'bien'], a: 'mejor' },
  { topic: 'lo-adj', type: 'mc', q: 'Welcher Satz ist richtig?', options: ['Lo más bonito era el puente.', 'Lo más bonita era el puente.', 'La más bonito era el puente.'], a: 'Lo más bonito era el puente.' },
  { topic: 'lo-adj', type: 'gap', q: 'Lo ___ es hablar con tus amigos. <span class="hint">(das Wichtigste)</span>', a: ['más importante'] },

  { topic: 'vocab:primer', type: 'mc', q: '<i>la isla</i> = ?', options: ['die Insel', 'die Brücke', 'die Bucht', 'der Hafen'], a: 'die Insel' },
  { topic: 'vocab:primer', type: 'mc', q: '<i>el puerto</i> = ?', options: ['der Hafen', 'der Turm', 'das Schiff', 'die Küste'], a: 'der Hafen' },
  { topic: 'vocab:a', type: 'mc', q: '<i>la zona peatonal</i> = ?', options: ['die Fußgängerzone', 'das Industriegebiet', 'die Altstadt', 'die Schule'], a: 'die Fußgängerzone' },
  { topic: 'vocab:a', type: 'mc', q: '<i>sin embargo</i> = ?', options: ['trotzdem, dagegen', 'deshalb', 'außerdem', 'früher'], a: 'trotzdem, dagegen' },
  { topic: 'vocab:b', type: 'mc', q: '<i>la llave</i> = ?', options: ['der Schlüssel', 'das Fenster', 'die Aussicht', 'der Flughafen'], a: 'der Schlüssel' },
  { topic: 'vocab:b', type: 'mc', q: '<i>increíble</i> = ?', options: ['unglaublich', 'seltsam', 'schwierig', 'neugierig'], a: 'unglaublich' },
  { topic: 'vocab:b', type: 'mc', q: '<i>de pronto</i> = ?', options: ['plötzlich', 'früher', 'während', 'ziemlich'], a: 'plötzlich' },
  { topic: 'vocab:b', type: 'mc', q: '<i>darse cuenta de algo</i> = ?', options: ['etwas bemerken', 'etwas vergessen', 'etwas schicken', 'etwas ausziehen'], a: 'etwas bemerken' },
  { topic: 'vocab:nav', type: 'mc', q: '<i>la Nochevieja</i> = ?', options: ['Silvester', 'Heiligabend', 'Neujahr', 'Weihnachten'], a: 'Silvester' },
  { topic: 'vocab:nav', type: 'mc', q: '<i>el villancico</i> = ?', options: ['das Weihnachtslied', 'die Kerze', 'der Schal', 'das Geschenk'], a: 'das Weihnachtslied' },
  { topic: 'vocab:nav', type: 'mc', q: '<i>gastar una broma</i> passt zu …', options: ['dem Tag der Inocentes', 'dem Dreikönigstag', 'Silvester', 'Heiligabend'], a: 'dem Tag der Inocentes' },
];

// Selbsteinschätzung für Lesen und Schreiben (1 = noch unsicher, 2 = geht so, 3 = sicher)
export const CHECKIN_SELF = [
  { id: 'lesen', text: 'Ich verstehe einen kurzen spanischen Text zu Unidad 1 und kann die Hauptaussage in wenigen Sätzen im Präsens zusammenfassen (Resumen).' },
  { id: 'schreiben', text: 'Ich kann in der Vergangenheit über Ferien berichten: Imperfecto für Beschreibungen, Indefinido für einzelne Ereignisse.' },
];
