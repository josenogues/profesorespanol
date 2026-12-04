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
    "id": "panaderia-madrid",
    "titulo": "En la panadería",
    "nivel": "A1",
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
        "quien": "javi",
        "es": "Hola, buenos días.",
        "it": "Ciao, buongiorno.",
        "en": "Hello, good morning."
      },
      {
        "quien": "lucia",
        "es": "Buenos días. ¿Qué quieres?",
        "it": "Buongiorno. Cosa desideri?",
        "en": "Good morning. What would you like?"
      },
      {
        "quien": "javi",
        "es": "Una barra de pan, por favor.",
        "it": "Una baguette, per favore.",
        "en": "A baguette, please."
      },
      {
        "quien": "lucia",
        "es": "Aquí tienes. ¿Algo más?",
        "it": "Ecco a te. Altro?",
        "en": "Here you are. Anything else?"
      },
      {
        "quien": "javi",
        "es": "Sí, dos cruasanes. ¿Cuánto es?",
        "it": "Sì, due cornetti. Quant'è?",
        "en": "Yes, two croissants. How much is it?"
      },
      {
        "quien": "lucia",
        "es": "Son tres euros con veinte.",
        "it": "Sono tre euro e venti.",
        "en": "That's three euros twenty."
      },
      {
        "quien": "javi",
        "es": "Tome. Gracias.",
        "it": "Tenga. Grazie.",
        "en": "Here you go. Thanks."
      },
      {
        "quien": "lucia",
        "es": "A ti. ¡Hasta mañana!",
        "it": "Grazie a te. A domani!",
        "en": "Thank you. See you tomorrow!"
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Qué compra Javi?",
        "ok": "pan y dos cruasanes",
        "opciones": [
          "pan y dos cruasanes",
          "solo pan",
          "dos cafés"
        ],
        "trad": {
          "it": "Cosa compra Javi?",
          "en": "What does Javi buy?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Cuánto paga?",
        "ok": "3,20 €",
        "opciones": [
          "3",
          "20 €",
          "2",
          "30 €",
          "3 €"
        ],
        "trad": {
          "it": "Quanto paga?",
          "en": "How much does he pay?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Cuándo vuelve Javi, seguramente?",
        "ok": "mañana",
        "opciones": [
          "mañana",
          "el lunes",
          "nunca"
        ],
        "trad": {
          "it": "Quando torna Javi, probabilmente?",
          "en": "When will Javi probably come back?"
        }
      }
    ]
  },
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
  },
  {
    "id": "medico-madrid",
    "titulo": "En el médico",
    "nivel": "A2",
    "acento": "madrid",
    "personas": {
      "lucia": {
        "nombre": "La doctora",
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
        "es": "Buenas tardes. Siéntese. ¿Qué le pasa?",
        "it": "Buonasera. Si sieda. Cosa le succede?",
        "en": "Good afternoon. Have a seat. What's the matter?"
      },
      {
        "quien": "javi",
        "es": "Me duele mucho la garganta y tengo fiebre desde ayer.",
        "it": "Ho molto mal di gola e ho la febbre da ieri.",
        "en": "I have a very sore throat and I've had a fever since yesterday."
      },
      {
        "quien": "lucia",
        "es": "¿Cuánta fiebre tiene?",
        "it": "Quanta febbre ha?",
        "en": "How high is your fever?"
      },
      {
        "quien": "javi",
        "es": "Esta mañana tenía treinta y ocho y medio.",
        "it": "Stamattina avevo trentotto e mezzo.",
        "en": "This morning it was thirty-eight and a half."
      },
      {
        "quien": "lucia",
        "es": "A ver, abra la boca… Sí, tiene la garganta muy roja. Es una infección.",
        "it": "Vediamo, apra la bocca… Sì, ha la gola molto arrossata. È un'infezione.",
        "en": "Let's see, open your mouth… Yes, your throat is very red. It's an infection."
      },
      {
        "quien": "javi",
        "es": "¿Es grave?",
        "it": "È grave?",
        "en": "Is it serious?"
      },
      {
        "quien": "lucia",
        "es": "No, tranquilo. Tómese este antibiótico cada ocho horas, durante una semana.",
        "it": "No, stia tranquillo. Prenda questo antibiotico ogni otto ore, per una settimana.",
        "en": "No, don't worry. Take this antibiotic every eight hours, for a week."
      },
      {
        "quien": "javi",
        "es": "¿Puedo ir a trabajar mañana?",
        "it": "Posso andare a lavorare domani?",
        "en": "Can I go to work tomorrow?"
      },
      {
        "quien": "lucia",
        "es": "Mejor quédese en casa dos días y beba mucha agua.",
        "it": "Meglio che resti a casa due giorni e beva molta acqua.",
        "en": "Better stay at home for two days and drink plenty of water."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Qué le duele a Javi?",
        "ok": "la garganta",
        "opciones": [
          "la garganta",
          "la cabeza",
          "el estómago"
        ],
        "trad": {
          "it": "Cosa fa male a Javi?",
          "en": "What hurts?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Cada cuánto tiene que tomar el antibiótico?",
        "ok": "cada ocho horas",
        "opciones": [
          "cada ocho horas",
          "una vez al día",
          "cada dos días"
        ],
        "trad": {
          "it": "Ogni quanto deve prendere l'antibiotico?",
          "en": "How often does he have to take the antibiotic?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué le dice la doctora sobre el trabajo?",
        "ok": "que se quede en casa dos días",
        "opciones": [
          "que se quede en casa dos días",
          "que vaya mañana",
          "que trabaje desde casa"
        ],
        "trad": {
          "it": "Cosa dice la dottoressa sul lavoro?",
          "en": "What does the doctor say about work?"
        }
      }
    ]
  },
  {
    "id": "ceviche-lima",
    "titulo": "Un ceviche en Lima",
    "nivel": "A2",
    "acento": "peru",
    "personas": {
      "lucho": {
        "nombre": "Lucho",
        "voz": "peruano",
        "acento": "peru"
      },
      "nelly": {
        "nombre": "Nelly",
        "voz": "peruana",
        "acento": "peru"
      }
    },
    "lineas": [
      {
        "quien": "lucho",
        "es": "Nelly, ¿almorzamos juntos? Conozco una cevichería buenaza en Miraflores.",
        "it": "Nelly, pranziamo insieme? Conosco una cevicheria buonissima a Miraflores.",
        "en": "Nelly, shall we have lunch together? I know a great ceviche place in Miraflores."
      },
      {
        "quien": "nelly",
        "es": "¡Ya, vamos! Pero temprano, porque a la una se llena.",
        "it": "Sì, andiamo! Ma presto, perché all'una si riempie.",
        "en": "Yes, let's go! But early, it fills up at one."
      },
      {
        "quien": "lucho",
        "es": "Entonces a las doce. ¿Tomamos un taxi?",
        "it": "Allora a mezzogiorno. Prendiamo un taxi?",
        "en": "Then at twelve. Shall we take a taxi?"
      },
      {
        "quien": "nelly",
        "es": "Mejor caminamos, está cerquita. Son diez minutos.",
        "it": "Meglio camminare, è vicinissimo. Sono dieci minuti.",
        "en": "Let's walk, it's very close. It's ten minutes."
      },
      {
        "quien": "lucho",
        "es": "Perfecto. Yo voy a pedir un ceviche clásico y una chicha morada.",
        "it": "Perfetto. Io ordino un ceviche classico e una chicha morada.",
        "en": "Perfect. I'll have a classic ceviche and a chicha morada."
      },
      {
        "quien": "nelly",
        "es": "Yo, un arroz con mariscos. Y de postre, picarones.",
        "it": "Io un riso ai frutti di mare. E come dolce, picarones.",
        "en": "I'll have seafood rice. And picarones for dessert."
      },
      {
        "quien": "lucho",
        "es": "¡Qué rico! Pero hoy invito yo, ¿ya?",
        "it": "Che buono! Ma oggi offro io, va bene?",
        "en": "Yum! But today it's on me, OK?"
      },
      {
        "quien": "nelly",
        "es": "Bueno, pero la próxima vez pago yo.",
        "it": "Va bene, ma la prossima volta pago io.",
        "en": "OK, but next time I'm paying."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Por qué quieren ir temprano?",
        "ok": "porque a la una se llena",
        "opciones": [
          "porque a la una se llena",
          "porque cierra pronto",
          "porque tienen prisa"
        ],
        "trad": {
          "it": "Perché vogliono andare presto?",
          "en": "Why do they want to go early?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Cómo van al restaurante?",
        "ok": "caminando",
        "opciones": [
          "caminando",
          "en taxi",
          "en autobús"
        ],
        "trad": {
          "it": "Come vanno al ristorante?",
          "en": "How do they get to the restaurant?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Quién paga hoy?",
        "ok": "Lucho",
        "opciones": [
          "Lucho",
          "Nelly",
          "los dos"
        ],
        "trad": {
          "it": "Chi paga oggi?",
          "en": "Who's paying today?"
        }
      }
    ]
  },
  {
    "id": "arepas-caracas",
    "titulo": "Arepas para desayunar",
    "nivel": "A2",
    "acento": "venezuela",
    "personas": {
      "maggie": {
        "nombre": "Maggie",
        "voz": "venezolana",
        "acento": "venezuela"
      },
      "jose": {
        "nombre": "José Manuel",
        "voz": "venezolano",
        "acento": "venezuela"
      }
    },
    "lineas": [
      {
        "quien": "maggie",
        "es": "¡Buenos días, chamo! ¿Ya desayunaste?",
        "it": "Buongiorno, ragazzo! Hai già fatto colazione?",
        "en": "Morning, mate! Have you had breakfast yet?"
      },
      {
        "quien": "jose",
        "es": "No, todavía no. Tengo un hambre…",
        "it": "No, non ancora. Ho una fame…",
        "en": "No, not yet. I'm starving…"
      },
      {
        "quien": "maggie",
        "es": "Estoy haciendo arepas. ¿Cómo las quieres?",
        "it": "Sto facendo le arepas. Come le vuoi?",
        "en": "I'm making arepas. How do you want them?"
      },
      {
        "quien": "jose",
        "es": "Con queso blanco y aguacate, por favor.",
        "it": "Con formaggio bianco e avocado, per favore.",
        "en": "With white cheese and avocado, please."
      },
      {
        "quien": "maggie",
        "es": "¡Chévere! ¿Y quieres un cafecito?",
        "it": "Perfetto! E vuoi un caffè?",
        "en": "Great! And would you like a little coffee?"
      },
      {
        "quien": "jose",
        "es": "Sí, un marrón, con poquita leche.",
        "it": "Sì, un caffè macchiato, con un po' di latte.",
        "en": "Yes, a coffee with a little milk."
      },
      {
        "quien": "maggie",
        "es": "Aquí tienes. Cuidado, que está caliente.",
        "it": "Ecco a te. Attento, che è caldo.",
        "en": "Here you are. Careful, it's hot."
      },
      {
        "quien": "jose",
        "es": "¡Qué arepas tan buenas! Eres la mejor, de verdad.",
        "it": "Che arepas buonissime! Sei la migliore, davvero.",
        "en": "These arepas are so good! You're the best, really."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Con qué quiere las arepas José Manuel?",
        "ok": "con queso blanco y aguacate",
        "opciones": [
          "con queso blanco y aguacate",
          "con jamón",
          "con huevo"
        ],
        "trad": {
          "it": "Con cosa vuole le arepas?",
          "en": "What does he want in his arepas?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué es un «marrón» en Venezuela?",
        "ok": "un café con un poco de leche",
        "opciones": [
          "un café con un poco de leche",
          "un zumo",
          "un pastel"
        ],
        "trad": {
          "it": "Cos'è un «marrón» in Venezuela?",
          "en": "What is a “marrón” in Venezuela?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué significa «chamo»?",
        "ok": "chico, amigo",
        "opciones": [
          "chico",
          " amigo",
          "jefe",
          "hermano mayor"
        ],
        "trad": {
          "it": "Cosa significa «chamo»?",
          "en": "What does “chamo” mean?"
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
    "id": "once-santiago",
    "titulo": "La once en Santiago",
    "nivel": "B1",
    "acento": "chile",
    "personas": {
      "cata": {
        "nombre": "Cata",
        "voz": "chilena",
        "acento": "chile"
      },
      "fer": {
        "nombre": "Fer",
        "voz": "chileno",
        "acento": "chile"
      }
    },
    "lineas": [
      {
        "quien": "cata",
        "es": "¡Hola, Fer! ¿Cachai que mi mamá nos invitó a tomar once?",
        "it": "Ciao, Fer! Sai che mia mamma ci ha invitati per la merenda?",
        "en": "Hi, Fer! Did you know my mum invited us for “once”?"
      },
      {
        "quien": "fer",
        "es": "¡Bacán! ¿A qué hora?",
        "it": "Fantastico! A che ora?",
        "en": "Cool! What time?"
      },
      {
        "quien": "cata",
        "es": "A las siete. Va a hacer marraquetas con palta y queso.",
        "it": "Alle sette. Farà le marraquetas con avocado e formaggio.",
        "en": "At seven. She's making marraquetas with avocado and cheese."
      },
      {
        "quien": "fer",
        "es": "¡Qué rico! ¿Llevo algo?",
        "it": "Che buono! Porto qualcosa?",
        "en": "Yum! Shall I bring something?"
      },
      {
        "quien": "cata",
        "es": "Si quieres, compra un queque en la panadería de la esquina.",
        "it": "Se vuoi, compra un plumcake nella panetteria all'angolo.",
        "en": "If you like, buy a cake at the bakery on the corner."
      },
      {
        "quien": "fer",
        "es": "Ya, al tiro. Oye, ¿y tu hermano viene?",
        "it": "Va bene, subito. Senti, e tuo fratello viene?",
        "en": "OK, right away. Hey, is your brother coming?"
      },
      {
        "quien": "cata",
        "es": "No, está en la pega hasta tarde.",
        "it": "No, è al lavoro fino a tardi.",
        "en": "No, he's at work until late."
      },
      {
        "quien": "fer",
        "es": "Pucha, qué lata. Bueno, nos vemos a las siete.",
        "it": "Accidenti, che peccato. Va bene, ci vediamo alle sette.",
        "en": "Oh, what a pain. OK, see you at seven."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Qué es la «once» en Chile?",
        "ok": "una merienda-cena por la tarde",
        "opciones": [
          "una merienda-cena por la tarde",
          "un número de teléfono",
          "un autobús"
        ],
        "trad": {
          "it": "Cos'è la «once» in Cile?",
          "en": "What is “once” in Chile?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué va a comprar Fer?",
        "ok": "un queque",
        "opciones": [
          "un queque",
          "palta",
          "marraquetas"
        ],
        "trad": {
          "it": "Cosa compra Fer?",
          "en": "What is Fer going to buy?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Por qué no viene el hermano?",
        "ok": "está trabajando",
        "opciones": [
          "está trabajando",
          "está enfermo",
          "está de viaje"
        ],
        "trad": {
          "it": "Perché il fratello non viene?",
          "en": "Why isn't the brother coming?"
        }
      }
    ]
  },
  {
    "id": "colmado-santo-domingo",
    "titulo": "En el colmado",
    "nivel": "B1",
    "acento": "dominicana",
    "personas": {
      "ramses": {
        "nombre": "Ramsés",
        "voz": "dominicano",
        "acento": "dominicana"
      },
      "angelina": {
        "nombre": "Angelina",
        "voz": "dominicana",
        "acento": "dominicana"
      }
    },
    "lineas": [
      {
        "quien": "angelina",
        "es": "¡Buenas, Ramsés! ¿Qué lo que?",
        "it": "Ciao, Ramsés! Come va?",
        "en": "Hi, Ramsés! What's up?"
      },
      {
        "quien": "ramses",
        "es": "¡Todo bien, mi amor! ¿Qué te doy hoy?",
        "it": "Tutto bene, cara! Cosa ti do oggi?",
        "en": "All good, love! What can I get you today?"
      },
      {
        "quien": "angelina",
        "es": "Dame un pan, una libra de arroz y dos plátanos.",
        "it": "Dammi un pane, una libbra di riso e due platani.",
        "en": "Give me a loaf of bread, a pound of rice and two plantains."
      },
      {
        "quien": "ramses",
        "es": "Los plátanos están verdecitos, perfectos para hacer mangú.",
        "it": "I platani sono verdi, perfetti per fare il mangú.",
        "en": "The plantains are nice and green, perfect for making mangú."
      },
      {
        "quien": "angelina",
        "es": "Eso mismo voy a hacer mañana para el desayuno.",
        "it": "È proprio quello che farò domani a colazione.",
        "en": "That's exactly what I'm making for breakfast tomorrow."
      },
      {
        "quien": "ramses",
        "es": "¿Algo más? Llegaron unos aguacates bien buenos.",
        "it": "Altro? Sono arrivati degli avocado buonissimi.",
        "en": "Anything else? Some really good avocados came in."
      },
      {
        "quien": "angelina",
        "es": "No, gracias. Apúntamelo, que el viernes te pago.",
        "it": "No, grazie. Segnamelo, che venerdì ti pago.",
        "en": "No, thanks. Put it on my account, I'll pay you on Friday."
      },
      {
        "quien": "ramses",
        "es": "Tranquila, no hay problema. ¡Saludos a tu mamá!",
        "it": "Tranquilla, nessun problema. Saluti a tua mamma!",
        "en": "Don't worry, no problem. Say hi to your mum!"
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Qué va a hacer Angelina con los plátanos?",
        "ok": "mangú para el desayuno",
        "opciones": [
          "mangú para el desayuno",
          "un postre",
          "nada"
        ],
        "trad": {
          "it": "Cosa farà Angelina con i platani?",
          "en": "What will Angelina make with the plantains?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Cuándo va a pagar?",
        "ok": "el viernes",
        "opciones": [
          "hoy",
          "el viernes",
          "mañana"
        ],
        "trad": {
          "it": "Quando pagherà?",
          "en": "When will she pay?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué es un «colmado»?",
        "ok": "una tienda pequeña del barrio",
        "opciones": [
          "una tienda pequeña del barrio",
          "un restaurante",
          "un mercado grande"
        ],
        "trad": {
          "it": "Cos'è un «colmado»?",
          "en": "What is a “colmado”?"
        }
      }
    ]
  },
  {
    "id": "vecinos-madrid",
    "titulo": "Un problema con el vecino",
    "nivel": "B2",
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
        "es": "¿Has dormido bien? Tienes una cara…",
        "it": "Hai dormito bene? Hai una faccia…",
        "en": "Did you sleep well? You look awful…"
      },
      {
        "quien": "javi",
        "es": "¡Qué va! El vecino de arriba volvió a poner la música a todo volumen hasta las tres.",
        "it": "Macché! Il vicino di sopra ha rimesso la musica a tutto volume fino alle tre.",
        "en": "Not at all! The upstairs neighbour played music full blast until three again."
      },
      {
        "quien": "lucia",
        "es": "¿Otra vez? Si yo fuera tú, hablaría con él directamente.",
        "it": "Di nuovo? Se fossi in te, gli parlerei direttamente.",
        "en": "Again? If I were you, I'd talk to him directly."
      },
      {
        "quien": "javi",
        "es": "Ya lo hice el mes pasado y me prometió que no volvería a pasar.",
        "it": "L'ho già fatto il mese scorso e mi ha promesso che non sarebbe più successo.",
        "en": "I already did last month and he promised it wouldn't happen again."
      },
      {
        "quien": "lucia",
        "es": "Pues entonces díselo al presidente de la comunidad, que para eso está.",
        "it": "Allora dillo all'amministratore del condominio, che è lì apposta.",
        "en": "Then tell the residents' association president, that's what he's there for."
      },
      {
        "quien": "javi",
        "es": "Lo he pensado, pero no quiero que haya mal rollo en el edificio.",
        "it": "Ci ho pensato, ma non voglio che ci sia un brutto clima nel palazzo.",
        "en": "I've thought about it, but I don't want a bad atmosphere in the building."
      },
      {
        "quien": "lucia",
        "es": "Te entiendo, pero no puedes seguir sin dormir. Tu salud es lo primero.",
        "it": "Ti capisco, ma non puoi continuare a non dormire. La salute viene prima.",
        "en": "I understand, but you can't keep not sleeping. Your health comes first."
      },
      {
        "quien": "javi",
        "es": "Tienes razón. Esta tarde le dejo una nota amable y, si no cambia, hablo con el presidente.",
        "it": "Hai ragione. Stasera gli lascio un biglietto gentile e, se non cambia, parlo con l'amministratore.",
        "en": "You're right. This evening I'll leave him a polite note and, if nothing changes, I'll talk to the president."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Por qué no ha dormido Javi?",
        "ok": "por la música del vecino",
        "opciones": [
          "por la música del vecino",
          "por el trabajo",
          "por la fiesta de Lucía"
        ],
        "trad": {
          "it": "Perché Javi non ha dormito?",
          "en": "Why didn't Javi sleep?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Por qué Javi no quiere hablar con el presidente?",
        "ok": "no quiere problemas con los vecinos",
        "opciones": [
          "no quiere problemas con los vecinos",
          "no lo conoce",
          "está de viaje"
        ],
        "trad": {
          "it": "Perché Javi non vuole parlare con l'amministratore?",
          "en": "Why doesn't Javi want to talk to the president?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué va a hacer primero?",
        "ok": "dejarle una nota",
        "opciones": [
          "dejarle una nota",
          "llamar a la policía",
          "mudarse"
        ],
        "trad": {
          "it": "Cosa farà per prima cosa?",
          "en": "What is he going to do first?"
        }
      }
    ]
  },
  {
    "id": "entrevista-madrid",
    "titulo": "La entrevista de trabajo",
    "nivel": "B2",
    "acento": "madrid",
    "personas": {
      "lucia": {
        "nombre": "Lucía, la entrevistadora",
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
        "es": "Gracias por venir. Para empezar, ¿por qué le interesa este puesto?",
        "it": "Grazie di essere venuto. Per cominciare, perché le interessa questo posto?",
        "en": "Thanks for coming. To start with, why are you interested in this position?"
      },
      {
        "quien": "javi",
        "es": "Llevo cinco años en atención al cliente y me gustaría dar un paso más y coordinar un equipo.",
        "it": "Lavoro da cinque anni nell'assistenza clienti e vorrei fare un passo avanti e coordinare un team.",
        "en": "I've worked in customer service for five years and I'd like to take the next step and lead a team."
      },
      {
        "quien": "lucia",
        "es": "¿Y ha tenido ya personas a su cargo?",
        "it": "E ha già avuto persone sotto la sua responsabilità?",
        "en": "And have you managed people before?"
      },
      {
        "quien": "javi",
        "es": "Formalmente no, pero el año pasado me encargué de formar a los compañeros nuevos.",
        "it": "Formalmente no, ma l'anno scorso mi sono occupato di formare i nuovi colleghi.",
        "en": "Not officially, but last year I was in charge of training new colleagues."
      },
      {
        "quien": "lucia",
        "es": "Muy bien. ¿Cuál diría que es su mayor defecto?",
        "it": "Molto bene. Quale direbbe che è il suo difetto più grande?",
        "en": "Very good. What would you say is your biggest weakness?"
      },
      {
        "quien": "javi",
        "es": "A veces me cuesta delegar: quiero que todo salga perfecto y acabo haciéndolo yo.",
        "it": "A volte faccio fatica a delegare: voglio che tutto venga perfetto e finisco per farlo io.",
        "en": "Sometimes I find it hard to delegate: I want everything to be perfect and I end up doing it myself."
      },
      {
        "quien": "lucia",
        "es": "Es sincero, se lo agradezco. ¿Tendría disponibilidad para viajar de vez en cuando?",
        "it": "È sincero, lo apprezzo. Avrebbe disponibilità a viaggiare ogni tanto?",
        "en": "That's honest, I appreciate it. Would you be available to travel now and then?"
      },
      {
        "quien": "javi",
        "es": "Sí, sin problema, siempre que me avisen con algo de antelación.",
        "it": "Sì, nessun problema, purché mi avvisino con un po' di anticipo.",
        "en": "Yes, no problem, as long as I'm told a bit in advance."
      },
      {
        "quien": "lucia",
        "es": "Perfecto. Le llamaremos antes del viernes para darle una respuesta.",
        "it": "Perfetto. La chiameremo entro venerdì per darle una risposta.",
        "en": "Perfect. We'll call you before Friday with an answer."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Qué experiencia tiene Javi con equipos?",
        "ok": "ha formado a compañeros nuevos",
        "opciones": [
          "ha formado a compañeros nuevos",
          "ha dirigido un equipo cinco años",
          "ninguna"
        ],
        "trad": {
          "it": "Che esperienza ha Javi con i team?",
          "en": "What experience does Javi have with teams?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Cuál es su mayor defecto, según él?",
        "ok": "le cuesta delegar",
        "opciones": [
          "le cuesta delegar",
          "llega tarde",
          "no le gusta viajar"
        ],
        "trad": {
          "it": "Qual è il suo difetto più grande, secondo lui?",
          "en": "What's his biggest weakness, according to him?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Con qué condición viajaría?",
        "ok": "que le avisen con antelación",
        "opciones": [
          "que le avisen con antelación",
          "que le paguen más",
          "que sea en verano"
        ],
        "trad": {
          "it": "A quale condizione viaggerebbe?",
          "en": "On what condition would he travel?"
        }
      }
    ]
  },
  {
    "id": "oficina-buenos-aires",
    "titulo": "¿Volver a la oficina?",
    "nivel": "B2",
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
        "quien": "nico",
        "es": "¿Te enteraste? Desde marzo nos quieren en la oficina cuatro días por semana.",
        "it": "Hai saputo? Da marzo ci vogliono in ufficio quattro giorni a settimana.",
        "en": "Did you hear? From March they want us in the office four days a week."
      },
      {
        "quien": "sofi",
        "es": "Sí, me lo contó mi jefa. La verdad, no me cae nada bien la idea.",
        "it": "Sì, me l'ha detto la mia capa. Sinceramente, l'idea non mi piace per niente.",
        "en": "Yes, my boss told me. Honestly, I don't like the idea at all."
      },
      {
        "quien": "nico",
        "es": "¿Por qué? Yo extraño un poco ver a la gente.",
        "it": "Perché? A me manca un po' vedere la gente.",
        "en": "Why? I kind of miss seeing people."
      },
      {
        "quien": "sofi",
        "es": "Porque tardo una hora y media en llegar. Son tres horas por día en el colectivo.",
        "it": "Perché ci metto un'ora e mezza ad arrivare. Sono tre ore al giorno in autobus.",
        "en": "Because it takes me an hour and a half to get there. That's three hours a day on the bus."
      },
      {
        "quien": "nico",
        "es": "Bueno, eso sí es un problema. ¿Y si pedís quedarte en casa los días que no hay reuniones?",
        "it": "Beh, questo sì che è un problema. E se chiedi di restare a casa i giorni senza riunioni?",
        "en": "Well, that is a problem. What if you ask to stay home on days with no meetings?"
      },
      {
        "quien": "sofi",
        "es": "Lo voy a intentar, aunque dudo que me digan que sí.",
        "it": "Ci proverò, anche se dubito che mi dicano di sì.",
        "en": "I'll try, although I doubt they'll say yes."
      },
      {
        "quien": "nico",
        "es": "Si vamos varios a pedirlo juntos, capaz que lo aceptan.",
        "it": "Se andiamo in tanti a chiederlo insieme, magari lo accettano.",
        "en": "If several of us ask together, maybe they'll accept."
      },
      {
        "quien": "sofi",
        "es": "Tenés razón. Hablemos con los demás antes de que lo decidan del todo.",
        "it": "Hai ragione. Parliamo con gli altri prima che lo decidano del tutto.",
        "en": "You're right. Let's talk to the others before they make it final."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Cuántos días quiere la empresa que vayan a la oficina?",
        "ok": "cuatro",
        "opciones": [
          "dos",
          "tres",
          "cuatro"
        ],
        "trad": {
          "it": "Quanti giorni vuole l'azienda che vadano in ufficio?",
          "en": "How many days does the company want them in the office?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Por qué no le gusta la idea a Sofi?",
        "ok": "tarda mucho en llegar",
        "opciones": [
          "tarda mucho en llegar",
          "no le cae bien su jefa",
          "prefiere trabajar de noche"
        ],
        "trad": {
          "it": "Perché a Sofi non piace l'idea?",
          "en": "Why doesn't Sofi like the idea?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué deciden hacer?",
        "ok": "hablar con los compañeros",
        "opciones": [
          "hablar con los compañeros",
          "cambiar de trabajo",
          "mudarse cerca"
        ],
        "trad": {
          "it": "Cosa decidono di fare?",
          "en": "What do they decide to do?"
        }
      }
    ]
  },
  {
    "id": "redes-mexico",
    "titulo": "Los chavos y las redes",
    "nivel": "B2",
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
        "es": "Oye, ¿viste que en la escuela de mi hijo van a prohibir los celulares?",
        "it": "Senti, hai visto che nella scuola di mio figlio vietano i cellulari?",
        "en": "Hey, did you see my son's school is going to ban mobile phones?"
      },
      {
        "quien": "diego",
        "es": "Sí, lo leí. A mí me parece bien; los chavos están todo el día pegados a la pantalla.",
        "it": "Sì, l'ho letto. A me sembra giusto; i ragazzi stanno tutto il giorno incollati allo schermo.",
        "en": "Yes, I read it. I think it's fine; kids are glued to the screen all day."
      },
      {
        "quien": "andrea",
        "es": "Puede ser, pero prohibirlo no les enseña a usarlo bien.",
        "it": "Può darsi, ma vietarlo non insegna loro a usarlo bene.",
        "en": "Maybe, but banning it doesn't teach them to use it well."
      },
      {
        "quien": "diego",
        "es": "¿Y qué propones, entonces?",
        "it": "E allora cosa proponi?",
        "en": "So what do you suggest?"
      },
      {
        "quien": "andrea",
        "es": "Que les den clases sobre cómo funcionan las redes y por qué enganchan tanto.",
        "it": "Che facciano lezioni su come funzionano i social e perché creano così tanta dipendenza.",
        "en": "That they teach them how social media works and why it's so addictive."
      },
      {
        "quien": "diego",
        "es": "No es mala idea, aunque dudo que sirva de mucho si en casa nadie pone límites.",
        "it": "Non è una cattiva idea, anche se dubito che serva a molto se a casa nessuno mette limiti.",
        "en": "Not a bad idea, though I doubt it'll help much if no one sets limits at home."
      },
      {
        "quien": "andrea",
        "es": "En eso tienes razón. Nosotros dejamos los celulares en la cocina a la hora de la cena.",
        "it": "Su questo hai ragione. Noi lasciamo i cellulari in cucina all'ora di cena.",
        "en": "You're right about that. We leave our phones in the kitchen at dinnertime."
      },
      {
        "quien": "diego",
        "es": "Pues me la voy a copiar. Ahorita mismo se lo digo a mi esposa.",
        "it": "Allora la copio. Adesso stesso lo dico a mia moglie.",
        "en": "I'm going to copy that. I'll tell my wife right now."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Qué opina Andrea de prohibir los celulares?",
        "ok": "que no enseña a usarlos bien",
        "opciones": [
          "que no enseña a usarlos bien",
          "que es perfecto",
          "que es ilegal"
        ],
        "trad": {
          "it": "Cosa pensa Andrea del divieto dei cellulari?",
          "en": "What does Andrea think about banning phones?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué propone Andrea?",
        "ok": "clases sobre cómo funcionan las redes",
        "opciones": [
          "clases sobre cómo funcionan las redes",
          "más deporte",
          "celulares más baratos"
        ],
        "trad": {
          "it": "Cosa propone Andrea?",
          "en": "What does Andrea suggest?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué hace la familia de Andrea en la cena?",
        "ok": "deja los celulares en la cocina",
        "opciones": [
          "deja los celulares en la cocina",
          "ve la tele",
          "cena sin hablar"
        ],
        "trad": {
          "it": "Cosa fa la famiglia di Andrea a cena?",
          "en": "What does Andrea's family do at dinner?"
        }
      }
    ]
  },
  {
    "id": "pisos-turisticos-madrid",
    "titulo": "El barrio ya no es lo que era",
    "nivel": "C1",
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
        "es": "¿Te has fijado en que en mi portal ya solo quedan dos vecinos de toda la vida?",
        "it": "Hai notato che nel mio palazzo sono rimasti solo due vicini di sempre?",
        "en": "Have you noticed there are only two long-time neighbours left in my building?"
      },
      {
        "quien": "javi",
        "es": "Ya, el resto son pisos turísticos, ¿no? En el centro está pasando en todas partes.",
        "it": "Già, il resto sono appartamenti turistici, no? In centro sta succedendo ovunque.",
        "en": "Yeah, the rest are tourist flats, right? It's happening all over the centre."
      },
      {
        "quien": "lucia",
        "es": "Lo que más me molesta no es el ruido de las maletas, sino que los alquileres se hayan disparado.",
        "it": "Quello che mi dà più fastidio non è il rumore delle valigie, ma che gli affitti siano schizzati alle stelle.",
        "en": "What bothers me most isn't the noise of suitcases, but that rents have gone through the roof."
      },
      {
        "quien": "javi",
        "es": "Hombre, también hay que entender a los propietarios: con el alquiler turístico ganan bastante más.",
        "it": "Beh, bisogna anche capire i proprietari: con l'affitto turistico guadagnano parecchio di più.",
        "en": "Well, you have to understand the owners too: they earn quite a lot more with tourist rentals."
      },
      {
        "quien": "lucia",
        "es": "No digo que no, pero si los jóvenes no pueden permitirse vivir en su propio barrio, algo falla.",
        "it": "Non dico di no, ma se i giovani non possono permettersi di vivere nel loro quartiere, qualcosa non va.",
        "en": "I'm not saying they don't, but if young people can't afford to live in their own neighbourhood, something's wrong."
      },
      {
        "quien": "javi",
        "es": "Estoy de acuerdo en el fondo. Habría que limitar cuántas licencias se conceden en cada zona.",
        "it": "In fondo sono d'accordo. Bisognerebbe limitare quante licenze si concedono in ogni zona.",
        "en": "Basically I agree. They should limit how many licences are granted in each area."
      },
      {
        "quien": "lucia",
        "es": "Eso es justo lo que ha empezado a hacer el ayuntamiento, aunque quizá un poco tarde.",
        "it": "È proprio quello che ha iniziato a fare il comune, anche se forse un po' tardi.",
        "en": "That's exactly what the city council has started doing, although maybe a bit late."
      },
      {
        "quien": "javi",
        "es": "Más vale tarde que nunca. Ojalá sirva para que el barrio recupere algo de vida.",
        "it": "Meglio tardi che mai. Speriamo che serva a far tornare un po' di vita al quartiere.",
        "en": "Better late than never. Hopefully it'll help the neighbourhood get some life back."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Qué es lo que más le molesta a Lucía?",
        "ok": "que los alquileres hayan subido tanto",
        "opciones": [
          "que los alquileres hayan subido tanto",
          "el ruido de las maletas",
          "los turistas en la calle"
        ],
        "trad": {
          "it": "Cosa dà più fastidio a Lucía?",
          "en": "What bothers Lucía the most?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué propone Javi?",
        "ok": "limitar las licencias por zona",
        "opciones": [
          "limitar las licencias por zona",
          "prohibir el turismo",
          "bajar los impuestos"
        ],
        "trad": {
          "it": "Cosa propone Javi?",
          "en": "What does Javi suggest?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué opina Lucía de lo que hace el ayuntamiento?",
        "ok": "que llega un poco tarde",
        "opciones": [
          "que llega un poco tarde",
          "que es exagerado",
          "que no sirve de nada"
        ],
        "trad": {
          "it": "Cosa pensa Lucía di quello che fa il comune?",
          "en": "What does Lucía think of what the council is doing?"
        }
      }
    ]
  },
  {
    "id": "radio-bogota",
    "titulo": "En la radio: dormir bien",
    "nivel": "C1",
    "acento": "colombia",
    "personas": {
      "valentina": {
        "nombre": "Valentina, la locutora",
        "voz": "colombiana",
        "acento": "colombia"
      },
      "andres": {
        "nombre": "Andrés, el médico",
        "voz": "colombiano",
        "acento": "colombia"
      }
    },
    "lineas": [
      {
        "quien": "valentina",
        "es": "Buenos días, Bogotá. Hoy nos acompaña el doctor Andrés Gómez para hablar del sueño. Doctor, ¿dormimos poco?",
        "it": "Buongiorno, Bogotá. Oggi è con noi il dottor Andrés Gómez per parlare del sonno. Dottore, dormiamo poco?",
        "en": "Good morning, Bogotá. Today Dr Andrés Gómez joins us to talk about sleep. Doctor, do we sleep too little?"
      },
      {
        "quien": "andres",
        "es": "Buenos días. Pues sí: la mayoría de los adultos duerme menos de las siete horas recomendadas.",
        "it": "Buongiorno. Ebbene sì: la maggior parte degli adulti dorme meno delle sette ore consigliate.",
        "en": "Good morning. Yes, indeed: most adults sleep less than the recommended seven hours."
      },
      {
        "quien": "valentina",
        "es": "¿Y cuál diría usted que es la causa principal?",
        "it": "E quale direbbe che è la causa principale?",
        "en": "And what would you say is the main cause?"
      },
      {
        "quien": "andres",
        "es": "Sin duda, las pantallas. La luz del celular le hace creer al cerebro que todavía es de día.",
        "it": "Senza dubbio, gli schermi. La luce del cellulare fa credere al cervello che sia ancora giorno.",
        "en": "Screens, without a doubt. Phone light makes the brain believe it's still daytime."
      },
      {
        "quien": "valentina",
        "es": "Entonces, ¿qué nos recomienda?",
        "it": "Allora, cosa ci consiglia?",
        "en": "So what do you recommend?"
      },
      {
        "quien": "andres",
        "es": "Dejar el celular una hora antes de acostarse, cenar ligero y mantener horarios regulares, incluso el fin de semana.",
        "it": "Lasciare il cellulare un'ora prima di andare a letto, cenare leggero e mantenere orari regolari, anche nel fine settimana.",
        "en": "Putting the phone away an hour before bed, eating a light dinner and keeping regular hours, even at weekends."
      },
      {
        "quien": "valentina",
        "es": "¿Incluso el fin de semana? Eso va a costar.",
        "it": "Anche nel fine settimana? Sarà dura.",
        "en": "Even at weekends? That'll be hard."
      },
      {
        "quien": "andres",
        "es": "Lo sé, pero el cuerpo agradece la rutina. Y una siesta corta, de veinte minutos, también ayuda.",
        "it": "Lo so, ma il corpo apprezza la routine. E un pisolino breve, di venti minuti, aiuta anche.",
        "en": "I know, but the body appreciates routine. And a short twenty-minute nap helps too."
      },
      {
        "quien": "valentina",
        "es": "Muchas gracias, doctor. Seguimos después de unas canciones.",
        "it": "Grazie mille, dottore. Continuiamo dopo qualche canzone.",
        "en": "Thank you very much, doctor. We'll be back after a few songs."
      }
    ],
    "preguntas": [
      {
        "tipo": "elige",
        "p": "¿Cuántas horas se recomienda dormir, según el médico?",
        "ok": "siete",
        "opciones": [
          "cinco",
          "siete",
          "nueve"
        ],
        "trad": {
          "it": "Quante ore si consiglia di dormire, secondo il medico?",
          "en": "How many hours of sleep are recommended, according to the doctor?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Cuál es la causa principal de dormir poco?",
        "ok": "las pantallas",
        "opciones": [
          "las pantallas",
          "el café",
          "el trabajo"
        ],
        "trad": {
          "it": "Qual è la causa principale del dormire poco?",
          "en": "What's the main cause of not sleeping enough?"
        }
      },
      {
        "tipo": "elige",
        "p": "¿Qué dice de la siesta?",
        "ok": "que una corta ayuda",
        "opciones": [
          "que una corta ayuda",
          "que es mala",
          "que debe durar una hora"
        ],
        "trad": {
          "it": "Cosa dice del pisolino?",
          "en": "What does he say about naps?"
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
  },
  "chile": {
    "bandera": "cl",
    "nombre": {
      "es": "Santiago (Chile)",
      "it": "Santiago (Cile)",
      "en": "Santiago (Chile)"
    },
    "notas": {
      "es": [
        "Se habla rápido y la «s» final casi no se oye: «lah once».",
        "La «ch» suena más suave, casi «sh»: «Chile» = «Shile».",
        "Palabras propias: «cachai» (¿entiendes?), «bacán» (genial), «al tiro» (ahora mismo), «la pega» (el trabajo), «palta» (aguacate), «la once» (merienda-cena)."
      ],
      "it": [
        "Si parla veloce e la «s» finale quasi non si sente: «lah once».",
        "La «ch» suona più dolce, quasi «sc»: «Chile» = «Shile».",
        "Parole proprie: «cachai» (capisci?), «bacán» (fantastico), «al tiro» (subito), «la pega» (il lavoro), «palta» (avocado), «la once» (merenda-cena)."
      ],
      "en": [
        "People speak fast and the final “s” is barely heard: “lah once”.",
        "“Ch” is softer, almost “sh”: “Chile” = “Shile”.",
        "Local words: “cachai” (you know?), “bacán” (cool), “al tiro” (right away), “la pega” (work), “palta” (avocado), “la once” (evening tea)."
      ]
    }
  },
  "peru": {
    "bandera": "pe",
    "nombre": {
      "es": "Lima (Perú)",
      "it": "Lima (Perù)",
      "en": "Lima (Peru)"
    },
    "notas": {
      "es": [
        "Pronunciación clara y ritmo tranquilo: de los acentos más fáciles de entender.",
        "La «s» se pronuncia entera, como en Colombia o México.",
        "Palabras propias: «¿ya?» (¿vale?), «buenazo» (muy bueno), «cerquita» (muy cerca: se usan mucho los diminutivos), la «chicha morada» (bebida de maíz morado)."
      ],
      "it": [
        "Pronuncia chiara e ritmo tranquillo: uno degli accenti più facili da capire.",
        "La «s» si pronuncia per intero, come in Colombia o Messico.",
        "Parole proprie: «¿ya?» (va bene?), «buenazo» (buonissimo), «cerquita» (vicinissimo: si usano molto i diminutivi), la «chicha morada» (bibita di mais viola)."
      ],
      "en": [
        "Clear pronunciation and a calm pace: one of the easiest accents to understand.",
        "The “s” is fully pronounced, as in Colombia or Mexico.",
        "Local words: “¿ya?” (OK?), “buenazo” (really good), “cerquita” (very close: diminutives are everywhere), “chicha morada” (purple corn drink)."
      ]
    }
  },
  "venezuela": {
    "bandera": "ve",
    "nombre": {
      "es": "Caracas (Venezuela)",
      "it": "Caracas (Venezuela)",
      "en": "Caracas (Venezuela)"
    },
    "notas": {
      "es": [
        "La «s» final se suaviza, como en el Caribe, y la «d» entre vocales a veces cae: «cansao».",
        "Entonación cantarina y alegre.",
        "Palabras propias: «chamo» (chico, amigo), «chévere» (genial), «marrón» (café con un poco de leche), y las arepas en el desayuno."
      ],
      "it": [
        "La «s» finale si attenua, come nei Caraibi, e la «d» tra vocali a volte cade: «cansao».",
        "Intonazione cantilenante e allegra.",
        "Parole proprie: «chamo» (ragazzo, amico), «chévere» (fantastico), «marrón» (caffè con un po' di latte), e le arepas a colazione."
      ],
      "en": [
        "The final “s” is softened, as in the Caribbean, and a “d” between vowels may drop: “cansao”.",
        "A sing-song, cheerful intonation.",
        "Local words: “chamo” (guy, mate), “chévere” (great), “marrón” (coffee with a little milk), and arepas for breakfast."
      ]
    }
  },
  "dominicana": {
    "bandera": "do",
    "nombre": {
      "es": "Santo Domingo (República Dominicana)",
      "it": "Santo Domingo (Repubblica Dominicana)",
      "en": "Santo Domingo (Dominican Republic)"
    },
    "notas": {
      "es": [
        "La «s» final casi desaparece y la «r» a veces suena «i» o «l»: «poique» (porque).",
        "Se habla muy rápido, con mucha energía.",
        "Palabras propias: «¿qué lo que?» (¿qué tal?), «colmado» (tienda de barrio), «mangú» (puré de plátano verde), «mi amor» como saludo cariñoso."
      ],
      "it": [
        "La «s» finale quasi sparisce e la «r» a volte suona «i» o «l»: «poique» (porque).",
        "Si parla molto veloce, con tanta energia.",
        "Parole proprie: «¿qué lo que?» (come va?), «colmado» (negozio di quartiere), «mangú» (purè di platano verde), «mi amor» come saluto affettuoso."
      ],
      "en": [
        "The final “s” almost disappears and “r” sometimes sounds like “i” or “l”: “poique” (porque).",
        "People speak very fast and energetically.",
        "Local words: “¿qué lo que?” (what's up?), “colmado” (corner shop), “mangú” (mashed green plantain), “mi amor” as a friendly greeting."
      ]
    }
  }
};

// Dictados: una frase, se oye (las veces que quieras) y se escribe. Se corrige
// sin mirar mayúsculas ni signos; si solo fallan las tildes, se avisa aparte.
window.JN_DICTADOS = {
  "A1": [
    {
      "es": "Me llamo Clara y vivo en Valencia.",
      "voz": "lucia"
    },
    {
      "es": "Tengo dos hermanos y un gato.",
      "voz": "javi"
    },
    {
      "es": "El supermercado abre a las nueve.",
      "voz": "lucia"
    },
    {
      "es": "¿Dónde está la estación de tren?",
      "voz": "javi"
    },
    {
      "es": "Hoy hace sol y mucho calor.",
      "voz": "lucia"
    },
    {
      "es": "Los sábados como con mis padres.",
      "voz": "javi"
    },
    {
      "es": "Mi hermano trabaja en un hospital.",
      "voz": "lucia"
    },
    {
      "es": "¿Quieres un café con leche?",
      "voz": "javi"
    },
    {
      "es": "La clase de español es los martes.",
      "voz": "lucia"
    },
    {
      "es": "Necesito comprar pan y huevos.",
      "voz": "javi"
    }
  ],
  "A2": [
    {
      "es": "Ayer fui al cine con mis amigos.",
      "voz": "lucia"
    },
    {
      "es": "Este verano vamos a viajar a Portugal.",
      "voz": "javi"
    },
    {
      "es": "Cuando era pequeño, vivía en un pueblo.",
      "voz": "lucia"
    },
    {
      "es": "¿Has estado alguna vez en México?",
      "voz": "javi"
    },
    {
      "es": "Me duele la cabeza desde esta mañana.",
      "voz": "lucia"
    },
    {
      "es": "El tren llegó con veinte minutos de retraso.",
      "alt": ["El tren llegó con 20 minutos de retraso."],
      "voz": "javi"
    },
    {
      "es": "Mi abuela cocina muy bien la paella.",
      "voz": "lucia"
    },
    {
      "es": "Si llueve, nos quedamos en casa.",
      "voz": "javi"
    },
    {
      "es": "Me gustan mucho las películas de miedo.",
      "voz": "lucia"
    },
    {
      "es": "Hemos quedado a las ocho delante del museo.",
      "alt": ["Hemos quedado a las 8 delante del museo."],
      "voz": "javi"
    }
  ],
  "B1": [
    {
      "es": "Espero que tengas un buen viaje.",
      "voz": "lucia"
    },
    {
      "es": "Si tuviera más tiempo, aprendería a tocar la guitarra.",
      "voz": "javi"
    },
    {
      "es": "Me dijo que llegaría tarde a la reunión.",
      "voz": "lucia"
    },
    {
      "es": "Llevo tres años estudiando español.",
      "voz": "javi"
    },
    {
      "es": "Cuando llegues a casa, llámame.",
      "voz": "lucia"
    },
    {
      "es": "No creo que el restaurante esté abierto a estas horas.",
      "voz": "javi"
    },
    {
      "es": "Había perdido las llaves, así que tuve que esperar fuera.",
      "voz": "lucia"
    },
    {
      "es": "Me alegro de que hayas venido.",
      "voz": "javi"
    },
    {
      "es": "Es importante que bebas mucha agua cuando hace calor.",
      "voz": "lucia"
    },
    {
      "es": "Ojalá podamos vernos el próximo fin de semana.",
      "voz": "javi"
    }
  ],
  "B2": [
    {
      "es": "Si me hubieras avisado antes, te habría ido a buscar al aeropuerto.",
      "voz": "lucia"
    },
    {
      "es": "Por mucho que insistas, no voy a cambiar de opinión.",
      "voz": "javi"
    },
    {
      "es": "Aunque haga mal tiempo, saldremos a correr mañana temprano.",
      "voz": "lucia"
    },
    {
      "es": "No es que no quiera ayudarte, es que no tengo tiempo.",
      "voz": "javi"
    },
    {
      "es": "En cuanto termine el informe, te lo envío por correo.",
      "voz": "lucia"
    },
    {
      "es": "Me extrañó que nadie se diera cuenta del error.",
      "voz": "javi"
    },
    {
      "es": "Cuanto más practiques, más fácil te resultará.",
      "voz": "lucia"
    },
    {
      "es": "Siempre que puedo, voy al trabajo en bicicleta.",
      "voz": "javi"
    },
    {
      "es": "De haberlo sabido, no habría dicho nada.",
      "voz": "lucia"
    },
    {
      "es": "Me sorprende que todavía no te hayan contestado.",
      "voz": "javi"
    }
  ]
};
