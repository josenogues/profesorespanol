// Catálogo de clases.
//
// Vive en código y no en la base de datos a propósito: las clases son
// contenido de la web, igual que las páginas de teoría. Lo que sí vive en
// Firebase es a QUIÉN se le ha asignado cada una, que es lo que cambia a
// diario.
//
// Las etiquetas van en español en las tres pistas: son el nombre de lo que
// se está aprendiendo, y es lo que el alumno ve escrito en la ficha.
//
// `num` es el número de la clase, y es para José: los títulos están escritos
// para el alumno y a él no le dicen de cuál se trata.
//
// La CENTENA es el nivel y la DECENA el sitio dentro de ese nivel:
//
//     1xx · A1        3xx · A2        5xx · B1–B2
//     2xx · A1–A2     4xx · A2–B1     6xx · B2
//
// Van de diez en diez —110, 120, 130…— a propósito: si mañana hay que meter
// una clase entre la 110 y la 120, se llama 115 y no se mueve ninguna otra.
// Numerar del 1 al 27 obligaba a correrlas todas por cada clase nueva, que
// es justo lo que hace que un número deje de servir.
//
// Una clase se queda con su número para siempre, con una excepción: si le
// cambias el nivel, cambia de centena. Pasa poco y es una sola clase, no un
// corrimiento de todas.
//
// Dos clases pueden estar atadas de dos maneras, y no son lo mismo:
//
//   `profundiza` — la misma materia más adentro y a otro nivel.
//   `continua`   — la siguiente, que necesita la anterior para entenderse.
//
// Las dos llevan el id de la clase de abajo, y solo se escriben en la de
// arriba: el catálogo deduce solo la otra mitad.
//
// `profundiza` dice que esta clase es la versión a fondo de otra: el mismo
// asunto, más adentro y a otro nivel. Lleva el id de la clase base.
//
// Es decir: la clase de «por y para» a fondo, que sería de nivel B1–B2 y
// por tanto del 5xx, lleva profundiza con el id de la de A2.
//
// No es un adorno: sin esto, dos clases sobre por y para parecen una copia
// redundante, y son lo contrario —una pensada para A2 y otra para B1—. El
// catálogo lo dice en las dos fichas, en la de arriba y en la de abajo, y
// revisar.py comprueba que la clase a la que apunta exista de verdad.
//
// `pistas` limita en qué idiomas existe una clase. Las clases para
// angloparlantes están construidas sobre «en inglés dirías…», así que solo
// tienen página en inglés. Si falta el campo, la clase vale para las tres.

window.JN_CLASES = [
  {
    num: 110,
    id: 'sonidos',
    temas: ['fonetica'],
    pagina: 'clase-sonidos',
    nivel: 'A1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Sonidos españoles, no ingleses',
      it: 'Suoni spagnoli, non inglesi',
      en: 'Spanish sounds, not English sounds'
    },
    etiquetas: ['pronunciación', 'fonética', 'vocales', 'la jota', 'be y uve',
                'pero y perro', 'erre', 'hache muda', 'que y qui', 'gue y gui',
                'diéresis', 'pingüino', 'tilde', 'acento']
  },
  {
    num: 120,
    id: 'saludos',
    temas: ['expresiones-comunes'],
    pagina: 'clase-saludos',
    nivel: 'A1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Los dos primeros minutos',
      it: 'I primi due minuti',
      en: 'The first two minutes'
    },
    etiquetas: ['saludos', 'tú y usted', 'buenos días', 'buenas tardes', 'buenas noches',
                'encantado', 'me llamo', 'hasta luego', 'despedirse']
  },
  {
    num: 130,
    id: 'sobre-ti',
    temas: ['expresiones-comunes', 'vida-cotidiana'],
    continua: 'saludos',
    pagina: 'clase-sobre-ti',
    nivel: 'A1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Háblame de ti',
      it: 'Parlami di te',
      en: 'Tell me about you'
    },
    etiquetas: ['presentarse', 'de dónde eres', 'a qué te dedicas', 'cuántos años tienes',
                'soy ingeniero', 'tengo treinta años', 'trabajo en', 'trabajo de',
                'estoy casado', 'por la mañana', 'mi familia']
  },
  {
    // Va detrás de «Háblame de ti» porque es lo primero que hace falta para
    // contestar a lo que ahí se pregunta: la edad, el teléfono, una fecha.
    num: 135,
    id: 'numeros',
    temas: ['numeros'],
    pagina: 'clase-numeros',
    nivel: 'A1',
    perfil: 'cualquiera',
    pistas: ['it', 'en'],
    titulo: {
      es: 'Los números, y para qué se usan',
      it: 'I numeri, e a cosa servono',
      en: 'Numbers, and what you use them for'
    },
    etiquetas: ['números', 'veintiuno', 'treinta y uno', 'cien y ciento', 'mil', 'millón',
                'doscientas', 'tener años', 'teléfono', 'precios', 'fechas', 'años']
  },
  {
    num: 140,
    id: 'presente',
    temas: ['regulares', 'irregulares'],
    pagina: 'clase-presente',
    nivel: 'A1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'El presente, y los que lo rompen',
      it: 'Il presente, e quelli che lo rompono',
      en: 'The present, and the ones that break it'
    },
    etiquetas: ['presente', 'conjugación', 'regulares', 'irregulares', 'hago', 'salgo',
                'e→ie', 'o→ue', 'ser', 'estar', 'ir', 'tener']
  },
  {
    // La 140 enseña las formas; esta, para qué sirve el presente donde el
    // inglés usa otra cosa. El «estoy trabajando» que sobra y el «mañana
    // trabajo» ya están en la 310 y la 210: aquí no se repiten.
    num: 145,
    id: 'presente-usos',
    continua: 'presente',
    temas: ['indicativo'],
    pagina: 'clase-presente-usos',
    nivel: 'A1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'El presente hace más de lo que crees',
      it: 'Il presente fa più di quanto credi',
      en: 'The present does more than you think'
    },
    etiquetas: ['presente', 'desde', 'desde hace', 'hace que', 'cuánto tiempo hace',
                'desde cuándo', '¿te ayudo?', '¿me pasas?', 'ofrecer', 'pedir un favor',
                'contar una historia', 'casi me caigo']
  },
  {
    num: 150,
    id: 'to-be',
    temas: ['ser-estar', 'haber-tener'],
    pagina: 'clase-to-be',
    nivel: 'A1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Un «to be» inglés, tres españoles',
      it: 'Un «to be» inglese, tre spagnoli',
      en: 'One «to be» in English, three in Spanish'
    },
    etiquetas: ['ser', 'estar', 'hay', 'to be', 'soy', 'estoy', 'there is']
  },
  {
    num: 160,
    id: 'frio',
    temas: ['clima', 'temperatura'],
    pagina: 'clase-frio',
    nivel: 'A1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Hablar del tiempo',
      it: 'Parlare del tempo',
      en: 'Talking about the weather'
    },
    etiquetas: ['el tiempo', 'hace frío', 'hace sol', 'hay niebla', 'está nublado',
                'llueve', 'qué tiempo hace', 'grados', 'va a llover', 'tener frío']
  },
  {
    num: 165,
    id: 'tener-en',
    continua: 'frio',
    temas: ['haber-tener'],
    pagina: 'clase-tener',
    nivel: 'A1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Lo que en español se tiene',
      it: 'Quello che in spagnolo si ha',
      en: 'What you have in Spanish'
    },
    etiquetas: ['tener hambre', 'tener sed', 'tener sueño', 'tener miedo', 'tener prisa',
                'tener razón', 'tener suerte', 'tener años', 'tener ganas de',
                'mucho y muy']
  },
  {
    num: 170,
    id: 'sin-do',
    temas: ['atn-gramatica'],
    pagina: 'clase-sin-do',
    nivel: 'A1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Aquí no existe el «do»',
      it: 'Qui non esiste il «do»',
      en: 'There is no «do» here'
    },
    etiquetas: ['preguntas', 'negación', 'no', 'nada', 'nadie', 'nunca', '¿verdad?']
  },
  {
    num: 180,
    id: 'gustar',
    temas: ['gustar', 'pronombres'],
    pagina: 'clase-gustar',
    nivel: 'A1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Las cosas te gustan a ti',
      it: 'Le cose piacciono a te',
      en: 'Things please you'
    },
    etiquetas: ['gustar', 'me gusta', 'encantar', 'doler', 'apetecer', 'pronombres']
  },
  {
    num: 190,
    id: 'bando',
    temas: ['genero-numero', 'articulos'],
    pagina: 'clase-bando',
    nivel: 'A1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Cada palabra elige bando',
      it: 'Ogni parola sceglie una squadra',
      en: 'Every noun picks a team'
    },
    etiquetas: ['género', 'concordancia', 'el', 'la', 'adjetivos', 'plural', 'el agua']
  },
  {
    num: 210,
    id: 'costumbre',
    temas: ['perifrasis'],
    pagina: 'clase-costumbre',
    nivel: 'A1–A2',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Tres verbos que llevan a otro',
      it: 'Tre verbi che ne portano un altro',
      en: 'Three verbs that carry another one'
    },
    etiquetas: ['soler', 'ir a + infinitivo', 'tener que', 'hay que', 'perífrasis',
                'costumbre', 'obligación']
  },

  // ─── Español para el trabajo ───,
  {
    num: 220,
    id: 'futuro',
    temas: ['indicativo', 'perifrasis'],
    pagina: 'clase-futuro',
    nivel: 'A1–A2',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'El futuro, y lo que se dice en su lugar',
      it: 'Il futuro, e quello che si dice al suo posto',
      en: 'The future, and what people say instead'
    },
    etiquetas: ['futuro simple', 'hablaré', 'ir a', 'voy a', 'tendré', 'haré',
                'futuro irregular', 'planes', 'predicciones', 'serán las tres',
                'futuro de probabilidad']
  },
  {
    num: 230,
    id: 'marcadores',
    temas: ['conectores', 'las-fechas'],
    pagina: 'clase-marcadores',
    nivel: 'A1–A2',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Las palabras que sujetan una historia',
      it: 'Le parole che reggono una storia',
      en: 'The words that hold a story together'
    },
    etiquetas: ['marcadores temporales', 'conectores', 'anteayer', 'pasado mañana',
                'hace tres días', 'dentro de tres días', 'sin embargo', 'así que',
                'porque', 'como']
  },
  {
    num: 310,
    id: 'menos-piezas',
    temas: ['sujeto-innecesario', 'gerundio'],
    pagina: 'clase-menos-piezas',
    nivel: 'A2',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Quita el «yo», quita el «estoy»',
      it: 'Togli lo «yo», togli lo «estoy»',
      en: 'Drop the «yo», drop the «estoy»'
    },
    etiquetas: ['sujeto innecesario', 'yo', 'estar + gerundio', 'estoy hablando',
                'presente', 'me duele la cabeza']
  },
  {
    num: 315,
    id: 'no-me-digas',
    temas: ['expresiones-comunes'],
    pagina: 'clase-no-me-digas',
    nivel: 'A2',
    perfil: 'cualquiera',
    pistas: ['it', 'en'],
    titulo: {
      es: '¡No me digas! Reaccionar a lo que te cuentan',
      it: '¡No me digas! Reagire a quello che ti raccontano',
      en: '¡No me digas! Reacting to someone\'s news'
    },
    etiquetas: ['expresiones', 'reaccionar', 'qué bien', 'qué pena', 'menos mal',
                'enhorabuena', 'no me digas']
  },
  {
    num: 320,
    id: 'dos-sentidos',
    temas: ['ser-estar'],
    pagina: 'clase-dos-sentidos',
    nivel: 'A2',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Cuando ser y estar cambian lo que dices',
      it: 'Quando ser ed estar cambiano il senso',
      en: 'One adjective, two meanings'
    },
    etiquetas: ['ser', 'estar', 'es aburrido', 'está aburrido', 'es listo',
                'está bueno', 'adjetivos']
  },
  {
    num: 325,
    id: 'quedamos',
    temas: ['expresiones-comunes'],
    pagina: 'clase-quedamos',
    nivel: 'A2',
    perfil: 'cualquiera',
    pistas: ['it', 'en'],
    titulo: {
      es: '¿Quedamos? Hacer planes (y decir que no)',
      it: '¿Quedamos? Fare programmi (e dire di no)',
      en: '¿Quedamos? Making plans (and saying no)'
    },
    etiquetas: ['expresiones', 'quedamos', 'te viene bien', 'te apuntas', 'me apunto', 'venga, vale', 'me viene fatal']
  },
  {
    num: 330,
    id: 'dos-verbos',
    temas: ['atn-verbos'],
    pagina: 'clase-dos-verbos',
    nivel: 'A2',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Un verbo en inglés, dos en español',
      it: 'Un verbo in inglese, due in spagnolo',
      en: 'One English verb, two Spanish ones'
    },
    etiquetas: ['saber', 'conocer', 'pedir', 'preguntar', 'traer', 'llevar',
                'ir', 'venir', 'tiempo', 'hora', 'vez', 'funcionar']
  },
  {
    num: 340,
    id: 'falsos-amigos-en',
    temas: ['falsos-amigos'],
    pagina: 'clase-falsos-amigos',
    nivel: 'A2',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Las que parecen inglesas y no lo son',
      it: 'Quelle che sembrano inglesi e non lo sono',
      en: 'The words that look English and aren’t'
    },
    etiquetas: ['falsos amigos', 'embarazada', 'constipado', 'éxito',
                'actualmente', 'sensible', 'librería', 'molestar']
  },
  {
    num: 350,
    id: 'por-para',
    temas: ['por-para'],
    pagina: 'clase-por-para',
    nivel: 'A2',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Por y para, de una vez',
      it: 'Por e para, una volta per tutte',
      en: 'Por and para, once and for all'
    },
    etiquetas: ['por', 'para', 'preposiciones', 'gracias por', 'por favor',
                'para siempre', 'trabajo para', 'trabajo por', 'por la mañana',
                'para qué', 'por qué']
  },
  {
    num: 360,
    id: 'essere-it',
    temas: ['ser-estar'],
    pagina: 'clase-essere',
    nivel: 'A2',
    perfil: 'italianos',
    pistas: ['it'],
    titulo: {
      es: '«Essere» no es siempre ser',
      it: '«Essere» non è sempre ser',
      en: '«Essere» is not always ser'
    },
    etiquetas: ['ser y estar', 'estoy en casa', 'estoy cansado', 'es alto',
                'está nervioso', 'es aburrido', 'está aburrido', 'es listo',
                'está bueno', 'la fiesta es en mi casa', 'son las tres']
  },
  {
    num: 370,
    id: 'avere-it',
    temas: ['haber-tener'],
    pagina: 'clase-avere',
    nivel: 'A2',
    perfil: 'italianos',
    pistas: ['it'],
    titulo: {
      es: '«Avere» se parte en dos',
      it: '«Avere» si divide in due',
      en: '«Avere» splits in two'
    },
    etiquetas: ['haber y tener', 'he comido', 'tengo un coche', 'he ido', 'hay', 'había', 'hay que', 'tener que', 'tengo hambre', 'participio invariable']
  },
  {
    num: 380,
    id: 'suoni-it',
    temas: ['fonetica'],
    pagina: 'clase-suoni',
    nivel: 'A2',
    perfil: 'italianos',
    pistas: ['it'],
    titulo: {
      es: 'Lo que se oye y lo que se escribe',
      it: 'Quello che si sente e quello che si scrive',
      en: 'What you hear and what you write'
    },
    etiquetas: ['pronunciación', 'la jota', 'gente', 'cinco', 'zapato', 'guerra', 'queso', 'pingüino', 'consonantes dobles', 'profesor', '-ción', '-dad', 'teléfono', 'acento']
  },
  {
    num: 390,
    id: 'desinenze-it',
    temas: ['regulares', 'indicativo'],
    pagina: 'clase-desinenze',
    nivel: 'A2',
    perfil: 'italianos',
    pistas: ['it'],
    titulo: {
      es: 'Las terminaciones del indicativo',
      it: 'Le desinenze dell’indicativo',
      en: 'The indicative endings'
    },
    etiquetas: ['conjugación', 'terminaciones', 'presente', 'imperfecto',
                'indefinido', 'futuro', 'condicional', 'hablo', 'hablaba',
                'hablé', 'hablaré', 'hablaría', 'tres conjugaciones',
                'pretérito perfecto simple', 'cuándo se usa', 'he hablado o hablé',
                'imperfecto o indefinido']
  },
  {
    num: 395,
    id: 'rompe-it',
    temas: ['irregulares'],
    pagina: 'clase-rompe',
    nivel: 'A2',
    perfil: 'italianos',
    pistas: ['it'],
    titulo: {
      es: 'El presente se rompe por dentro',
      it: 'Il presente si rompe da dentro',
      en: 'The present breaks from the inside'
    },
    etiquetas: ['presente irregular', 'diptongación', 'e→ie', 'o→ue', 'u→ue', 'e→i',
                'pienso', 'puedo', 'juego', 'pido', 'duermo', 'quiero', 'empiezo',
                'la bota', 'acento', 'durmiendo', 'ser', 'ir', 'estar', 'dar', 'ver']
  },
  {
    num: 410,
    id: 'la-a',
    temas: ['pronombres'],
    pagina: 'clase-la-a',
    nivel: 'A2–B1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'La «a» que el inglés no tiene, y lo, la, le',
      it: 'La «a» che l’inglese non ha, e lo, la, le',
      en: 'The little «a», and lo, la, le'
    },
    etiquetas: ['a personal', 'veo a María', 'pronombres de objeto', 'lo', 'la',
                'le', 'les', 'se lo', 'cómpralas', 'orden de las palabras']
  },
  {
    num: 415,
    id: 'animo',
    temas: ['expresiones-comunes'],
    pagina: 'clase-animo',
    nivel: 'A2–B1',
    perfil: 'cualquiera',
    pistas: ['it', 'en'],
    titulo: {
      es: '¡Ánimo! Tranquilizar y dar ánimos',
      it: '¡Ánimo! Tranquillizzare e fare coraggio',
      en: '¡Ánimo! Reassuring and encouraging someone'
    },
    etiquetas: ['expresiones', 'ánimo', 'tú puedes', 'mucha suerte', 'tranquilo / tranquila', 'no pasa nada', 'seguro que sale bien']
  },
  {
    num: 420,
    id: 'would',
    temas: ['indicativo'],
    pagina: 'clase-would',
    nivel: 'A2–B1',
    perfil: 'angloparlantes',
    pistas: ['en'],
    titulo: {
      es: 'Would, could, should',
      it: 'Would, could, should',
      en: 'Would, could, should'
    },
    etiquetas: ['condicional', 'hablaría', 'podría', 'debería', 'me gustaría',
                'tendría que', 'quería un café', 'cortesía', 'imperfecto',
                'de niño iba']
  },
  {
    num: 425,
    id: 'me-da-igual',
    temas: ['expresiones-comunes'],
    pagina: 'clase-me-da-igual',
    nivel: 'A2–B1',
    perfil: 'cualquiera',
    pistas: ['it', 'en'],
    titulo: {
      es: 'Me da igual: decidir con un amigo indeciso',
      it: 'Me da igual: decidere con un amico indeciso',
      en: 'Me da igual: deciding with an indecisive friend'
    },
    etiquetas: ['expresiones', 'me da igual', 'me da lo mismo', 'lo que tú quieras', 'como quieras', 'ni fu ni fa', 'está regular']
  },
  {
    num: 430,
    id: 'formas-pasado',
    temas: ['indicativo', 'irregulares'],
    pagina: 'clase-formas-pasado',
    nivel: 'A2–B1',
    perfil: 'cualquiera',
    titulo: {
      es: 'Los verbos irregulares en pasado',
      it: 'I verbi irregolari al passato',
      en: 'Irregular verbs in the past'
    },
    etiquetas: ['verbos irregulares', 'indefinido irregular', 'pasados fuertes',
                'participios irregulares', 'fui', 'estuve', 'tuve', 'hice', 'dije',
                'pidió', 'durmió', 'leyó', 'era, iba, veía']
  },
  {
    num: 435,
    id: 'estoy-harto',
    temas: ['expresiones-comunes'],
    pagina: 'clase-estoy-harto',
    nivel: 'A2–B1',
    perfil: 'cualquiera',
    pistas: ['it', 'en'],
    titulo: {
      es: '¡Estoy harto! Quejarse (y que te calmen)',
      it: '¡Estoy harto! Lamentarsi (e farsi calmare)',
      en: '¡Estoy harto! Complaining (and calming down)'
    },
    etiquetas: ['expresiones', 'estoy harto / harta de', 'estoy hasta las narices', 'no aguanto más', 'siempre igual', 'me saca de quicio', 'es un palo']
  },
  // ─── Para angloparlantes de nivel básico. Solo en inglés. ───,
  {
    num: 440,
    id: 'tres-pasados',
    temas: ['indicativo'],
    continua: 'formas-pasado',
    pagina: 'clase-tres-pasados',
    nivel: 'A2–B1',
    perfil: 'cualquiera',
    titulo: {
      es: 'Los tres pasados en la misma mesa',
      it: 'I tre passati sullo stesso tavolo',
      en: 'The three pasts on one table'
    },
    etiquetas: ['indefinido', 'imperfecto', 'perfecto compuesto',
                'pretérito perfecto simple', 'passato remoto', 'he hablado o hablé',
                'imperfecto o indefinido', 'contar una historia',
                'hablé', 'he hablado', 'hablaba']
  },
  {
    // Los tres pasados aplicados a algo que se cuenta con ganas: un partido.
    // Hoy (la entrevista al acabar) con «he visto», al día siguiente con
    // «vi»; el imperfecto para la escena y el indefinido para las jugadas.
    num: 445,
    id: 'barca',
    temas: ['indicativo', 'deportes'],
    continua: 'tres-pasados',
    pagina: 'clase-barca',
    nivel: 'A2–B1',
    perfil: 'cualquiera',
    pistas: ['en'],
    titulo: {
      es: 'El partido del Barça, contado en pasado',
      it: 'La partita del Barça, raccontata al passato',
      en: 'The Barça match, told in the past'
    },
    etiquetas: ['fútbol', 'partido', 'he visto', 'vi al Barça', 'jugué', 'marqué',
                'regatear', 'pasar', 'tirar', 'entrenar', 'apoyar', 'cantar',
                'hizo una parada', 'fue penalti', 'íbamos perdiendo', 'remontada']
  },
  {
    num: 450,
    id: 'seis-formas',
    temas: ['perifrasis', 'gerundio'],
    pagina: 'clase-seis-formas',
    nivel: 'A2–B1',
    perfil: 'cualquiera',
    titulo: {
      es: 'Las seis formas que lo dicen todo',
      it: 'Le sei forme che dicono tutto',
      en: 'The six forms that say it all'
    },
    etiquetas: ['pretérito perfecto', 'estar + gerundio', 'ir a + infinitivo',
                'haber', 'estar', 'ir']
  },

  {
    num: 455,
    id: 'que-fuerte',
    temas: ['expresiones-comunes'],
    pagina: 'clase-que-fuerte',
    nivel: 'A2–B1',
    perfil: 'cualquiera',
    pistas: ['it', 'en'],
    titulo: {
      es: '¡Qué fuerte! Sorpresa y cotilleo',
      it: '¡Qué fuerte! Sorpresa e pettegolezzi',
      en: '¡Qué fuerte! Surprise and gossip'
    },
    etiquetas: ['expresiones', 'en serio', 'anda ya', 'no me lo puedo creer', 'qué fuerte', 'me he quedado de piedra', 'flipar']
  },
  {
    num: 460,
    id: 'falsos-amigos-it',
    temas: ['falsos-amigos'],
    pagina: 'clase-falsos-amigos',
    nivel: 'A2–B1',
    perfil: 'italianos',
    pistas: ['it'],
    titulo: {
      es: 'Las palabras que parecen las mismas',
      it: 'Le parole che sembrano le stesse',
      en: 'The words that look the same'
    },
    etiquetas: ['falsos amigos', 'burro', 'aceite', 'gamba', 'topo', 'salir y subir',
                'todavía', 'largo', 'guardar y mirar', 'esperar', 'género distinto',
                'la leche', 'el domingo']
  },
  {
    num: 470,
    id: 'piccole-it',
    temas: ['mucho-muy', 'preposiciones', 'por-para'],
    pagina: 'clase-piccole',
    nivel: 'A2–B1',
    perfil: 'italianos',
    pistas: ['it'],
    titulo: {
      es: 'Las palabras pequeñas, que son las peores',
      it: 'Le parole piccole, che sono le peggiori',
      en: 'The little words, which are the worst'
    },
    etiquetas: ['muy y mucho', 'a y en', 'vivo en Madrid', 'desde', 'a casa de', 'también', 'tampoco', 'todavía', 'ya', 'pensar en', 'soñar con', 'casarse con', 'preposiciones', 'por y para', 'para ti', 'por ti', 'durante']
  },
  {
    num: 480,
    id: 'verbi-it',
    temas: ['pedir-preguntar', 'traer-llevar', 'verbos-cambio'],
    pagina: 'clase-verbi',
    nivel: 'A2–B1',
    perfil: 'italianos',
    pistas: ['it'],
    titulo: {
      es: 'Un verbo tuyo, dos españoles',
      it: 'Un verbo tuo, due spagnoli',
      en: 'One verb of yours, two Spanish ones'
    },
    etiquetas: ['pedir y preguntar', 'llevar y traer', 'tomar y coger',
                'ponerse', 'hacerse', 'volverse', 'preguntar por', 'llevo gafas',
                'llevo dos años', 'se puso rojo', 'se hizo médico', 'se volvió loco']
  },
  {
    num: 490,
    id: 'yo-it',
    temas: ['irregulares', 'subjuntivo'],
    continua: 'rompe-it',
    pagina: 'clase-yo',
    nivel: 'A2–B1',
    perfil: 'italianos',
    pistas: ['it'],
    titulo: {
      es: 'El «yo» que va por libre',
      it: 'L’«io» che va per conto suo',
      en: 'The «yo» that goes its own way'
    },
    etiquetas: ['hago', 'salgo', 'pongo', 'tengo', 'vengo', 'digo', 'conozco',
                'conduzco', 'sé', 'doy', 'veo', 'futuro irregular', 'tendré',
                'saldré', 'haré', 'diré', 'condicional irregular', 'subjuntivo',
                'imperativo de usted']
  },
  {
    num: 510,
    id: 'motor',
    temas: ['perifrasis', 'indicativo'],
    continua: 'seis-formas',
    pagina: 'clase-motor',
    nivel: 'B1–B2',
    perfil: 'cualquiera',
    titulo: {
      es: 'El motor manda',
      it: 'Il motore comanda',
      en: 'The engine is in charge'
    },
    etiquetas: ['había comido', 'estaba comiendo', 'iba a comer',
                'pluscuamperfecto', 'imperfecto continuo']
  },
  {
    num: 515,
    id: 'hacer-las-paces',
    temas: ['expresiones-comunes'],
    pagina: 'clase-hacer-las-paces',
    nivel: 'B1–B2',
    perfil: 'cualquiera',
    pistas: ['it', 'en'],
    titulo: {
      es: 'Hacer las paces: discutir y arreglarlo',
      it: 'Hacer las paces: litigare e fare pace',
      en: 'Hacer las paces: arguing and making up'
    },
    etiquetas: ['expresiones', 'me pone de los nervios', 'no te pongas así', 'eso no tiene nada que ver', 'se me fue de las manos', 'no era mi intención', 'hacer las paces']
  },
  {
    num: 520,
    id: 'llamada',
    temas: ['profesional-telefono', 'profesional-deletrear'],
    pagina: 'clase-llamada',
    nivel: 'B1–B2',
    perfil: 'trabajo',
    titulo: {
      es: 'Una llamada de principio a fin',
      it: 'Una telefonata dall’inizio alla fine',
      en: 'A phone call from start to finish'
    },
    etiquetas: ['teléfono', 'deletrear', 'recado', 'contestador', 'números',
                '¿de parte de quién?']
  },
  {
    num: 530,
    id: 'suavizar',
    temas: ['profesional-registro', 'subjuntivo'],
    pagina: 'clase-suavizar',
    nivel: 'B1–B2',
    perfil: 'trabajo',
    titulo: {
      es: 'Decirlo sin que suene a orden',
      it: 'Dirlo senza che suoni come un ordine',
      en: 'Saying it without sounding like an order'
    },
    etiquetas: ['cortesía', 'condicional', 'imperfecto de cortesía', 'subjuntivo',
                'pedir', 'discrepar']
  },
  {
    num: 540,
    id: 'si-tuviera',
    temas: ['subjuntivo', 'indicativo'],
    pagina: 'clase-si-tuviera',
    nivel: 'B1–B2',
    perfil: 'cualquiera',
    titulo: {
      es: 'Si tuviera dinero…',
      it: 'Si tuviera dinero…',
      en: 'Si tuviera dinero…'
    },
    etiquetas: ['subjuntivo', 'imperfecto de subjuntivo', 'si tuviera', 'condicional',
                'hipótesis', 'si tendría', 'ojalá', 'como si', 'si hubiera tenido',
                'tuviera', 'fuera', 'hiciera']
  },
  {
    num: 550,
    id: 'cuando-llegues',
    temas: ['subjuntivo'],
    pagina: 'clase-cuando-llegues',
    nivel: 'B1–B2',
    perfil: 'cualquiera',
    titulo: {
      es: 'Cuando llegues',
      it: 'Cuando llegues',
      en: 'Cuando llegues'
    },
    etiquetas: ['subjuntivo', 'presente de subjuntivo', 'quiero que', 'me alegra que',
                'es importante que', 'no creo que', 'creo que', 'cuando + subjuntivo',
                'en cuanto', 'hasta que', 'antes de que', 'tenga', 'vaya', 'sea']
  },
  {
    num: 610,
    id: 'reunion',
    temas: ['profesional-reuniones', 'profesional-videollamada'],
    pagina: 'clase-reunion',
    nivel: 'B2',
    perfil: 'trabajo',
    titulo: {
      es: 'La reunión: entrar, opinar y cerrar',
      it: 'La riunione: entrare, opinare e chiudere',
      en: 'Meetings: getting in, weighing in, wrapping up'
    },
    etiquetas: ['reuniones', 'pedir la palabra', 'interrumpir', 'opinar', 'acuerdo',
                'repartir tareas', 'videollamada']
  },
  {
    num: 615,
    id: 'que-cara',
    temas: ['modismos'],
    pagina: 'clase-que-cara',
    nivel: 'B2',
    perfil: 'cualquiera',
    pistas: ['it', 'en'],
    titulo: {
      es: '¡Qué cara! Hablar de un compañero',
      it: '¡Qué cara! Parlare di un collega',
      en: '¡Qué cara! Talking about a colleague'
    },
    etiquetas: ['expresiones', 'tener cara / ser un caradura', 'no tener pelos en la lengua', 'estar en las nubes', 'meter la pata', 'dar la lata', 'tomar el pelo']
  },
  {
    num: 620,
    id: 'italiano-trabajo',
    temas: ['falsos-amigos', 'profesional-videollamada'],
    profundiza: 'falsos-amigos-it',
    pagina: 'clase-italiano-trabajo',
    nivel: 'B2',
    perfil: 'italianos',
    pistas: ['it'],
    titulo: {
      es: 'Cuando el italiano te traiciona',
      it: 'Quando l’italiano ti tradisce',
      en: 'When Italian trips you up'
    },
    etiquetas: ['interferencias', 'italiano', 'teléfono', 'videollamada', 'falsos amigos']
  }
];

// Busca una clase por su id. Devuelve null si ya no existe (por ejemplo,
// si se retira una clase del catálogo pero algún alumno la tenía asignada).
window.jnClasePorId = function(id){
  return (window.JN_CLASES || []).find(c => c.id === id) || null;
};

// Lo que un alumno ya ha dado, de lo último a lo más antiguo, tal como lo
// quiere «Cinco minutos de tus clases» (ejercicios.js): el id de cada clase del
// catálogo —también la de un repaso— y «t:tema» por cada tema de una clase
// rápida. Solo lo que ya ha pasado: de una clase que todavía no se ha dado no
// tiene sentido preguntarle. Lo que no tiene fecha va al final.
// La usan «Mis clases» y la portada, para que el botón diga lo mismo en las dos.
window.jnVisto = function(asignadas, hoy){
  const visto = [];
  (asignadas || []).filter(a => a.fecha && a.fecha <= hoy)
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
    .concat((asignadas || []).filter(a => !a.fecha))
    .forEach(a => {
      const r = a.rapida;
      const claseId = r ? r.repasoDe : a.id;
      const c = claseId && window.jnClasePorId(claseId);
      if(c && c.temas && c.temas.length){
        if(visto.indexOf(c.id) < 0) visto.push(c.id);
      } else if(r && !r.repasoDe){
        (r.temas || []).forEach(id => {
          const t = window.jnTemaPorId && window.jnTemaPorId(id);
          if(t && visto.indexOf('t:' + t.id) < 0) visto.push('t:' + t.id);
        });
      }
    });
  // un tope, que la lista viaja en la dirección: con las 40 últimas cosas
  // vistas hay de sobra para una tanda de seis
  return visto.slice(0, 40);
};
