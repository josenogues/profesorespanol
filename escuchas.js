// Escuchas: diálogos cortos para practicar el oído por tu cuenta (dic 2026).
//
// Cada diálogo se oye entero (un mp3 en audio/escucha-<id>.mp3, grabado con
// herramientas/audios_web.py del estudio de vídeos) y luego se contestan unas
// preguntas sobre lo que se ha oído. La transcripción está escondida tras un
// botón; cada frase lleva su traducción (it/en) escondida también.
//
// `acentos`: de dónde es cada voz y en qué se nota. Sale en una ventanita al
// tocar la etiqueta del acento (en el idioma del alumno).
//
// `quien` de cada línea es una clave de `personas`; `voz` es el perfil de
// ElevenLabs (lucia, javi o uno de los acentos). Es JSON puro a propósito:
// el estudio lo lee tal cual para grabar.

window.JN_ESCUCHAS = [
  {
    "id": "finde-madrid",
    "titulo": "¿Quedamos este finde?",
    "nivel": "A2",
    "acento": "madrid",
    "personas": {
      "lucia": {
        "nombre": "Lucía",
        "voz": "lucia",
        "acento": "madrid"
      },
      "javi": {
        "nombre": "Javi",
        "voz": "javi",
        "acento": "madrid"
      }
    },
    "lineas": [
      {
        "quien": "lucia",
        "es": "Javi, ¿qué haces este finde?",
        "it": "Javi, cosa fai questo weekend?",
        "en": "Javi, what are you up to this weekend?"
      },
      {
        "quien": "javi",
        "es": "El sábado por la mañana trabajo, pero por la tarde estoy libre. ¿Por qué?",
        "it": "Sabato mattina lavoro, ma il pomeriggio sono libero. Perché?",
        "en": "On Saturday morning I'm working, but in the afternoon I'm free. Why?"
      },
      {
        "quien": "lucia",
        "es": "Han abierto un bar de tapas nuevo en Lavapiés. ¿Te apetece ir?",
        "it": "Hanno aperto un nuovo bar di tapas a Lavapiés. Ti va di andare?",
        "en": "A new tapas bar has opened in Lavapiés. Do you fancy going?"
      },
      {
        "quien": "javi",
        "es": "¡Vale! ¿A qué hora quedamos?",
        "it": "Va bene! A che ora ci vediamo?",
        "en": "OK! What time shall we meet?"
      },
      {
        "quien": "lucia",
        "es": "¿A las ocho, en la salida del metro?",
        "it": "Alle otto, all'uscita della metro?",
        "en": "At eight, at the metro exit?"
      },
      {
        "quien": "javi",
        "es": "Mejor a las ocho y media, que salgo tarde del curro.",
        "it": "Meglio alle otto e mezza, che esco tardi dal lavoro.",
        "en": "Better at half past eight, I finish work late."
      },
      {
        "quien": "lucia",
        "es": "Vale. Y si llegas tarde, te pido una caña.",
        "it": "Va bene. E se arrivi tardi, ti ordino una birra.",
        "en": "OK. And if you're late, I'll order you a beer."
      },
      {
        "quien": "javi",
        "es": "¡Trato hecho! Hasta el sábado.",
        "it": "Affare fatto! A sabato.",
        "en": "Deal! See you on Saturday."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Cuándo trabaja Javi?",
        "ok": "el sábado por la mañana",
        "opciones": [
          "el sábado por la mañana",
          "el sábado por la tarde",
          "el domingo"
        ],
        "trad": {
          "it": "Quando lavora Javi?",
          "en": "When does Javi work?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿A qué hora quedan al final?",
        "ok": "a las ocho y media",
        "opciones": [
          "a las ocho",
          "a las ocho y media",
          "a las nueve"
        ],
        "trad": {
          "it": "A che ora si vedono alla fine?",
          "en": "What time do they finally meet?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué significa «el curro»?",
        "ok": "el trabajo",
        "opciones": [
          "el trabajo",
          "el metro",
          "el bar"
        ],
        "trad": {
          "it": "Cosa significa «el curro»?",
          "en": "What does “el curro” mean?"
        }
      }
    ]
  },
  {
    "id": "mercado-sevilla",
    "titulo": "En el mercado de Triana",
    "nivel": "A2",
    "acento": "andalucia",
    "personas": {
      "paco": {
        "nombre": "Paco, el frutero",
        "voz": "andaluz",
        "acento": "andalucia"
      },
      "lucia": {
        "nombre": "Lucía",
        "voz": "lucia",
        "acento": "madrid"
      }
    },
    "lineas": [
      {
        "quien": "paco",
        "es": "¡Buenos días, niña! ¿Qué te pongo?",
        "it": "Buongiorno, ragazza! Cosa ti do?",
        "en": "Morning, love! What can I get you?"
      },
      {
        "quien": "lucia",
        "es": "Buenos días. ¿A cuánto están los tomates?",
        "it": "Buongiorno. Quanto costano i pomodori?",
        "en": "Good morning. How much are the tomatoes?"
      },
      {
        "quien": "paco",
        "es": "A dos euros el kilo. Mira qué buenos, recién traídos del campo.",
        "it": "Due euro al chilo. Guarda che belli, appena arrivati dalla campagna.",
        "en": "Two euros a kilo. Look how good they are, fresh from the farm."
      },
      {
        "quien": "lucia",
        "es": "Pues póngame un kilo. Y medio kilo de pimientos verdes.",
        "it": "Allora me ne dia un chilo. E mezzo chilo di peperoni verdi.",
        "en": "Then I'll have a kilo. And half a kilo of green peppers."
      },
      {
        "quien": "paco",
        "es": "Muy bien. ¿Algo más? Las fresas de Huelva están buenísimas.",
        "it": "Benissimo. Altro? Le fragole di Huelva sono buonissime.",
        "en": "Very good. Anything else? The strawberries from Huelva are lovely."
      },
      {
        "quien": "lucia",
        "es": "Vale, una caja de fresas también. ¿Cuánto es todo?",
        "it": "Va bene, anche una cassetta di fragole. Quant'è in tutto?",
        "en": "OK, a box of strawberries too. How much is it all?"
      },
      {
        "quien": "paco",
        "es": "Son seis euros con cincuenta.",
        "it": "Sono sei euro e cinquanta.",
        "en": "That's six fifty."
      },
      {
        "quien": "lucia",
        "es": "Aquí tiene. ¡Gracias!",
        "it": "Ecco a lei. Grazie!",
        "en": "Here you are. Thanks!"
      },
      {
        "quien": "paco",
        "es": "A ti, guapa. ¡Hasta mañana!",
        "it": "Grazie a te, bella. A domani!",
        "en": "Thank you, love. See you tomorrow!"
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Cuánto cuesta un kilo de tomates?",
        "ok": "dos euros",
        "opciones": [
          "dos euros",
          "seis euros",
          "cincuenta céntimos"
        ],
        "trad": {
          "it": "Quanto costa un chilo di pomodori?",
          "en": "How much is a kilo of tomatoes?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué compra Lucía?",
        "ok": "tomates, pimientos y fresas",
        "opciones": [
          "tomates, pimientos y fresas",
          "solo tomates",
          "tomates y naranjas"
        ],
        "trad": {
          "it": "Cosa compra Lucía?",
          "en": "What does Lucía buy?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Cuánto paga en total?",
        "ok": "6,50 €",
        "opciones": [
          "6,50 €",
          "5,60 €",
          "2 €"
        ],
        "trad": {
          "it": "Quanto paga in tutto?",
          "en": "How much does she pay in total?"
        }
      }
    ]
  },
  {
    "id": "depa-mexico",
    "titulo": "Un departamento en la Roma",
    "nivel": "B1",
    "acento": "mexico",
    "personas": {
      "andrea": {
        "nombre": "Andrea",
        "voz": "mexicana",
        "acento": "mexico"
      },
      "diego": {
        "nombre": "Diego",
        "voz": "mexicano",
        "acento": "mexico"
      }
    },
    "lineas": [
      {
        "quien": "andrea",
        "es": "¿Bueno?",
        "it": "Pronto?",
        "en": "Hello?"
      },
      {
        "quien": "diego",
        "es": "Hola, buenas tardes. Le llamo por el departamento que rentan en la colonia Roma.",
        "it": "Salve, buonasera. La chiamo per l'appartamento in affitto nel quartiere Roma.",
        "en": "Hi, good afternoon. I'm calling about the flat for rent in the Roma neighbourhood."
      },
      {
        "quien": "andrea",
        "es": "Ah, sí, claro. ¿Qué le gustaría saber?",
        "it": "Ah, sì, certo. Cosa vorrebbe sapere?",
        "en": "Oh yes, of course. What would you like to know?"
      },
      {
        "quien": "diego",
        "es": "¿Cuánto es la renta al mes?",
        "it": "Quanto è l'affitto al mese?",
        "en": "How much is the rent per month?"
      },
      {
        "quien": "andrea",
        "es": "Son doce mil pesos, con el agua incluida. La luz se paga aparte.",
        "it": "Sono dodicimila pesos, acqua inclusa. La luce si paga a parte.",
        "en": "It's twelve thousand pesos, water included. Electricity is paid separately."
      },
      {
        "quien": "diego",
        "es": "¿Y está amueblado?",
        "it": "Ed è arredato?",
        "en": "And is it furnished?"
      },
      {
        "quien": "andrea",
        "es": "La cocina está equipada y la recámara tiene clóset, pero la sala no tiene muebles.",
        "it": "La cucina è attrezzata e la camera ha l'armadio a muro, ma il soggiorno non ha mobili.",
        "en": "The kitchen is equipped and the bedroom has a built-in wardrobe, but the living room has no furniture."
      },
      {
        "quien": "diego",
        "es": "Perfecto. ¿Lo puedo ir a ver hoy?",
        "it": "Perfetto. Posso andare a vederlo oggi?",
        "en": "Perfect. Can I go and see it today?"
      },
      {
        "quien": "andrea",
        "es": "Ahorita no puedo, pero mañana a las cinco, sin problema.",
        "it": "Adesso non posso, ma domani alle cinque, nessun problema.",
        "en": "I can't right now, but tomorrow at five, no problem."
      },
      {
        "quien": "diego",
        "es": "Órale, mañana a las cinco. ¡Muchas gracias!",
        "it": "D'accordo, domani alle cinque. Grazie mille!",
        "en": "Great, tomorrow at five. Thanks a lot!"
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Qué incluye la renta?",
        "ok": "el agua",
        "opciones": [
          "el agua",
          "la luz",
          "el agua y la luz"
        ],
        "trad": {
          "it": "Cosa include l'affitto?",
          "en": "What does the rent include?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué parte del departamento no tiene muebles?",
        "ok": "la sala",
        "opciones": [
          "la sala",
          "la recámara",
          "la cocina"
        ],
        "trad": {
          "it": "Quale parte dell'appartamento non ha mobili?",
          "en": "Which part of the flat has no furniture?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Cuándo va a verlo Diego?",
        "ok": "mañana a las cinco",
        "opciones": [
          "hoy",
          "mañana a las cinco",
          "ahorita"
        ],
        "trad": {
          "it": "Quando va a vederlo Diego?",
          "en": "When is Diego going to see it?"
        }
      }
    ]
  },
  {
    "id": "cafe-buenos-aires",
    "titulo": "Un cortado en San Telmo",
    "nivel": "B1",
    "acento": "argentina",
    "personas": {
      "sofi": {
        "nombre": "Sofi",
        "voz": "argentina",
        "acento": "argentina"
      },
      "nico": {
        "nombre": "Nico",
        "voz": "argentino",
        "acento": "argentina"
      }
    },
    "lineas": [
      {
        "quien": "sofi",
        "es": "Para mí, un cortado y dos medialunas, por favor.",
        "it": "Per me, un macchiato e due cornetti, per favore.",
        "en": "For me, a cortado and two croissants, please."
      },
      {
        "quien": "nico",
        "es": "Y para mí, un café con leche. Che, ¿vos no tenías que trabajar hoy?",
        "it": "E per me un caffellatte. Ehi, ma tu oggi non dovevi lavorare?",
        "en": "And a white coffee for me. Hey, weren't you supposed to be working today?"
      },
      {
        "quien": "sofi",
        "es": "No, hoy me tomé el día. ¿Querés hacer algo a la tarde?",
        "it": "No, oggi mi sono presa la giornata. Vuoi fare qualcosa nel pomeriggio?",
        "en": "No, I took the day off. Do you want to do something this afternoon?"
      },
      {
        "quien": "nico",
        "es": "Dale. Podemos caminar por San Telmo, que hoy hay feria.",
        "it": "Dai. Possiamo fare una passeggiata a San Telmo, che oggi c'è il mercatino.",
        "en": "Sure. We could walk around San Telmo, there's a street market today."
      },
      {
        "quien": "sofi",
        "es": "Me encanta. ¿Y después vamos al cine?",
        "it": "Mi piace un sacco. E dopo andiamo al cinema?",
        "en": "I love that. And afterwards shall we go to the cinema?"
      },
      {
        "quien": "nico",
        "es": "Bueno, pero la película la elijo yo.",
        "it": "Va bene, ma il film lo scelgo io.",
        "en": "OK, but I'm choosing the film."
      },
      {
        "quien": "sofi",
        "es": "Ya sé lo que vas a elegir. ¡Otra vez una de acción!",
        "it": "So già cosa sceglierai. Di nuovo un film d'azione!",
        "en": "I already know what you'll pick. An action film again!"
      },
      {
        "quien": "nico",
        "es": "Sí, ¿y qué? Ahora pedimos la cuenta y nos vamos.",
        "it": "Sì, e allora? Adesso chiediamo il conto e andiamo.",
        "en": "Yes, so what? Let's get the bill now and go."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Qué pide Sofi?",
        "ok": "un cortado y dos medialunas",
        "opciones": [
          "un cortado y dos medialunas",
          "un café con leche",
          "un té"
        ],
        "trad": {
          "it": "Cosa ordina Sofi?",
          "en": "What does Sofi order?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Por qué no trabaja Sofi hoy?",
        "ok": "se tomó el día",
        "opciones": [
          "se tomó el día",
          "está enferma",
          "es domingo"
        ],
        "trad": {
          "it": "Perché Sofi oggi non lavora?",
          "en": "Why isn't Sofi working today?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué van a hacer primero?",
        "ok": "caminar por la feria",
        "opciones": [
          "caminar por la feria",
          "ir al cine",
          "volver a casa"
        ],
        "trad": {
          "it": "Cosa faranno prima?",
          "en": "What will they do first?"
        }
      }
    ]
  },
  {
    "id": "mate-montevideo",
    "titulo": "Un mate en la rambla",
    "nivel": "A2",
    "acento": "uruguay",
    "personas": {
      "nacho": {
        "nombre": "Nacho",
        "voz": "uruguayo",
        "acento": "uruguay"
      },
      "lucia": {
        "nombre": "Lucía",
        "voz": "lucia",
        "acento": "madrid"
      }
    },
    "lineas": [
      {
        "quien": "nacho",
        "es": "¡Bienvenida a Montevideo! ¿Querés un mate?",
        "it": "Benvenuta a Montevideo! Vuoi un mate?",
        "en": "Welcome to Montevideo! Would you like some mate?"
      },
      {
        "quien": "lucia",
        "es": "Vale, gracias. Nunca lo he probado.",
        "it": "Va bene, grazie. Non l'ho mai provato.",
        "en": "OK, thanks. I've never tried it."
      },
      {
        "quien": "nacho",
        "es": "Tomá. Ojo, que está caliente. Se toma despacito.",
        "it": "Tieni. Attenzione, che è caldo. Si beve piano piano.",
        "en": "Here you go. Careful, it's hot. You sip it slowly."
      },
      {
        "quien": "lucia",
        "es": "Mmm, es un poco amargo, pero me gusta.",
        "it": "Mmm, è un po' amaro, ma mi piace.",
        "en": "Mmm, it's a bit bitter, but I like it."
      },
      {
        "quien": "nacho",
        "es": "¿Viste? Acá lo tomamos todo el día: en el trabajo, en la playa, en la rambla…",
        "it": "Hai visto? Qui lo beviamo tutto il giorno: al lavoro, in spiaggia, sulla rambla…",
        "en": "See? Here we drink it all day: at work, on the beach, on the rambla…"
      },
      {
        "quien": "lucia",
        "es": "¿Y qué es la rambla?",
        "it": "E cos'è la rambla?",
        "en": "And what's the rambla?"
      },
      {
        "quien": "nacho",
        "es": "Es el paseo al lado del río. Tiene más de veinte kilómetros.",
        "it": "È il lungofiume. È lungo più di venti chilometri.",
        "en": "It's the promenade along the river. It's more than twenty kilometres long."
      },
      {
        "quien": "lucia",
        "es": "¡Qué bien! ¿Y después?",
        "it": "Che bello! E dopo?",
        "en": "Great! And afterwards?"
      },
      {
        "quien": "nacho",
        "es": "Después, un chivito en el bar de mi tío. ¿Vamos?",
        "it": "Dopo, un chivito nel bar di mio zio. Andiamo?",
        "en": "Afterwards, a chivito at my uncle's bar. Shall we go?"
      },
      {
        "quien": "lucia",
        "es": "¡Vamos!",
        "it": "Andiamo!",
        "en": "Let's go!"
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Qué le parece el mate a Lucía?",
        "ok": "un poco amargo",
        "opciones": [
          "un poco amargo",
          "muy dulce",
          "demasiado caliente"
        ],
        "trad": {
          "it": "Cosa pensa Lucía del mate?",
          "en": "What does Lucía think of the mate?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué es la rambla?",
        "ok": "un paseo al lado del río",
        "opciones": [
          "un paseo al lado del río",
          "un bar",
          "una playa"
        ],
        "trad": {
          "it": "Cos'è la rambla?",
          "en": "What's the rambla?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Dónde van a comer?",
        "ok": "en el bar del tío de Nacho",
        "opciones": [
          "en el bar del tío de Nacho",
          "en la playa",
          "en casa"
        ],
        "trad": {
          "it": "Dove vanno a mangiare?",
          "en": "Where are they going to eat?"
        }
      }
    ]
  },
  {
    "id": "guagua-habana",
    "titulo": "La guagua no viene",
    "nivel": "B1",
    "acento": "cuba",
    "personas": {
      "aaron": {
        "nombre": "Aarón",
        "voz": "cubano",
        "acento": "cuba"
      },
      "claudia": {
        "nombre": "Claudia",
        "voz": "cubana",
        "acento": "cuba"
      }
    },
    "lineas": [
      {
        "quien": "aaron",
        "es": "¡Oye, Claudia! ¿Para dónde vas tan apurada?",
        "it": "Ehi, Claudia! Dove vai così di corsa?",
        "en": "Hey, Claudia! Where are you off to in such a hurry?"
      },
      {
        "quien": "claudia",
        "es": "Para el trabajo, chico. La guagua no viene y llevo media hora esperando.",
        "it": "Al lavoro. L'autobus non arriva e aspetto da mezz'ora.",
        "en": "To work. The bus isn't coming and I've been waiting for half an hour."
      },
      {
        "quien": "aaron",
        "es": "¿Media hora? Eso no es nada. Ayer yo esperé una hora entera.",
        "it": "Mezz'ora? Non è niente. Ieri io ho aspettato un'ora intera.",
        "en": "Half an hour? That's nothing. Yesterday I waited a whole hour."
      },
      {
        "quien": "claudia",
        "es": "Ay, no me digas. ¿Y tú adónde vas?",
        "it": "Ma dai. E tu dove vai?",
        "en": "Oh, you don't say. And where are you going?"
      },
      {
        "quien": "aaron",
        "es": "Al Malecón, a ver a mi primo. Si quieres, cogemos un almendrón entre los dos.",
        "it": "Al Malecón, a trovare mio cugino. Se vuoi, prendiamo un almendrón insieme.",
        "en": "To the Malecón, to see my cousin. If you like, we can share an almendrón."
      },
      {
        "quien": "claudia",
        "es": "¿Y cuánto cuesta?",
        "it": "E quanto costa?",
        "en": "And how much is it?"
      },
      {
        "quien": "aaron",
        "es": "Doscientos pesos cada uno, más o menos.",
        "it": "Duecento pesos a testa, più o meno.",
        "en": "Two hundred pesos each, more or less."
      },
      {
        "quien": "claudia",
        "es": "Dale, vamos, que ya llego tarde.",
        "it": "Dai, andiamo, che sono già in ritardo.",
        "en": "OK, let's go, I'm already late."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Por qué tiene prisa Claudia?",
        "ok": "llega tarde al trabajo",
        "opciones": [
          "llega tarde al trabajo",
          "va a la playa",
          "va a ver a su primo"
        ],
        "trad": {
          "it": "Perché Claudia ha fretta?",
          "en": "Why is Claudia in a hurry?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Cuánto esperó Aarón ayer?",
        "ok": "una hora",
        "opciones": [
          "media hora",
          "una hora",
          "dos horas"
        ],
        "trad": {
          "it": "Quanto ha aspettato Aarón ieri?",
          "en": "How long did Aarón wait yesterday?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué es una «guagua» en Cuba?",
        "ok": "un autobús",
        "opciones": [
          "un autobús",
          "un taxi",
          "un tren"
        ],
        "trad": {
          "it": "Cos'è una «guagua» a Cuba?",
          "en": "What is a “guagua” in Cuba?"
        }
      }
    ]
  },
  {
    "id": "playa-puerto-rico",
    "titulo": "Mañana, a Luquillo",
    "nivel": "B1",
    "acento": "puertorico",
    "personas": {
      "berto": {
        "nombre": "Berto",
        "voz": "boricua",
        "acento": "puertorico"
      },
      "vero": {
        "nombre": "Vero",
        "voz": "boricua_f",
        "acento": "puertorico"
      }
    },
    "lineas": [
      {
        "quien": "berto",
        "es": "Nena, ¿vamos a la playa mañana?",
        "it": "Ehi, andiamo al mare domani?",
        "en": "Hey, shall we go to the beach tomorrow?"
      },
      {
        "quien": "vero",
        "es": "¡Claro! ¿A cuál? ¿A Luquillo?",
        "it": "Certo! Quale? Luquillo?",
        "en": "Sure! Which one? Luquillo?"
      },
      {
        "quien": "berto",
        "es": "Sí. Salimos a las ocho, que después hay mucho tapón.",
        "it": "Sì. Partiamo alle otto, che dopo c'è molto traffico.",
        "en": "Yes. We'll leave at eight, there's lots of traffic later."
      },
      {
        "quien": "vero",
        "es": "Perfecto. Yo llevo la nevera con agua y frutas.",
        "it": "Perfetto. Io porto la borsa frigo con acqua e frutta.",
        "en": "Perfect. I'll bring the cool box with water and fruit."
      },
      {
        "quien": "berto",
        "es": "Y yo te busco en el carro. Después comemos en los kioscos.",
        "it": "E io ti passo a prendere in macchina. Dopo mangiamo ai chioschi.",
        "en": "And I'll pick you up in the car. Then we'll eat at the kiosks."
      },
      {
        "quien": "vero",
        "es": "¡Qué chévere! Me encantan las alcapurrias.",
        "it": "Che bello! Adoro le alcapurrias.",
        "en": "Awesome! I love alcapurrias."
      },
      {
        "quien": "berto",
        "es": "Y por la noche, si quieres, janguiamos un rato en el Viejo San Juan.",
        "it": "E la sera, se vuoi, usciamo un po' nella Vecchia San Juan.",
        "en": "And at night, if you like, we can hang out in Old San Juan for a bit."
      },
      {
        "quien": "vero",
        "es": "Bueno, pero no muy tarde, que el lunes trabajo.",
        "it": "Va bene, ma non troppo tardi, che lunedì lavoro.",
        "en": "OK, but not too late, I'm working on Monday."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Por qué salen a las ocho?",
        "ok": "porque después hay mucho tráfico",
        "opciones": [
          "porque después hay mucho tráfico",
          "porque hace calor",
          "porque Vero trabaja"
        ],
        "trad": {
          "it": "Perché partono alle otto?",
          "en": "Why are they leaving at eight?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué lleva Vero?",
        "ok": "la nevera con agua y frutas",
        "opciones": [
          "la nevera con agua y frutas",
          "el carro",
          "las alcapurrias"
        ],
        "trad": {
          "it": "Cosa porta Vero?",
          "en": "What is Vero bringing?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué significa «janguear»?",
        "ok": "salir a divertirse",
        "opciones": [
          "salir a divertirse",
          "trabajar",
          "dormir"
        ],
        "trad": {
          "it": "Cosa significa «janguear»?",
          "en": "What does “janguear” mean?"
        }
      }
    ]
  },
  {
    "id": "mercado-guatemala",
    "titulo": "Un regalo en Antigua",
    "nivel": "A2",
    "acento": "guatemala",
    "personas": {
      "celso": {
        "nombre": "Don Celso",
        "voz": "chapin",
        "acento": "guatemala"
      },
      "michelle": {
        "nombre": "Michelle",
        "voz": "chapina",
        "acento": "guatemala"
      }
    },
    "lineas": [
      {
        "quien": "celso",
        "es": "Buenas, seño. ¿Qué le puedo ofrecer?",
        "it": "Buongiorno, signora. Cosa posso offrirle?",
        "en": "Hello, ma'am. What can I offer you?"
      },
      {
        "quien": "michelle",
        "es": "Buenas. Ando buscando un regalo para mi mamá.",
        "it": "Buongiorno. Sto cercando un regalo per mia mamma.",
        "en": "Hello. I'm looking for a present for my mum."
      },
      {
        "quien": "celso",
        "es": "Mire estos tejidos. Están hechos a mano, aquí cerca.",
        "it": "Guardi questi tessuti. Sono fatti a mano, qui vicino.",
        "en": "Look at these textiles. They're handmade, near here."
      },
      {
        "quien": "michelle",
        "es": "¡Qué chileros! ¿A cuánto está este?",
        "it": "Che belli! Quanto costa questo?",
        "en": "How lovely! How much is this one?"
      },
      {
        "quien": "celso",
        "es": "Ese está a ciento cincuenta quetzales.",
        "it": "Questo costa centocinquanta quetzal.",
        "en": "That one is a hundred and fifty quetzales."
      },
      {
        "quien": "michelle",
        "es": "Ay, está un poco caro. ¿Me lo deja en ciento veinte?",
        "it": "Ah, è un po' caro. Me lo lascia a centoventi?",
        "en": "Oh, it's a bit expensive. Would you let me have it for a hundred and twenty?"
      },
      {
        "quien": "celso",
        "es": "Para usted, en ciento treinta. Es buen precio, se lo aseguro.",
        "it": "Per lei, centotrenta. È un buon prezzo, glielo assicuro.",
        "en": "For you, a hundred and thirty. It's a good price, I promise."
      },
      {
        "quien": "michelle",
        "es": "Va, me lo llevo. ¿Me lo envuelve, por favor?",
        "it": "Va bene, lo prendo. Me lo incarta, per favore?",
        "en": "OK, I'll take it. Could you wrap it, please?"
      },
      {
        "quien": "celso",
        "es": "Con mucho gusto.",
        "it": "Con piacere.",
        "en": "My pleasure."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Para quién es el regalo?",
        "ok": "para su mamá",
        "opciones": [
          "para su mamá",
          "para su hermana",
          "para ella"
        ],
        "trad": {
          "it": "Per chi è il regalo?",
          "en": "Who is the present for?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Cuánto paga al final?",
        "ok": "130 quetzales",
        "opciones": [
          "120 quetzales",
          "130 quetzales",
          "150 quetzales"
        ],
        "trad": {
          "it": "Quanto paga alla fine?",
          "en": "How much does she pay in the end?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué significa «chilero»?",
        "ok": "bonito",
        "opciones": [
          "bonito",
          "caro",
          "picante"
        ],
        "trad": {
          "it": "Cosa significa «chilero»?",
          "en": "What does “chilero” mean?"
        }
      }
    ]
  },
  {
    "id": "tinto-bogota",
    "titulo": "Un tinto para llevar",
    "nivel": "A2",
    "acento": "colombia",
    "personas": {
      "andres": {
        "nombre": "Andrés, el mesero",
        "voz": "colombiano",
        "acento": "colombia"
      },
      "valentina": {
        "nombre": "Valentina",
        "voz": "colombiana",
        "acento": "colombia"
      }
    },
    "lineas": [
      {
        "quien": "andres",
        "es": "Buenos días. ¿Qué le provoca?",
        "it": "Buongiorno. Cosa le va?",
        "en": "Good morning. What would you like?"
      },
      {
        "quien": "valentina",
        "es": "Buenos días. Regáleme un tinto y un pandebono, por favor.",
        "it": "Buongiorno. Mi dia un caffè nero e un pandebono, per favore.",
        "en": "Good morning. Could I have a black coffee and a pandebono, please?"
      },
      {
        "quien": "andres",
        "es": "Con mucho gusto. ¿Algo más, sumercé?",
        "it": "Con piacere. Altro?",
        "en": "With pleasure. Anything else?"
      },
      {
        "quien": "valentina",
        "es": "Sí, un jugo de mora, pero sin azúcar.",
        "it": "Sì, un succo di mora, ma senza zucchero.",
        "en": "Yes, a blackberry juice, but without sugar."
      },
      {
        "quien": "andres",
        "es": "Listo. ¿Es para tomar aquí o para llevar?",
        "it": "Perfetto. È da consumare qui o da asporto?",
        "en": "Fine. Is it to have here or to take away?"
      },
      {
        "quien": "valentina",
        "es": "Para llevar, que voy tarde a una reunión.",
        "it": "Da asporto, che sono in ritardo per una riunione.",
        "en": "To take away, I'm late for a meeting."
      },
      {
        "quien": "andres",
        "es": "Bueno, ya se lo traigo. Son doce mil pesos.",
        "it": "Bene, glielo porto subito. Sono dodicimila pesos.",
        "en": "OK, I'll bring it right away. That's twelve thousand pesos."
      },
      {
        "quien": "valentina",
        "es": "Aquí tiene. ¡Muchas gracias!",
        "it": "Ecco a lei. Grazie mille!",
        "en": "Here you are. Thanks a lot!"
      },
      {
        "quien": "andres",
        "es": "A la orden. ¡Que le vaya bien!",
        "it": "A disposizione. Buona giornata!",
        "en": "You're welcome. Have a good day!"
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Qué es un «tinto» en Colombia?",
        "ok": "un café solo",
        "opciones": [
          "un café solo",
          "un vino tinto",
          "un zumo"
        ],
        "trad": {
          "it": "Cos'è un «tinto» in Colombia?",
          "en": "What is a “tinto” in Colombia?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Cómo pide el jugo?",
        "ok": "sin azúcar",
        "opciones": [
          "sin azúcar",
          "con hielo",
          "con leche"
        ],
        "trad": {
          "it": "Come chiede il succo?",
          "en": "How does she order the juice?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Por qué lo pide para llevar?",
        "ok": "va tarde a una reunión",
        "opciones": [
          "va tarde a una reunión",
          "no le gusta el sitio",
          "está cerrado"
        ],
        "trad": {
          "it": "Perché lo chiede da asporto?",
          "en": "Why does she order it to take away?"
        }
      }
    ]
  }
];

// De dónde es cada acento y en qué se nota (la ventanita de la etiqueta).
window.JN_ACENTOS = {
  "madrid": {
    "bandera": "es",
    "nombre": {
      "es": "Madrid (España)",
      "it": "Madrid (Spagna)",
      "en": "Madrid (Spain)"
    },
    "notas": {
      "es": [
        "La «z» y la «c» (ce, ci) suenan como la «th» inglesa: «gracias» = «grathias».",
        "La «s» se pronuncia siempre entera.",
        "«Vosotros» para hablar a varias personas de confianza."
      ],
      "it": [
        "La «z» e la «c» (ce, ci) suonano come la «th» inglese: «gracias» = «grathias».",
        "La «s» si pronuncia sempre per intero.",
        "«Vosotros» per parlare a più persone in confidenza."
      ],
      "en": [
        "“Z” and “c” (ce, ci) sound like English “th”: “gracias” = “grathias”.",
        "The “s” is always fully pronounced.",
        "“Vosotros” for talking to several people informally."
      ]
    }
  },
  "andalucia": {
    "bandera": "es",
    "nombre": {
      "es": "Sevilla (Andalucía, España)",
      "it": "Siviglia (Andalusia, Spagna)",
      "en": "Seville (Andalusia, Spain)"
    },
    "notas": {
      "es": [
        "La «s» al final de sílaba se suaviza o casi desaparece: «loh tomateh».",
        "Muchos no distinguen «s» y «z»: dicen «grasias» (seseo).",
        "Las palabras se acortan: «pa’» (para), «niña» como saludo cariñoso."
      ],
      "it": [
        "La «s» a fine sillaba si aspira o quasi sparisce: «loh tomateh».",
        "Molti non distinguono «s» e «z»: dicono «grasias» (seseo).",
        "Le parole si accorciano: «pa’» (para); «niña» come saluto affettuoso."
      ],
      "en": [
        "An “s” at the end of a syllable is softened or almost dropped: “loh tomateh”.",
        "Many people don't distinguish “s” and “z”: they say “grasias” (seseo).",
        "Words get shortened: “pa’” (para); “niña” as a friendly greeting."
      ]
    }
  },
  "mexico": {
    "bandera": "mx",
    "nombre": {
      "es": "Ciudad de México",
      "it": "Città del Messico",
      "en": "Mexico City"
    },
    "notas": {
      "es": [
        "«Z» y «c» suenan como «s» (seseo), como en toda América.",
        "No se usa «vosotros»: siempre «ustedes».",
        "Palabras propias: «departamento» (piso), «rentar» (alquilar), «recámara» (dormitorio), «ahorita» (ahora mismo), «¿bueno?» al teléfono."
      ],
      "it": [
        "«Z» e «c» suonano come «s» (seseo), come in tutta l'America.",
        "Non si usa «vosotros»: sempre «ustedes».",
        "Parole proprie: «departamento» (piso), «rentar» (alquilar), «recámara» (dormitorio), «ahorita» (adesso), «¿bueno?» al telefono."
      ],
      "en": [
        "“Z” and “c” sound like “s” (seseo), as all over Latin America.",
        "No “vosotros”: always “ustedes”.",
        "Local words: “departamento” (flat), “rentar” (to rent), “recámara” (bedroom), “ahorita” (right now), “¿bueno?” on the phone."
      ]
    }
  },
  "argentina": {
    "bandera": "ar",
    "nombre": {
      "es": "Buenos Aires (Argentina)",
      "it": "Buenos Aires (Argentina)",
      "en": "Buenos Aires (Argentina)"
    },
    "notas": {
      "es": [
        "«Vos» en lugar de «tú», con su verbo: «vos querés», «vos tenés».",
        "La «ll» y la «y» suenan como «sh»: «yo» = «sho», «calle» = «cashe».",
        "Palabras propias: «che» (oye), «dale» (vale), «medialunas» (cruasanes), «a la tarde» (por la tarde)."
      ],
      "it": [
        "«Vos» al posto di «tú», con il suo verbo: «vos querés», «vos tenés».",
        "La «ll» e la «y» suonano come «sc» di «scena»: «yo» = «sho», «calle» = «cashe».",
        "Parole proprie: «che» (ehi), «dale» (va bene), «medialunas» (cornetti), «a la tarde» (nel pomeriggio)."
      ],
      "en": [
        "“Vos” instead of “tú”, with its own verb forms: “vos querés”, “vos tenés”.",
        "“Ll” and “y” sound like “sh”: “yo” = “sho”, “calle” = “cashe”.",
        "Local words: “che” (hey), “dale” (OK), “medialunas” (croissants), “a la tarde” (in the afternoon)."
      ]
    }
  },
  "uruguay": {
    "bandera": "uy",
    "nombre": {
      "es": "Montevideo (Uruguay)",
      "it": "Montevideo (Uruguay)",
      "en": "Montevideo (Uruguay)"
    },
    "notas": {
      "es": [
        "«Vos» como en Argentina: «vos querés», «tomá».",
        "La «ll» y la «y» suenan como «sh» en Montevideo: «calle» = «cashe».",
        "Palabras propias: «ta» (vale), «bo» (oye), el mate a todas horas, el «chivito» (un bocadillo de carne)."
      ],
      "it": [
        "«Vos» come in Argentina: «vos querés», «tomá».",
        "La «ll» e la «y» suonano come «sc» di «scena» a Montevideo: «calle» = «cashe».",
        "Parole proprie: «ta» (va bene), «bo» (ehi), il mate a tutte le ore, il «chivito» (un panino con carne)."
      ],
      "en": [
        "“Vos” as in Argentina: “vos querés”, “tomá”.",
        "In Montevideo “ll” and “y” sound like “sh”: “calle” = “cashe”.",
        "Local words: “ta” (OK), “bo” (hey), mate all day long, the “chivito” (a steak sandwich)."
      ]
    }
  },
  "cuba": {
    "bandera": "cu",
    "nombre": {
      "es": "La Habana (Cuba)",
      "it": "L'Avana (Cuba)",
      "en": "Havana (Cuba)"
    },
    "notas": {
      "es": [
        "La «s» al final de sílaba casi desaparece: «ehtá», «lah guaguah».",
        "Se habla rápido y las palabras se juntan: «pa’ dónde», «na’».",
        "Palabras propias: «guagua» (autobús), «almendrón» (taxi compartido en un coche antiguo), «chico» al hablar con alguien."
      ],
      "it": [
        "La «s» a fine sillaba quasi sparisce: «ehtá», «lah guaguah».",
        "Si parla veloce e le parole si uniscono: «pa’ dónde», «na’».",
        "Parole proprie: «guagua» (autobus), «almendrón» (taxi condiviso in un'auto d'epoca), «chico» quando si parla con qualcuno."
      ],
      "en": [
        "The “s” at the end of a syllable almost disappears: “ehtá”, “lah guaguah”.",
        "People speak fast and run words together: “pa’ dónde”, “na’”.",
        "Local words: “guagua” (bus), “almendrón” (shared taxi in a vintage car), “chico” when talking to someone."
      ]
    }
  },
  "puertorico": {
    "bandera": "pr",
    "nombre": {
      "es": "San Juan (Puerto Rico)",
      "it": "San Juan (Porto Rico)",
      "en": "San Juan (Puerto Rico)"
    },
    "notas": {
      "es": [
        "La «r» al final de sílaba puede sonar como «l»: «Puelto Rico», «comel».",
        "La «s» final se suaviza, como en Cuba.",
        "Muchas palabras del inglés: «janguear» (salir, de «hang out»), «tapón» (atasco), «carro» (coche), y «nene/nena» entre amigos."
      ],
      "it": [
        "La «r» a fine sillaba può suonare come «l»: «Puelto Rico», «comel».",
        "La «s» finale si attenua, come a Cuba.",
        "Molte parole dall'inglese: «janguear» (uscire, da «hang out»), «tapón» (ingorgo), «carro» (auto), e «nene/nena» tra amici."
      ],
      "en": [
        "An “r” at the end of a syllable can sound like “l”: “Puelto Rico”, “comel”.",
        "The final “s” is softened, as in Cuba.",
        "Lots of English: “janguear” (from “hang out”), “tapón” (traffic jam), “carro” (car), and “nene/nena” between friends."
      ]
    }
  },
  "guatemala": {
    "bandera": "gt",
    "nombre": {
      "es": "Antigua (Guatemala)",
      "it": "Antigua (Guatemala)",
      "en": "Antigua (Guatemala)"
    },
    "notas": {
      "es": [
        "Se usa mucho «usted», también con amigos y familia; entre jóvenes, también «vos».",
        "La «s» se pronuncia clara y el ritmo es tranquilo: fácil de entender.",
        "Palabras propias: «chilero» (bonito, genial), «va» (vale), «seño» (señora), «ando buscando» (estoy buscando)."
      ],
      "it": [
        "Si usa molto «usted», anche con amici e famiglia; tra giovani anche «vos».",
        "La «s» si pronuncia chiara e il ritmo è tranquillo: facile da capire.",
        "Parole proprie: «chilero» (bello, fantastico), «va» (va bene), «seño» (signora), «ando buscando» (sto cercando)."
      ],
      "en": [
        "“Usted” is used a lot, even with friends and family; young people also use “vos”.",
        "The “s” is clear and the pace is calm: easy to follow.",
        "Local words: “chilero” (lovely, great), “va” (OK), “seño” (ma'am), “ando buscando” (I'm looking for)."
      ]
    }
  },
  "colombia": {
    "bandera": "co",
    "nombre": {
      "es": "Bogotá (Colombia)",
      "it": "Bogotá (Colombia)",
      "en": "Bogotá (Colombia)"
    },
    "notas": {
      "es": [
        "Pronunciación muy clara, todas las letras: de los acentos más fáciles para empezar.",
        "«Usted» y «sumercé» incluso con confianza.",
        "Palabras propias: «regáleme» (deme, ¡no es gratis!), «tinto» (café solo), «¿qué le provoca?» (¿qué quiere?), «listo» (vale), «a la orden»."
      ],
      "it": [
        "Pronuncia molto chiara, tutte le lettere: uno degli accenti più facili per iniziare.",
        "«Usted» e «sumercé» anche in confidenza.",
        "Parole proprie: «regáleme» (mi dia: non è gratis!), «tinto» (caffè nero), «¿qué le provoca?» (cosa desidera?), «listo» (va bene), «a la orden»."
      ],
      "en": [
        "Very clear pronunciation, every letter: one of the easiest accents to start with.",
        "“Usted” and “sumercé” even with people you know well.",
        "Local words: “regáleme” (give me: it's not free!), “tinto” (black coffee), “¿qué le provoca?” (what would you like?), “listo” (OK), “a la orden”."
      ]
    }
  }
};
