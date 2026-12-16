// Lesetexte zu Unidad 1 „Lugares de vacaciones“: alles eigene Texte, Wortschatz aus Unidad 1 und früheren Einheiten.
// Je Text: lines (Zeilen werden nummeriert; s = Sprecher), notes (Wörterhilfe), Fragen in drei Stufen
// global → selektiv → detail. Typen wie bei den Übungen:
//   mc:  { t:'mc', q, o:[richtig, falsch, …], e? }   → die ERSTE Option ist richtig (wird gemischt)
//   gap: { t:'gap', q:'… ___ …', a:['Lösung', …], e? }
// resumenId verweist auf die passende Resumen-Aufgabe in schreiben.js.

export const TEXTS = [
  {
    id: 'barrio', title: 'Texto 1: Un barrio cambia', theme: 'Ein Viertel früher und heute', resumenId: 'resumen-barrio',
    intro: 'Lucía fragt ihre Großmutter nach deren Viertel.',
    notes: [['el río', 'der Fluss'], ['¿verdad?', 'nicht wahr?'], ['la orilla', 'das Ufer']],
    lines: [
      { s: 'Lucía', t: 'Abuela, ¿cómo era tu barrio cuando eras joven?' },
      { s: 'Abuela', t: 'Muy diferente a hoy. En aquel tiempo era un barrio bastante gris. La zona industrial estaba cerca del puerto y las fábricas tenían mucho trabajo.' },
      { s: 'Lucía', t: '¿Y la gente vivía cerca de las fábricas?' },
      { s: 'Abuela', t: 'Sí, todos vivíamos allí. Mi padre trabajaba en una fábrica y yo iba al colegio a pie, porque no teníamos coche. El tráfico y la contaminación eran un problema.' },
      { s: 'Lucía', t: '¿Qué hacíais los fines de semana?' },
      { s: 'Abuela', t: 'Todos los sábados íbamos al río. Mis amigas y yo bailábamos en la orilla y mi hermano practicaba remo. Por la noche mirábamos las estrellas.' },
      { s: 'Lucía', t: '¡Qué bonito! Hoy en día el barrio es otro, ¿verdad?' },
      { s: 'Abuela', t: 'Sí. Ahora tenemos una zona peatonal, un puente nuevo y muchos turistas. Sin embargo, todavía existe una fábrica pequeña en el casco viejo.' },
      { s: 'Lucía', t: 'Pues a mí me gusta mogollón el barrio de hoy.' },
      { s: 'Abuela', t: 'A mí también. Pero lo más bonito era el río por la noche.' },
    ],
    q: {
      global: [
        { t: 'mc', q: 'Worum geht es im Text?', o: ['Die Großmutter erzählt, wie ihr Viertel früher war und wie es heute ist.', 'Lucía plant einen Ausflug an den Fluss.', 'Zwei Freundinnen sprechen über ihre Ferien.'] },
        { t: 'mc', q: 'Wie finden die beiden das Viertel von heute?', o: ['Beide finden es gut.', 'Beide finden es schlecht.', 'Lucía findet es schlecht, die Großmutter gut.'] },
      ],
      selektiv: [
        { t: 'gap', q: 'In welcher Zeile steht, was die Großmutter am Wochenende machte? Schreib die Zeilennummer.', a: ['6'] },
        { t: 'mc', q: 'Wo arbeitete der Vater der Großmutter?', o: ['in einer Fabrik', 'im Hafen', 'in einem Restaurant'] },
        { t: 'mc', q: 'Wie kam die Großmutter zur Schule?', o: ['zu Fuß', 'mit dem Bus', 'mit dem Fahrrad'] },
        { t: 'gap', q: 'La zona industrial estaba cerca del ___.', a: ['puerto'] },
      ],
      detail: [
        { t: 'mc', q: 'Richtig oder falsch? „Früher gab es in dem Viertel viele Touristen.“', o: ['falsch', 'richtig'], e: 'Zeile 8: Touristen gibt es heute. Früher war es ein graues Industrieviertel.' },
        { t: 'mc', q: 'Richtig oder falsch? „Heute gibt es im Viertel keine einzige Fabrik mehr.“', o: ['falsch', 'richtig'], e: 'Zeile 8: Es gibt noch eine kleine Fabrik in der Altstadt.' },
        { t: 'mc', q: 'Antes oder ahora? „un puente nuevo“', o: ['ahora', 'antes'] },
        { t: 'mc', q: 'Antes oder ahora? „la contaminación“', o: ['antes', 'ahora'] },
        { t: 'gap', q: 'Antes era un barrio bastante ___.', a: ['gris'] },
        { t: 'mc', q: 'Welche Zeitform steht in Zeile 6 („íbamos, bailábamos“) und warum?', o: ['Imperfecto: Gewohnheit', 'Indefinido: einzelnes Ereignis', 'Presente: gilt heute noch'] },
        { t: 'mc', q: 'Warum ging die Großmutter zu Fuß zur Schule?', o: ['Die Familie hatte kein Auto.', 'Die Schule war sehr nah.', 'Der Weg war verboten.'] },
      ],
    },
  },
  {
    id: 'sierra', title: 'Texto 2: Un fin de semana en la sierra', theme: 'Eine E-Mail über ein Wochenende', resumenId: 'resumen-sierra',
    intro: 'Álvaro schreibt seiner Cousine Paula eine E-Mail.',
    notes: [['mirad', 'schaut!'], ['contesta', 'antworte'], ['la montaña', 'der Berg, das Gebirge']],
    lines: [
      { t: 'Hola, Paula:' },
      { t: '¿Qué tal? Te escribo desde casa. El fin de semana pasado fui a la sierra con mi tío Ramón y mis primos. ¡Fue increíble!' },
      { t: 'El sábado salimos de casa a las siete de la mañana. Hacía frío y todavía era de noche. Fuimos en coche hasta un pueblo pequeño y allí dejamos el coche.' },
      { t: 'Después caminamos tres horas por la montaña. El paisaje era muy bonito. De repente mi tío gritó: «¡Mirad!». Vimos un río azul y una torre antigua.' },
      { t: 'Mi tío dijo que la torre tenía mil años, pero mi prima Ana no lo creyó. «Tío, eres un exagerado», dijo.' },
      { t: 'Al mediodía comimos bocadillos y probamos unos dulces del pueblo. Mientras comíamos, empezó a llover y volvimos rápido al coche.' },
      { t: 'Por la tarde llegamos a casa de mi abuela. Ella preparó la cena y dormimos allí.' },
      { t: 'El domingo dormí hasta las diez, porque estaba muy cansado. Lo mejor del fin de semana fue la cena de mi abuela.' },
      { t: '¿Y tú? ¿Qué hiciste el sábado? Contesta pronto.' },
      { t: 'Un beso, Álvaro' },
    ],
    q: {
      global: [
        { t: 'mc', q: 'Was ist das für ein Text?', o: ['eine E-Mail von Álvaro an seine Cousine über ein Wochenende', 'ein Dialog zwischen Paula und ihrem Onkel', 'eine Wegbeschreibung zur Sierra'] },
        { t: 'mc', q: 'Wie fand Álvaro das Wochenende?', o: ['Er fand es toll.', 'Er fand es langweilig.', 'Er war enttäuscht.'] },
      ],
      selektiv: [
        { t: 'gap', q: 'Um wie viel Uhr fuhren sie am Samstag los? Schreib die Stunde als Zahl.', a: ['7', 'siete'], e: 'Zeile 3.' },
        { t: 'mc', q: 'Wie lange wanderten sie?', o: ['drei Stunden', 'zwei Stunden', 'den ganzen Tag'] },
        { t: 'gap', q: 'In welcher Zeile steht, dass es zu regnen anfing? Schreib die Zeilennummer.', a: ['6'] },
        { t: 'mc', q: 'Wo schliefen sie am Samstagabend?', o: ['bei der Großmutter', 'im Auto', 'in einem Hotel'] },
      ],
      detail: [
        { t: 'mc', q: 'Was passierte vor dem Regen?', o: ['Sie probierten Süßes aus dem Dorf.', 'Sie kamen bei der Großmutter an.', 'Álvaro schlief lange.'] },
        { t: 'mc', q: 'Wer übertreibt im Text („exagerado“)?', o: ['der Onkel', 'die Cousine', 'die Großmutter'], e: 'Zeile 5: Ana sagt „Tío, eres un exagerado“.' },
        { t: 'mc', q: 'Was übertreibt er?', o: ['Er sagt, die Torre sei tausend Jahre alt.', 'Er sagt, die Wanderung dauere zehn Stunden.', 'Er sagt, er habe tausend Freunde.'] },
        { t: 'mc', q: 'Welche Zeitform steht in „Hacía frío y todavía era de noche“ (Zeile 3)?', o: ['Imperfecto: Beschreibung der Lage', 'Indefinido: neues Ereignis', 'Presente'] },
        { t: 'mc', q: 'Welche Zeitform steht in „De repente mi tío gritó“ (Zeile 4)?', o: ['Indefinido: neues Ereignis', 'Imperfecto: Hintergrund', 'Presente'] },
        { t: 'gap', q: 'Wie war das Wetter am Samstagmorgen? Ergänze: Hacía ___.', a: ['frío'] },
        { t: 'mc', q: 'Was war für Álvaro das Beste am Wochenende?', o: ['das Abendessen der Großmutter', 'der Regen', 'die Autofahrt'] },
      ],
    },
  },
  {
    id: 'verguenza', title: 'Texto 3: ¡Qué vergüenza!', theme: 'Eine Nachricht mit Jugendsprache', resumenId: 'resumen-verguenza',
    intro: 'Marta schickt ihrer Freundin Julia eine Nachricht.',
    notes: [['tía', 'Mädel, Alte (ugs., unter Freundinnen)'], ['todo el rato', 'die ganze Zeit'], ['ponerse rojo, -a', 'rot werden']],
    lines: [
      { t: '¡Hola, Julia!' },
      { t: '¡Qué vergüenza! Tengo que contarte algo, tía.' },
      { t: 'Ayer fui a una pizzería con mi madre. Hacía mucho calor y yo estaba cansada de las clases.' },
      { t: 'En la mesa de al lado estaba un chico muy guapo. Era alto y parecía muy majo. Me gustaba mogollón y lo miraba todo el rato.' },
      { t: 'De repente el chico se levantó y vino a nuestra mesa. Mi madre dijo: «Buenas tardes, profesor». ¡Era mi nuevo profesor de inglés!' },
      { t: 'Yo me puse roja. Entonces él me dijo: «Hola, Marta, ¡qué pizza más chula!». Yo no contesté nada y mi madre se reía de mí.' },
      { t: 'Hoy el profesor me mandó un correo electrónico y no sé qué contestar.' },
      { t: '¿Qué hago, tía? Escríbeme pronto.' },
      { t: 'Un beso, Marta' },
    ],
    q: {
      global: [
        { t: 'mc', q: 'Worum geht es?', o: ['Marta erzählt ihrer Freundin von einem peinlichen Erlebnis.', 'Marta lädt Julia zu einer Party ein.', 'Marta beschreibt ihre Ferien.'] },
        { t: 'mc', q: 'Welche Stimmung hat die Nachricht?', o: ['peinlich berührt, aber lustig erzählt', 'wütend und aggressiv', 'traurig und ernst'] },
      ],
      selektiv: [
        { t: 'mc', q: 'Wo war Marta am Vortag?', o: ['in einer Pizzeria', 'in der Schule', 'im Kino'] },
        { t: 'mc', q: 'Mit wem war sie dort?', o: ['mit ihrer Mutter', 'mit Julia', 'mit ihrem Bruder'] },
        { t: 'gap', q: 'In welcher Zeile erfährst du, wer der Junge wirklich war? Schreib die Zeilennummer.', a: ['5'] },
        { t: 'mc', q: 'Wie reagierte Martas Mutter?', o: ['Sie lachte über Marta.', 'Sie wurde wütend.', 'Sie ging weg.'] },
      ],
      detail: [
        { t: 'mc', q: 'Welche Zeitform steht in „Hacía mucho calor y yo estaba cansada“ (Zeile 3)?', o: ['Imperfecto: Hintergrund', 'Indefinido: neues Ereignis', 'Presente'] },
        { t: 'mc', q: '„De repente el chico se levantó“ (Zeile 5): Welche Zeitform und warum?', o: ['Indefinido: neues Ereignis', 'Imperfecto: Beschreibung', 'Imperfecto: Gewohnheit'] },
        { t: 'mc', q: 'Was bedeutet „un chico guapo“?', o: ['ein hübscher Junge', 'ein reicher Junge', 'ein lauter Junge'] },
        { t: 'mc', q: 'Was bedeutet „¡Qué vergüenza!“?', o: ['Wie peinlich!', 'Wie schön!', 'Wie spät!'] },
        { t: 'mc', q: 'Richtig oder falsch? „Der Junge war ein Mitschüler.“', o: ['falsch', 'richtig'], e: 'Zeile 5: Er war Martas neuer Englischlehrer.' },
        { t: 'mc', q: 'Was ist Martas Problem am Ende?', o: ['Sie weiß nicht, was sie auf die E-Mail antworten soll.', 'Sie hat ihre Tasche vergessen.', 'Sie muss nachsitzen.'] },
      ],
    },
  },
  {
    id: 'antes-hoy', title: 'Texto 4: Antes y hoy en día', theme: 'Freizeit früher und heute', resumenId: null,
    intro: 'Ein Großvater und seine Enkelin sprechen über ihre Freizeit.',
    notes: [['las redes sociales', 'die sozialen Netzwerke'], ['todo el mundo', 'alle, die ganze Welt'], ['el baloncesto', 'der Basketball'], ['la natación', 'das Schwimmen']],
    lines: [
      { s: 'Paco', t: 'Cuando yo tenía quince años, no existían los móviles. Después del colegio jugábamos al fútbol en la calle y volvíamos a casa a las nueve.' },
      { s: 'Paco', t: 'Los fines de semana bailábamos en la plaza. Nos reíamos mucho y hablábamos con todo el mundo.' },
      { s: 'Irene', t: 'Hoy en día mis amigos y yo hablamos por el móvil casi todos los días. Mandamos mensajes y vemos fotos en las redes sociales.' },
      { s: 'Irene', t: 'Sin embargo, también practicamos deporte: yo juego al baloncesto dos veces por semana y mi hermano hace natación.' },
      { s: 'Paco', t: 'Es verdad, los jóvenes de hoy hacéis mucho deporte. Pero antes jugábamos más tiempo en la calle.' },
      { s: 'Irene', t: 'Tienes razón, abuelo. En cambio, ahora podemos hablar con amigos de todo el mundo.' },
      { s: 'Paco', t: 'Creo que lo más importante es ver a los amigos y reírse juntos.' },
      { s: 'Irene', t: 'No es verdad, abuelo, ¡yo también me río mucho con ellos!' },
    ],
    q: {
      global: [
        { t: 'mc', q: 'Worum geht es?', o: ['Ein Großvater und seine Enkelin vergleichen, wie Jugendliche früher und heute ihre Freizeit verbringen.', 'Ein Großvater erklärt, wie man Fußball spielt.', 'Eine Enkelin plant ein Fest auf dem Platz.'] },
        { t: 'mc', q: 'Was ist die Kernaussage?', o: ['Die Freizeit hat sich verändert, aber beide haben Spaß mit Freunden.', 'Früher war alles schlechter.', 'Heute treibt niemand mehr Sport.'] },
      ],
      selektiv: [
        { t: 'gap', q: 'In welcher Zeile steht, was Irene mit ihren Freunden über das Handy macht? Schreib die Zeilennummer.', a: ['3'] },
        { t: 'mc', q: 'Was machten Pacos Freunde am Wochenende?', o: ['Sie tanzten auf dem Platz.', 'Sie gingen ins Kino.', 'Sie lernten.'] },
        { t: 'mc', q: 'Welchen Sport macht Irenes Bruder?', o: ['Schwimmen', 'Basketball', 'Fußball'] },
        { t: 'mc', q: 'Wann kam Paco früher nach Hause?', o: ['um neun Uhr', 'um sechs Uhr', 'um Mitternacht'] },
      ],
      detail: [
        { t: 'mc', q: 'Antes oder hoy en día? „mandar mensajes y ver fotos en las redes sociales“', o: ['hoy en día', 'antes'] },
        { t: 'mc', q: 'Antes oder hoy en día? „bailar en la plaza“', o: ['antes', 'hoy en día'] },
        { t: 'mc', q: 'Zeile 6: „Tienes razón, abuelo.“ Was bedeutet das?', o: ['Irene gibt ihrem Großvater recht.', 'Irene widerspricht.', 'Der Großvater gibt Irene recht.'] },
        { t: 'mc', q: 'Zeile 8: „No es verdad, abuelo.“ Was macht Irene?', o: ['Sie widerspricht ihrem Großvater.', 'Sie stimmt zu.', 'Sie stellt eine Frage.'] },
        { t: 'mc', q: 'Welcher Satz drückt eine Meinung aus?', o: ['Creo que lo más importante es ver a los amigos.', 'Nos reíamos mucho.', 'Mi hermano hace natación.'] },
        { t: 'mc', q: 'Welche Zeitform steht in „jugábamos al fútbol“ (Zeile 1)?', o: ['Imperfecto: Gewohnheit', 'Indefinido: einzelnes Ereignis', 'Presente'] },
      ],
    },
  },
  {
    id: 'peatonal', title: 'Texto 5: ¿Zona peatonal? ¿Sí o no?', theme: 'Meinungen: zustimmen und ablehnen', resumenId: null,
    intro: 'Zwei Freunde diskutieren über eine neue Fußgängerzone.',
    notes: [['el puesto', 'der (Verkaufs-)Stand'], ['pasear', 'spazierengehen'], ['lo mismo', 'dasselbe']],
    lines: [
      { s: 'Álex', t: 'Dicen que la calle del mercado va a ser una zona peatonal. ¡Es una idea genial!' },
      { s: 'Sara', t: 'No sé, Álex. Creo que es un problema para las tiendas.' },
      { s: 'Álex', t: 'No es verdad. Antes la calle tenía mucho tráfico y mucha contaminación. Ahora la gente puede pasear tranquila.' },
      { s: 'Sara', t: 'Tienes razón en eso. Sin embargo, mi madre trabaja en un puesto del mercado y trae muchas cosas. Con el coche era más fácil.' },
      { s: 'Álex', t: 'Pero toda la zona va a ser más bonita. Los niños pueden jugar y los turistas dan un paseo.' },
      { s: 'Sara', t: 'Es verdad, pero hoy en día muchas personas no tienen tiempo para pasear.' },
      { s: 'Álex', t: 'Creo que lo más importante es menos contaminación y más espacio para la gente.' },
      { s: 'Sara', t: 'Vale, tienes razón. Lo bueno es que el casco viejo va a tener más gente.' },
      { s: 'Álex', t: '¿Ves? Al final pensamos lo mismo.' },
    ],
    q: {
      global: [
        { t: 'mc', q: 'Worum geht es?', o: ['Zwei Freunde diskutieren, ob eine Straße Fußgängerzone werden soll.', 'Zwei Freunde planen einen Marktstand.', 'Ein Verkehrsunfall wird beschrieben.'] },
        { t: 'mc', q: 'Wie endet das Gespräch?', o: ['Beide denken am Ende dasselbe.', 'Sie streiten weiter.', 'Sara geht wütend weg.'] },
      ],
      selektiv: [
        { t: 'gap', q: 'In welcher Zeile steht, dass Saras Mutter auf dem Markt arbeitet? Schreib die Zeilennummer.', a: ['4'] },
        { t: 'mc', q: 'Was findet Álex an der Idee gut?', o: ['weniger Verkehr und weniger Verschmutzung', 'mehr Parkplätze', 'mehr Autos'] },
        { t: 'mc', q: 'Wer sagt zuerst „Tienes razón“?', o: ['Sara', 'Álex', 'niemand'] },
        { t: 'mc', q: 'Was sagt Sara am Anfang?', o: ['Sie hat Zweifel, ob die Idee gut ist.', 'Sie findet die Idee genial.', 'Sie kennt die Straße nicht.'] },
      ],
      detail: [
        { t: 'mc', q: 'Zustimmung oder Ablehnung? „No es verdad.“ (Álex, Zeile 3)', o: ['Ablehnung', 'Zustimmung'] },
        { t: 'mc', q: 'Zustimmung oder Ablehnung? „Tienes razón en eso.“ (Zeile 4)', o: ['Zustimmung', 'Ablehnung'] },
        { t: 'mc', q: 'Zustimmung oder Ablehnung? „Creo que es un problema para las tiendas.“ (Zeile 2)', o: ['Ablehnung der Idee', 'Zustimmung zur Idee'] },
        { t: 'mc', q: 'Welche Aussage nennt einen Grund gegen die Fußgängerzone?', o: ['Saras Mutter bringt mit dem Auto viele Sachen zum Stand.', 'Die Kinder können nicht spielen.', 'Es gibt keine Touristen.'] },
        { t: 'mc', q: 'Was bedeutet „lo más importante“ in Zeile 7?', o: ['das Wichtigste', 'das Beste', 'das Schlimmste'] },
        { t: 'gap', q: 'Antes la calle tenía mucho ___ y mucha contaminación.', a: ['tráfico'] },
      ],
    },
  },
  {
    id: 'navidad-abuela', title: 'Texto 6: La Navidad en casa de la abuela', theme: 'Weihnachten und Silvester in Spanien', resumenId: 'resumen-navidad',
    intro: 'Lola erzählt, wie sie die Weihnachtszeit verbringt.',
    notes: [['gastar bromas', 'Streiche spielen'], ['jugar a la lotería', 'Lotto spielen'], ['¡A ver si nos toca el gordo!', 'Hoffentlich gewinnen wir den Hauptgewinn!'], ['esperar algo', 'auf etw. hoffen']],
    lines: [
      { t: 'Hola, me llamo Lola y tengo doce años. Hoy es 24 de diciembre, la Nochebuena.' },
      { t: 'En mi casa ya tenemos el árbol de Navidad y el nacimiento. Mi madre pone velas y una flor de pascua en el salón. Toda la ciudad está llena de luces.' },
      { t: 'Mi padre siempre juega a la lotería de Navidad. Dice: «¡A ver si nos toca el gordo!», pero nunca gana.' },
      { t: 'Por la tarde vamos a casa de mi abuela. Ella vive en el campo y prepara un pavo enorme para toda la familia. También hay marisco, pero a mí no me gusta.' },
      { t: 'Después de la cena comemos turrón y polvorones. ¡Me encantan! Mis primos y yo cantamos villancicos con la zambomba hasta casi medianoche.' },
      { t: 'El 28 de diciembre es el día de los Inocentes. Mi hermano y yo gastamos bromas a toda la familia. ¡Qué risa!' },
      { t: 'En Nochevieja tomamos las doce uvas con las campanadas y brindamos con cava. Luego hay fiesta.' },
      { t: 'El 5 de enero voy con mi abuela a la cabalgata de Reyes. Los Reyes Magos traen caramelos y muchos regalos. Al día siguiente abro mis regalos y espero unos videojuegos.' },
      { t: 'Me gusta mucho la Navidad, porque paso mucho tiempo con mi familia.' },
    ],
    q: {
      global: [
        { t: 'mc', q: 'Worum geht es im Text?', o: ['Lola erzählt von Weihnachten, Silvester und dem Dreikönigstag in ihrer Familie.', 'Lola plant eine Reise nach Chile.', 'Lola beschreibt ihre Schule.'] },
        { t: 'mc', q: 'Wie findet Lola die Weihnachtszeit?', o: ['Sie mag sie sehr, weil sie Zeit mit der Familie verbringt.', 'Sie findet sie langweilig.', 'Sie ist froh, wenn sie vorbei ist.'] },
      ],
      selektiv: [
        { t: 'mc', q: 'Wo feiert Lola den Heiligabend?', o: ['bei ihrer Großmutter auf dem Land', 'zu Hause in der Stadt', 'bei Freunden'] },
        { t: 'mc', q: 'Was isst Lola an Heiligabend nicht gern?', o: ['Meeresfrüchte', 'Truthahn', 'Nougat'] },
        { t: 'gap', q: 'In welcher Zeile steht, was an Silvester passiert? Schreib die Zeilennummer.', a: ['7'] },
        { t: 'mc', q: 'Was macht Lola am 5. Januar?', o: ['Sie geht mit ihrer Großmutter zum Dreikönigsumzug.', 'Sie fliegt nach Chile.', 'Sie geht zur Schule.'] },
      ],
      detail: [
        { t: 'mc', q: 'Was sagt Lolas Vater über die Lotterie? (Zeile 3)', o: ['Er hofft auf den Hauptgewinn, gewinnt aber nie.', 'Er gewinnt jedes Jahr.', 'Er mag keine Lotterie.'] },
        { t: 'mc', q: 'Was machen Lola und ihre Cousins am Abend des 24. Dezember? (Zeile 5)', o: ['Sie singen Weihnachtslieder.', 'Sie gehen früh schlafen.', 'Sie öffnen die Geschenke.'] },
        { t: 'mc', q: 'Was ist der „día de los Inocentes“? (Zeile 6)', o: ['Ein Tag, an dem man Streiche spielt.', 'Ein Tag, an dem man Geschenke bekommt.', 'Ein Tag, an dem man in die Kirche geht.'] },
        { t: 'mc', q: 'Wie heißt „nacimiento“ hier? (Zeile 2)', o: ['die Weihnachtskrippe', 'die Geburtstagsfeier', 'das Weihnachtslied'] },
        { t: 'gap', q: 'Zu Silvester essen alle zwölf ___ zu den Glockenschlägen.', a: ['uvas', 'Weintrauben', 'Trauben'] },
        { t: 'gap', q: 'Lola wünscht sich ___ (Zeile 8).', a: ['videojuegos', 'unos videojuegos', 'Videospiele'] },
      ],
    },
  },
];

export const textById = (id) => TEXTS.find((t) => t.id === id);
