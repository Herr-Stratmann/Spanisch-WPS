// Satzprüfung der WPS-Seite: seitenspezifische Ergänzungen zum Sprachpaket es (createSatzcheck, Option rules).
// Die Engine liegt im Kern (core/langpacks/es/satzcheck.js); hier stehen nur Daten dieser Seite.

const forms = {
  estar: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
  tener: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
  hacer: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
  ir: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
  poder: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
  querer: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
  preferir: ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren'],
  venir: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
};

const masc = ['día', 'dia', 'mapa', 'problema', 'idioma', 'sofá', 'planeta', 'clima', 'parque', 'coche', 'hombre', 'padre', 'cine', 'nombre', 'deporte', 'restaurante', 'puente', 'tomate', 'chocolate', 'bar', 'hotel', 'jardín', 'autobús', 'tren', 'avión', 'país', 'café', 'árbol', 'color', 'profesor', 'mar', 'pueblo', 'barrio', 'instituto', 'colegio', 'polideportivo', 'museo', 'centro', 'perro', 'gato', 'hermano', 'abuelo', 'tío', 'primo', 'amigo', 'piso', 'mes', 'lugar', 'móvil', 'ordenador', 'estadio', 'aeropuerto', 'zumo', 'refresco', 'bocadillo', 'queso', 'tráfico', 'ruido', 'río', 'lago', 'monumento', 'supermercado', 'mercado', 'hospital', 'edificio', 'estudiante', 'deber', 'deberes'];
const fem = ['mano', 'foto', 'moto', 'radio', 'calle', 'noche', 'clase', 'gente', 'tarde', 'leche', 'madre', 'ciudad', 'nariz', 'flor', 'catedral', 'estación', 'habitación', 'televisión', 'piscina', 'plaza', 'casa', 'tienda', 'iglesia', 'playa', 'música', 'hermana', 'abuela', 'tía', 'prima', 'amiga', 'familia', 'profesora', 'cafetería', 'biblioteca', 'escuela', 'calle', 'parada', 'pizza', 'fruta', 'naranja', 'gata', 'perra', 'mascota', 'región', 'capital', 'universidad', 'gente'];

// Zusätzliche Regeln je Station (Muster wie bei need)
const topicRules = {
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

// Prüffragen zum Vergleich mit dem Beispiel, je Station
const compare = {
  'imp-reg': ['Die Endung passt zur Person (-aba, -abas …; -ía, -ías …).', 'Akzente stehen richtig: -ábamos bei -ar, -ía in allen Personen bei -er/-ir.'],
  'imp-irr': ['era, iba, veía passen zur Person (éramos, íbamos, veíamos …).', 'Die Akzente bei éramos, íbamos und veía sind gesetzt.'],
  'imp-uso': ['Das Imperfecto beschreibt, wie etwas war oder was man immer wieder tat.', 'Ein Signalwort (antes, siempre, todos los días …) passt zur Zeitform.'],
  'imp-refl': ['Das Reflexivpronomen passt zur Person (me, te, se, nos, os, se).', 'Das Pronomen steht vor dem Verb, die Verbform passt zur Person.'],
  indef: ['Das Indefinido erzählt ein einzelnes, abgeschlossenes Ereignis.', 'Die Form passt zur Person und die Akzente stimmen (hablé, habló – aber fui, fue, vi).'],
  'imp-indef': ['Hintergrund und Beschreibung stehen im Imperfecto, das neue Ereignis im Indefinido.', 'Signalwörter (de repente, un día, entonces, cuando) passen zur Zeitform.'],
  todo: ['todo gleicht sich an das Nomen an (todo el, toda la, todos los, todas las).', 'Nach todo steht ein Begleiter.'],
  'lo-adj': ['Nach lo bleibt das Adjektiv männlich Singular (lo bueno, lo bonito).', 'Mit Steigerung: lo mejor, lo peor, lo más + Adjektiv.'],
};

// Grundwortschatz der Klassen 8 bis 10, damit die Prüfung eigene Sätze nicht als „unbekannt“ abstempelt
const known = 'abuelo abuela abuelos padre madre padres hermano hermana hermanos primo prima primos tío tía tíos familia amigo amiga amigos amigas chico chica chicos chicas niño niña niños niñas gente persona personas profesor profesora clase colegio instituto escuela casa piso habitación cocina jardín calle ciudad pueblo barrio centro parque plaza playa mar isla montaña campo río puerto hotel restaurante bar tienda mercado supermercado cine museo biblioteca estación aeropuerto autobús tren coche bici bicicleta avión barco viaje viajes vacaciones verano invierno primavera otoño día días noche noches mañana tarde tardes semana semanas mes año años hora horas minuto fin domingo sábado lunes martes miércoles jueves viernes ayer anoche hoy ahora luego después antes siempre nunca todavía ya pronto tarde temprano comida cena desayuno almuerzo pan queso leche agua café té fruta verdura carne pescado pizza helado bocadillo tapa tapas bebida bebidas dulce dinero euros euro precio móvil ordenador tele televisión música canción película películas libro libros foto fotos mensaje mensajes correo carta deporte fútbol baloncesto tenis natación piscina fiesta fiestas cumpleaños regalo juego juegos tiempo calor frío sol lluvia viento nieve cielo estrella estrellas luz color colores grande pequeño pequeña bonito bonita feo fea bueno buena malo mala nuevo nueva viejo vieja antiguo antigua moderno moderna joven jóvenes mayor simpático simpática divertido divertida aburrido aburrida cansado cansada contento contenta triste feliz tranquilo tranquila ruidoso ruidosa rápido lento largo larga corto corta alto alta bajo baja fácil difícil importante interesante especial diferente igual mismo mucho poco bastante demasiado muy más menos mejor peor mayor menor ser estar tener hacer ir venir ver mirar oír escuchar hablar decir contar preguntar contestar llamar llegar salir entrar volver llevar traer coger tomar comer beber cenar desayunar cocinar comprar vender pagar costar buscar encontrar perder olvidar recordar pensar creer saber conocer querer poder deber necesitar gustar encantar preferir empezar terminar acabar jugar bailar cantar nadar correr caminar viajar visitar pasear descansar dormir despertar levantar acostar lavar duchar vestir trabajar estudiar aprender enseñar leer escribir dibujar practicar ayudar esperar vivir nacer morir cambiar abrir cerrar poner dejar seguir parecer ocurrir pasar llover nevar sonar durar llamarse sentir sentirse gritar reír enfadar bañar quitar mandar probar dar'.split(' ');

const knownForms = 'fui fuiste fue fuimos fuisteis fueron estuve estuviste estuvo estuvimos estuvisteis estuvieron hice hiciste hizo hicimos hicisteis hicieron dije dijiste dijo dijimos dijisteis dijeron pude pudiste pudo pudimos pudisteis pudieron tuve tuviste tuvo tuvimos tuvisteis tuvieron vi viste vio vimos visteis vieron era eras éramos erais eran iba ibas íbamos ibais iban veía veías veíamos veíais veían hacía hacías hacíamos hacíais hacían';

export const rules = {
  tabsFillOnly: true, forms, masc, fem, topicRules, compare, known, knownForms, pastForms: true,
  unknownHint: 'Wörtern aus dem aktuellen Thema',
};
