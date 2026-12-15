// Übungen zu Wortschatz und Grammatik. Alle Sätze sind eigene Einzelsätze mit Wortschatz aus Unidad 1 und früheren Einheiten.
// Typen:
//   gap: { t:'gap', q:'Satz mit ___', h:'Hinweis', a:['Lösung', 'Alternative'], e:'Erklärung (optional)' }
//   mc:  { t:'mc', q:'Frage', o:['richtig', 'falsch', …], e:'…' }   → die ERSTE Option ist richtig (wird gemischt)
//   tab: { t:'tab', verb:'querer', a:[6 Formen] }                      → Konjugationstabelle

export const PERSONS = ['yo', 'tú', 'él / ella', 'nosotros/-as', 'vosotros/-as', 'ellos / ellas'];

export const EX = {
  'imp-reg': [
    { t: 'mc', q: 'Antes mi abuelo ___ en una fábrica.', o: ['trabajaba', 'trabajaban', 'trabajó', 'trabajo'] },
    { t: 'mc', q: 'Nosotros ___ al fútbol todos los días.', o: ['jugábamos', 'jugabamos', 'jugaban', 'jugamos'] },
    { t: 'mc', q: '¿Dónde ___ tú antes?', o: ['vivías', 'vivas', 'vivíais', 'vivían'] },
    { t: 'mc', q: 'Los niños ___ en la calle.', o: ['jugaban', 'jugábamos', 'jugaba', 'jugaron'] },
    { t: 'mc', q: 'Mi madre ___ mucho cuando era joven.', o: ['leía', 'leyó', 'lea', 'leían'] },
    { t: 'mc', q: 'Vosotros ___ siempre muy pronto.', o: ['llegabais', 'llegabas', 'llegaban', 'llegasteis'] },
    { t: 'mc', q: 'Welche Form ist richtig geschrieben?', o: ['vivíamos', 'viviamos', 'vivimos', 'vivíemos'], e: 'Bei -er/-ir haben alle Formen des Imperfecto einen Akzent auf dem í.' },
    { t: 'mc', q: 'Welche Endung hat yo bei einem Verb auf -er oder -ir im Imperfecto?', o: ['-ía', '-aba', '-é', '-í'] },
    { t: 'mc', q: 'Bei welcher Form von estudiar steht ein Akzent?', o: ['estudiábamos', 'estudiabas', 'estudiaban', 'estudiaba'], e: 'Bei -ar nur in der 1. Person Plural.' },
    { t: 'gap', q: 'Antes yo ___ en el colegio de mi barrio.', h: 'estudiar', a: ['estudiaba'] },
    { t: 'gap', q: 'Mis abuelos ___ en una casa pequeña.', h: 'vivir', a: ['vivían'] },
    { t: 'gap', q: 'Tú ___ siempre muy tarde.', h: 'llegar', a: ['llegabas'] },
    { t: 'gap', q: 'Nosotros ___ en el mar todos los veranos.', h: 'nadar', a: ['nadábamos'], e: 'Bei -ar steht der Akzent in der 1. Person Plural: -ábamos.' },
    { t: 'gap', q: 'Vosotros ___ muchas fotos.', h: 'hacer', a: ['hacíais'] },
    { t: 'gap', q: 'Antes la zona ___ mucha contaminación.', h: 'tener', a: ['tenía'] },
    { t: 'gap', q: 'En aquel tiempo los chicos ___ en las fábricas.', h: 'trabajar', a: ['trabajaban'] },
    { t: 'gap', q: 'Yo ___ muchos dulces en el recreo.', h: 'comer', a: ['comía'], e: 'Bei -er/-ir: -ía, nicht -aba.' },
    { t: 'gap', q: 'Mi tío ___ pinchos en un bar.', h: 'preparar', a: ['preparaba'] },
    { t: 'gap', q: 'Yo no ___ euskera.', h: 'saber', a: ['sabía'] },
    { t: 'tab', verb: 'estudiar', a: ['estudiaba', 'estudiabas', 'estudiaba', 'estudiábamos', 'estudiabais', 'estudiaban'] },
    { t: 'tab', verb: 'volver', a: ['volvía', 'volvías', 'volvía', 'volvíamos', 'volvíais', 'volvían'] },
    { t: 'tab', verb: 'vivir', a: ['vivía', 'vivías', 'vivía', 'vivíamos', 'vivíais', 'vivían'] },
  ],
  'imp-irr': [
    { t: 'mc', q: 'Antes mi barrio ___ muy gris.', o: ['era', 'eran', 'fue', 'iba'] },
    { t: 'mc', q: 'Nosotros ___ a la playa todos los veranos.', o: ['íbamos', 'ibamos', 'éramos', 'veíamos'] },
    { t: 'mc', q: 'Los coches ___ muy viejos.', o: ['eran', 'era', 'eras', 'éramos'] },
    { t: 'mc', q: 'Tú siempre ___ la tele por la noche.', o: ['veías', 'ibas', 'eras', 'veis'] },
    { t: 'mc', q: 'Vosotros ___ muy simpáticos.', o: ['erais', 'eráis', 'eran', 'ibais'] },
    { t: 'mc', q: 'Mi madre ___ al mercado cada sábado.', o: ['iba', 'era', 'veía', 'fue'] },
    { t: 'mc', q: 'Yo no ___ el mar desde mi casa.', o: ['veía', 'vía', 'veo', 'iba'], e: 'ver ist im Imperfecto unregelmäßig: veía, veías, veía …' },
    { t: 'mc', q: 'Welche Form ist richtig geschrieben?', o: ['éramos', 'eramos', 'eramós'] },
    { t: 'mc', q: 'Welche Verben sind im Imperfecto unregelmäßig?', o: ['ser, ir, ver', 'ser, estar, ir', 'ir, ver, hacer', 'ser, ver, tener'], e: 'Nur ser, ir und ver. Alle anderen Verben bildest du regelmäßig.' },
    { t: 'gap', q: 'Antes la ciudad ___ mucho más pequeña.', h: 'ser', a: ['era'] },
    { t: 'gap', q: 'Yo ___ con mis padres a la isla cada verano.', h: 'ir', a: ['iba'] },
    { t: 'gap', q: 'Nosotros ___ amigos desde pequeños.', h: 'ser', a: ['éramos'] },
    { t: 'gap', q: 'Mis primos ___ la tele hasta muy tarde.', h: 'ver', a: ['veían'] },
    { t: 'gap', q: 'Tú ___ al colegio en bici.', h: 'ir', a: ['ibas'] },
    { t: 'gap', q: 'Vosotros ___ muy jóvenes entonces.', h: 'ser', a: ['erais'] },
    { t: 'gap', q: 'Mi hermano y yo ___ películas todos los viernes.', h: 'ver', a: ['veíamos'] },
    { t: 'gap', q: 'Ellas ___ a bailar los sábados.', h: 'ir', a: ['iban'] },
    { t: 'gap', q: 'Desde mi ventana yo ___ el puerto.', h: 'ver', a: ['veía'] },
    { t: 'tab', verb: 'ser', a: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'] },
    { t: 'tab', verb: 'ir', a: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'] },
    { t: 'tab', verb: 'ver', a: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'] },
  ],
  'imp-uso': [
    { t: 'mc', q: 'Todos los sábados íbamos al mercado. Wofür steht hier das Imperfecto?', o: ['Gewohnheit', 'Beschreibung', 'einzelnes Ereignis'] },
    { t: 'mc', q: 'Hacía mucho calor y el mar estaba tranquilo. Wofür steht hier das Imperfecto?', o: ['Beschreibung (Wetter, Lage)', 'Gewohnheit', 'einzelnes Ereignis'] },
    { t: 'mc', q: 'Welches Signalwort passt zum Imperfecto?', o: ['todos los días', 'de repente', 'un día', 'de pronto'] },
    { t: 'mc', q: 'Mit welchem Signalwort erzählst du eine Gewohnheit?', o: ['siempre', 'de repente', 'ayer', 'aquel día'] },
    { t: 'mc', q: 'Welches Signalwort passt nicht zum Imperfecto?', o: ['de pronto', 'antes', 'normalmente', 'todos los días'] },
    { t: 'mc', q: 'Welcher Satz beschreibt eine Gewohnheit?', o: ['Los domingos comíamos en casa de mi abuela.', 'El domingo pasado comimos en casa de mi abuela.', 'Aquel día comimos en casa de mi abuela.'] },
    { t: 'mc', q: 'Welcher Satz beschreibt eine Person in der Vergangenheit?', o: ['Mi abuela era muy simpática.', 'Mi abuela fue a Madrid.', 'Mi abuela vino un día.'] },
    { t: 'mc', q: 'Welcher Satz ist eine Wetterbeschreibung?', o: ['Hacía frío y llovía.', 'De repente llovió.', 'Ayer llovió mucho.'] },
    { t: 'mc', q: 'Wann steht das Imperfecto nicht?', o: ['bei einem einzelnen, abgeschlossenen Ereignis', 'bei Gewohnheiten', 'bei Beschreibungen', 'beim Hintergrund einer Geschichte'] },
    { t: 'gap', q: 'Todos los veranos mis padres ___ a una isla.', h: 'ir', a: ['iban'] },
    { t: 'gap', q: 'Hacía frío y el cielo ___ gris.', h: 'estar', a: ['estaba'] },
    { t: 'gap', q: 'Antes mi tía ___ en un bar del casco viejo.', h: 'trabajar', a: ['trabajaba'] },
    { t: 'gap', q: 'Normalmente yo ___ el desayuno a las siete.', h: 'tomar', a: ['tomaba'] },
    { t: 'gap', q: 'En aquel tiempo los niños no ___ móvil.', h: 'tener', a: ['tenían'] },
    { t: 'gap', q: 'Mi hermano siempre ___ muy tarde.', h: 'llegar', a: ['llegaba'] },
    { t: 'gap', q: 'Todos los días nosotros ___ en el mar.', h: 'nadar', a: ['nadábamos'] },
    { t: 'gap', q: 'Mi abuelo ___ muy guapo de joven.', h: 'ser', a: ['era'] },
    { t: 'gap', q: 'Todos los sábados mis amigos y yo ___ al cine.', h: 'ir', a: ['íbamos'] },
  ],
  'imp-refl': [
    { t: 'mc', q: 'Yo ___ muy temprano.', o: ['me levantaba', 'se levantaba', 'me levantaban', 'nos levantaba'] },
    { t: 'mc', q: 'Mi hermano ___ cuando perdía.', o: ['se enfadaba', 'me enfadaba', 'se enfadaban', 'te enfadaba'] },
    { t: 'mc', q: 'Nosotros ___ en el mar.', o: ['nos bañábamos', 'se bañábamos', 'nos bañaban', 'os bañábamos'] },
    { t: 'mc', q: 'Tú ___ siempre tarde.', o: ['te despertabas', 'se despertabas', 'te despertaba', 'me despertabas'] },
    { t: 'mc', q: 'Vosotros ___ a las ocho.', o: ['os levantabais', 'se levantabais', 'os levantáis', 'os levantaban'] },
    { t: 'mc', q: 'Los niños ___ en la playa.', o: ['se bañaban', 'se bañaba', 'nos bañaban', 'se bañábamos'] },
    { t: 'mc', q: 'Welches Pronomen gehört zu nosotros?', o: ['nos', 'os', 'se', 'me'] },
    { t: 'mc', q: 'Wo steht das Reflexivpronomen?', o: ['direkt vor dem Verb: me despertaba', 'hinter dem Verb: despertaba me', 'ans Verb angehängt: despertabame'] },
    { t: 'mc', q: 'Welche Form ist richtig geschrieben?', o: ['nos lavábamos', 'nos lavabamos', 'nos lavábanos'] },
    { t: 'gap', q: 'Todos los días yo ___ a las siete.', h: 'levantarse', a: ['me levantaba'] },
    { t: 'gap', q: 'Mi padre ___ muy pronto.', h: 'despertarse', a: ['se despertaba'] },
    { t: 'gap', q: 'Tú ___ con tus amigos en el mar.', h: 'bañarse', a: ['te bañabas'] },
    { t: 'gap', q: 'Nosotros ___ las manos antes de comer.', h: 'lavarse', a: ['nos lavábamos'] },
    { t: 'gap', q: 'Vosotros ___ siempre tarde.', h: 'acostarse', a: ['os acostabais'] },
    { t: 'gap', q: 'Mis hermanos ___ mucho.', h: 'enfadarse', a: ['se enfadaban'] },
    { t: 'gap', q: 'Mi madre ___ cuando llegaba tarde.', h: 'enfadarse', a: ['se enfadaba'] },
    { t: 'gap', q: 'Yo ___ siempre con agua fría.', h: 'lavarse', a: ['me lavaba'] },
    { t: 'gap', q: 'Nosotros ___ mucho de las bromas de Juan.', h: 'reírse', a: ['nos reíamos'], e: 'reírse: me reía, te reías, se reía, nos reíamos, os reíais, se reían.' },
    { t: 'tab', verb: 'levantarse', a: ['me levantaba', 'te levantabas', 'se levantaba', 'nos levantábamos', 'os levantabais', 'se levantaban'] },
    { t: 'tab', verb: 'reírse', a: ['me reía', 'te reías', 'se reía', 'nos reíamos', 'os reíais', 'se reían'] },
  ],
  indef: [
    { t: 'mc', q: 'Ayer yo ___ a la isla.', o: ['fui', 'iba', 'fue', 'voy'] },
    { t: 'mc', q: 'Mi tío ___ una foto del puente.', o: ['hizo', 'hacía', 'hace', 'hico'] },
    { t: 'mc', q: 'Nosotros ___ en el puerto a las ocho.', o: ['estuvimos', 'estábamos', 'estuvemos', 'estamos'] },
    { t: 'mc', q: 'Marcos me ___ que no tenía llaves.', o: ['dijo', 'decía', 'dició', 'dijó'] },
    { t: 'mc', q: 'Ayer no ___ llamarte.', o: ['pude', 'podía', 'puedí', 'puede'] },
    { t: 'mc', q: 'Ellos ___ mucha suerte.', o: ['tuvieron', 'tenían', 'tuvieran', 'tenieron'] },
    { t: 'mc', q: '¿Qué ___ tú ayer en el mercado?', o: ['viste', 'veías', 'vistes', 'ves'] },
    { t: 'mc', q: 'Welche Form heißt „sie sprach“?', o: ['habló', 'hablo', 'hablaba', 'hablé'] },
    { t: 'mc', q: 'Welche Form heißt „ich aß“?', o: ['comí', 'comía', 'comió', 'como'] },
    { t: 'mc', q: 'Die Form fui gehört zu zwei Verben. Welche?', o: ['ser und ir', 'ser und estar', 'ir und ver', 'ir und venir'] },
    { t: 'mc', q: 'Wofür steht das Indefinido?', o: ['für ein einzelnes, abgeschlossenes Ereignis', 'für eine Gewohnheit', 'für eine Beschreibung'] },
    { t: 'mc', q: 'Ayer ___ a Ana en el puerto.', o: ['conocí', 'conocía', 'conozco', 'conocío'] },
    { t: 'gap', q: 'Ayer nosotros ___ al puerto.', h: 'ir', a: ['fuimos'] },
    { t: 'gap', q: 'El sábado yo ___ una foto del puente.', h: 'hacer', a: ['hice'] },
    { t: 'gap', q: 'Ayer Marcos ___ en la playa todo el día.', h: 'estar', a: ['estuvo'] },
    { t: 'gap', q: 'Ella me ___ que sí.', h: 'decir', a: ['dijo'] },
    { t: 'gap', q: 'Ayer ellos ___ muchos delfines.', h: 'ver', a: ['vieron'] },
    { t: 'gap', q: 'Anoche tú ___ un mensaje a Pablo.', h: 'mandar', a: ['mandaste'] },
    { t: 'gap', q: 'Yo no ___ ir a la fiesta.', h: 'poder', a: ['pude'] },
    { t: 'gap', q: 'El domingo vosotros ___ un pincho en el bar.', h: 'probar', a: ['probasteis'] },
    { t: 'gap', q: 'Mi padre ___ las gafas en casa.', h: 'olvidar', a: ['olvidó'], e: 'Die 3. Person Singular hat einen Akzent: -ó.' },
    { t: 'gap', q: 'Ayer yo ___ mucha suerte.', h: 'tener', a: ['tuve'] },
    { t: 'gap', q: 'El verano pasado ellos ___ a la isla.', h: 'ir', a: ['fueron'] },
    { t: 'tab', verb: 'ir', a: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'] },
    { t: 'tab', verb: 'hacer', a: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'] },
    { t: 'tab', verb: 'estar', a: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'] },
    { t: 'tab', verb: 'hablar', a: ['hablé', 'hablaste', 'habló', 'hablamos', 'hablasteis', 'hablaron'] },
  ],
  'imp-indef': [
    { t: 'mc', q: 'Estaba en la playa cuando ___ a llover.', o: ['empezó', 'empezaba', 'empezaban', 'empezamos'] },
    { t: 'mc', q: 'Leía en el jardín cuando ___ mi hermano.', o: ['llegó', 'llegaba', 'llega', 'llegue'] },
    { t: 'mc', q: 'De repente ___ el teléfono.', o: ['sonó', 'sonaba', 'suena', 'sonara'] },
    { t: 'mc', q: 'Hacía sol y yo ___ en el mar.', o: ['nadaba', 'nadé', 'nado', 'nadaré'] },
    { t: 'mc', q: 'Un día ___ a la isla.', o: ['fuimos', 'íbamos', 'vamos', 'ibamos'] },
    { t: 'mc', q: 'Welches Signalwort leitet ein neues Ereignis ein?', o: ['de repente', 'siempre', 'todos los días', 'normalmente'] },
    { t: 'mc', q: 'Welcher Satz beschreibt den Hintergrund?', o: ['Era de noche y hacía frío.', 'De pronto llegó mi tío.', 'Aquel día fuimos al puerto.'] },
    { t: 'mc', q: 'Welcher Satz bringt die Geschichte weiter?', o: ['De pronto llegó mi tío.', 'Mi tío era muy simpático.', 'Mi tío siempre llegaba tarde.'] },
    { t: 'mc', q: 'Mi hermano veía la tele mientras yo ___.', o: ['estudiaba', 'estudié', 'estudio', 'estudiaré'] },
    { t: 'mc', q: 'Cuando ___ al puerto, ya era de noche.', o: ['llegamos', 'llegábamos', 'llegaremos', 'llegaban'] },
    { t: 'mc', q: 'Estábamos en la playa. Entonces ___ a llover.', o: ['empezó', 'empezaba', 'empezaban', 'empezamos'] },
    { t: 'gap', q: 'Hacía calor y nosotros ___ en el mar.', h: 'nadar', a: ['nadábamos'] },
    { t: 'gap', q: 'De pronto yo ___ a mi tío en la calle.', h: 'ver', a: ['vi'] },
    { t: 'gap', q: 'Mientras yo ___ la comida, mi madre compraba las bebidas.', h: 'preparar', a: ['preparaba'] },
    { t: 'gap', q: 'Un día mis abuelos ___ un viaje a la isla.', h: 'hacer', a: ['hicieron'] },
    { t: 'gap', q: 'Era de noche y yo ___ las estrellas desde la ventana.', h: 'mirar', a: ['miraba'] },
    { t: 'gap', q: 'Aquel día Marcos ___ las gafas de bucear en casa.', h: 'olvidar', a: ['olvidó'] },
    { t: 'gap', q: 'Estábamos en la playa y, de repente, ___ a llover.', h: 'empezar', a: ['empezó'] },
    { t: 'gap', q: 'Mi padre ___ la tele cuando sonó el teléfono.', h: 'ver', a: ['veía'] },
    { t: 'gap', q: 'Cuando ___ al puerto, el barco ya no estaba.', h: 'llegar, nosotros', a: ['llegamos'] },
    { t: 'gap', q: 'Entonces nosotros ___ a casa.', h: 'volver', a: ['volvimos'] },
  ],
  todo: [
    { t: 'mc', q: 'Mi hermano estudia ___ el día.', o: ['todo', 'toda', 'todos', 'todas'] },
    { t: 'mc', q: 'Hemos comido ___ la comida.', o: ['toda', 'todo', 'todas', 'todos'] },
    { t: 'mc', q: 'Vivimos aquí ___ los veranos.', o: ['todos', 'todo', 'toda', 'todas'] },
    { t: 'mc', q: '___ las noches veo las estrellas.', o: ['Todas', 'Todo', 'Toda', 'Todos'] },
    { t: 'mc', q: '___ mis amigos son majos.', o: ['Todos', 'Todo', 'Toda', 'Todas'] },
    { t: 'mc', q: 'Paso todo ___ verano en la playa.', o: ['el', 'la', 'los', 'las'] },
    { t: 'mc', q: 'Welcher Satz ist richtig?', o: ['Toda la familia vive en el norte.', 'Todo la familia vive en el norte.', 'Toda familia vive en el norte.'] },
    { t: 'mc', q: 'Was heißt „toda la tarde“?', o: ['den ganzen Nachmittag', 'jeden Nachmittag', 'alle Nachmittage'] },
    { t: 'mc', q: 'Was heißt „todos los fines de semana“?', o: ['jedes Wochenende', 'das ganze Wochenende', 'am Wochenende'] },
    { t: 'gap', q: 'Hace calor ___ el día.', h: 'todo', a: ['todo'] },
    { t: 'gap', q: 'Mis amigos y yo bailamos ___ la noche.', h: 'todo', a: ['toda'] },
    { t: 'gap', q: '___ mis primos viven en Madrid.', h: 'todo', a: ['Todos'] },
    { t: 'gap', q: 'Veo ___ las películas de ese actor.', h: 'todo', a: ['todas'] },
    { t: 'gap', q: 'Estudio ___ los días.', h: 'todo', a: ['todos'] },
    { t: 'gap', q: 'Mis padres trabajan ___ la semana.', h: 'todo', a: ['toda'] },
    { t: 'gap', q: 'Comimos ___ los pinchos del bar.', h: 'todo', a: ['todos'] },
    { t: 'gap', q: 'Hablo con mi abuela ___ las tardes.', h: 'todo', a: ['todas'] },
    { t: 'gap', q: '___ mi familia vive cerca del mar.', h: 'todo', a: ['Toda'] },
    { t: 'gap', q: 'Nadamos ___ el verano.', h: 'todo', a: ['todo'] },
  ],
  'lo-adj': [
    { t: 'mc', q: 'Lo ___ del viaje fue el mar.', o: ['mejor', 'buena', 'mejores', 'bien'] },
    { t: 'mc', q: 'Lo ___ importante es dormir bien.', o: ['más', 'mucho', 'muy', 'mismo'] },
    { t: 'mc', q: 'Lo ___ de la ciudad es el tráfico.', o: ['malo', 'mala', 'malos', 'malas'] },
    { t: 'mc', q: 'Lo ___ del día fue la playa.', o: ['bonito', 'bonita', 'bonitos', 'bonitas'] },
    { t: 'mc', q: 'Welcher Satz ist richtig?', o: ['Lo más bonito era el puente.', 'Lo más bonita era el puente.', 'Los más bonito era el puente.'] },
    { t: 'mc', q: 'Was heißt „lo bueno“?', o: ['das Gute', 'der Gute', 'die Guten', 'gut'] },
    { t: 'mc', q: 'Was heißt „lo peor“?', o: ['das Schlimmste', 'das Schönste', 'das Beste'] },
    { t: 'mc', q: 'Nach lo bleibt das Adjektiv …', o: ['männlich Singular', 'weiblich Singular', 'im Plural', 'angeglichen an das Nomen'] },
    { t: 'gap', q: 'Lo ___ de mis vacaciones fue la comida.', h: 'bueno', a: ['bueno'] },
    { t: 'gap', q: 'Lo ___ de mi barrio es el tráfico.', h: 'malo', a: ['malo'] },
    { t: 'gap', q: 'Lo más ___ del día fue el mar.', h: 'bonito', a: ['bonito'] },
    { t: 'gap', q: 'Lo ___ de todo fue el barco.', h: 'mejor', a: ['mejor'] },
    { t: 'gap', q: 'Lo ___ fue llegar tarde.', h: 'peor', a: ['peor'] },
    { t: 'gap', q: 'Lo más ___ es hablar con tus amigos.', h: 'importante', a: ['importante'] },
    { t: 'gap', q: 'Lo ___ de la tarde fue el baile.', h: 'divertido', a: ['divertido'] },
    { t: 'gap', q: 'Lo más ___ de la isla es la playa.', h: 'curioso', a: ['curioso'] },
    { t: 'gap', q: 'Lo más ___ fue hablar con tanta gente.', h: 'difícil', a: ['difícil'] },
  ],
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
