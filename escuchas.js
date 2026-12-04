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
      "lucia": { "nombre": "Lucía", "voz": "lucia", "acento": "madrid" },
      "javi": { "nombre": "Javi", "voz": "javi", "acento": "madrid" }
    },
    "lineas": [
      { "quien": "lucia", "es": "Javi, ¿qué haces este finde?", "it": "Javi, cosa fai questo weekend?", "en": "Javi, what are you up to this weekend?" },
      { "quien": "javi", "es": "El sábado por la mañana trabajo, pero por la tarde estoy libre. ¿Por qué?", "it": "Sabato mattina lavoro, ma il pomeriggio sono libero. Perché?", "en": "On Saturday morning I'm working, but in the afternoon I'm free. Why?" },
      { "quien": "lucia", "es": "Han abierto un bar de tapas nuevo en Lavapiés. ¿Te apetece ir?", "it": "Hanno aperto un nuovo bar di tapas a Lavapiés. Ti va di andare?", "en": "A new tapas bar has opened in Lavapiés. Do you fancy going?" },
      { "quien": "javi", "es": "¡Vale! ¿A qué hora quedamos?", "it": "Va bene! A che ora ci vediamo?", "en": "OK! What time shall we meet?" },
      { "quien": "lucia", "es": "¿A las ocho, en la salida del metro?", "it": "Alle otto, all'uscita della metro?", "en": "At eight, at the metro exit?" },
      { "quien": "javi", "es": "Mejor a las ocho y media, que salgo tarde del curro.", "it": "Meglio alle otto e mezza, che esco tardi dal lavoro.", "en": "Better at half past eight, I finish work late." },
      { "quien": "lucia", "es": "Vale. Y si llegas tarde, te pido una caña.", "it": "Va bene. E se arrivi tardi, ti ordino una birra.", "en": "OK. And if you're late, I'll order you a beer." },
      { "quien": "javi", "es": "¡Trato hecho! Hasta el sábado.", "it": "Affare fatto! A sabato.", "en": "Deal! See you on Saturday." }
    ],
    "preguntas": [
      { "tipo": "elige", "p": "¿Cuándo trabaja Javi?", "ok": "el sábado por la mañana", "opciones": ["el sábado por la mañana", "el sábado por la tarde", "el domingo"],
        "trad": { "it": "Quando lavora Javi?", "en": "When does Javi work?" } },
      { "tipo": "elige", "p": "¿A qué hora quedan al final?", "ok": "a las ocho y media", "opciones": ["a las ocho", "a las ocho y media", "a las nueve"],
        "trad": { "it": "A che ora si vedono alla fine?", "en": "What time do they finally meet?" } },
      { "tipo": "elige", "p": "¿Qué significa «el curro»?", "ok": "el trabajo", "opciones": ["el trabajo", "el metro", "el bar"],
        "trad": { "it": "Cosa significa «el curro»?", "en": "What does “el curro” mean?" } }
    ]
  },
  {
    "id": "mercado-sevilla",
    "titulo": "En el mercado de Triana",
    "nivel": "A2",
    "acento": "andalucia",
    "personas": {
      "paco": { "nombre": "Paco, el frutero", "voz": "andaluz", "acento": "andalucia" },
      "lucia": { "nombre": "Lucía", "voz": "lucia", "acento": "madrid" }
    },
    "lineas": [
      { "quien": "paco", "es": "¡Buenos días, niña! ¿Qué te pongo?", "it": "Buongiorno, ragazza! Cosa ti do?", "en": "Morning, love! What can I get you?" },
      { "quien": "lucia", "es": "Buenos días. ¿A cuánto están los tomates?", "it": "Buongiorno. Quanto costano i pomodori?", "en": "Good morning. How much are the tomatoes?" },
      { "quien": "paco", "es": "A dos euros el kilo. Mira qué buenos, recién traídos del campo.", "it": "Due euro al chilo. Guarda che belli, appena arrivati dalla campagna.", "en": "Two euros a kilo. Look how good they are, fresh from the farm." },
      { "quien": "lucia", "es": "Pues póngame un kilo. Y medio kilo de pimientos verdes.", "it": "Allora me ne dia un chilo. E mezzo chilo di peperoni verdi.", "en": "Then I'll have a kilo. And half a kilo of green peppers." },
      { "quien": "paco", "es": "Muy bien. ¿Algo más? Las fresas de Huelva están buenísimas.", "it": "Benissimo. Altro? Le fragole di Huelva sono buonissime.", "en": "Very good. Anything else? The strawberries from Huelva are lovely." },
      { "quien": "lucia", "es": "Vale, una caja de fresas también. ¿Cuánto es todo?", "it": "Va bene, anche una cassetta di fragole. Quant'è in tutto?", "en": "OK, a box of strawberries too. How much is it all?" },
      { "quien": "paco", "es": "Son seis euros con cincuenta.", "it": "Sono sei euro e cinquanta.", "en": "That's six fifty." },
      { "quien": "lucia", "es": "Aquí tiene. ¡Gracias!", "it": "Ecco a lei. Grazie!", "en": "Here you are. Thanks!" },
      { "quien": "paco", "es": "A ti, guapa. ¡Hasta mañana!", "it": "Grazie a te, bella. A domani!", "en": "Thank you, love. See you tomorrow!" }
    ],
    "preguntas": [
      { "tipo": "elige", "p": "¿Cuánto cuesta un kilo de tomates?", "ok": "dos euros", "opciones": ["dos euros", "seis euros", "cincuenta céntimos"],
        "trad": { "it": "Quanto costa un chilo di pomodori?", "en": "How much is a kilo of tomatoes?" } },
      { "tipo": "elige", "p": "¿Qué compra Lucía?", "ok": "tomates, pimientos y fresas", "opciones": ["tomates, pimientos y fresas", "solo tomates", "tomates y naranjas"],
        "trad": { "it": "Cosa compra Lucía?", "en": "What does Lucía buy?" } },
      { "tipo": "elige", "p": "¿Cuánto paga en total?", "ok": "6,50 €", "opciones": ["6,50 €", "5,60 €", "2 €"],
        "trad": { "it": "Quanto paga in tutto?", "en": "How much does she pay in total?" } }
    ]
  },
  {
    "id": "depa-mexico",
    "titulo": "Un departamento en la Roma",
    "nivel": "B1",
    "acento": "mexico",
    "personas": {
      "andrea": { "nombre": "Andrea", "voz": "mexicana", "acento": "mexico" },
      "diego": { "nombre": "Diego", "voz": "mexicano", "acento": "mexico" }
    },
    "lineas": [
      { "quien": "andrea", "es": "¿Bueno?", "it": "Pronto?", "en": "Hello?" },
      { "quien": "diego", "es": "Hola, buenas tardes. Le llamo por el departamento que rentan en la colonia Roma.", "it": "Salve, buonasera. La chiamo per l'appartamento in affitto nel quartiere Roma.", "en": "Hi, good afternoon. I'm calling about the flat for rent in the Roma neighbourhood." },
      { "quien": "andrea", "es": "Ah, sí, claro. ¿Qué le gustaría saber?", "it": "Ah, sì, certo. Cosa vorrebbe sapere?", "en": "Oh yes, of course. What would you like to know?" },
      { "quien": "diego", "es": "¿Cuánto es la renta al mes?", "it": "Quanto è l'affitto al mese?", "en": "How much is the rent per month?" },
      { "quien": "andrea", "es": "Son doce mil pesos, con el agua incluida. La luz se paga aparte.", "it": "Sono dodicimila pesos, acqua inclusa. La luce si paga a parte.", "en": "It's twelve thousand pesos, water included. Electricity is paid separately." },
      { "quien": "diego", "es": "¿Y está amueblado?", "it": "Ed è arredato?", "en": "And is it furnished?" },
      { "quien": "andrea", "es": "La cocina está equipada y la recámara tiene clóset, pero la sala no tiene muebles.", "it": "La cucina è attrezzata e la camera ha l'armadio a muro, ma il soggiorno non ha mobili.", "en": "The kitchen is equipped and the bedroom has a built-in wardrobe, but the living room has no furniture." },
      { "quien": "diego", "es": "Perfecto. ¿Lo puedo ir a ver hoy?", "it": "Perfetto. Posso andare a vederlo oggi?", "en": "Perfect. Can I go and see it today?" },
      { "quien": "andrea", "es": "Ahorita no puedo, pero mañana a las cinco, sin problema.", "it": "Adesso non posso, ma domani alle cinque, nessun problema.", "en": "I can't right now, but tomorrow at five, no problem." },
      { "quien": "diego", "es": "Órale, mañana a las cinco. ¡Muchas gracias!", "it": "D'accordo, domani alle cinque. Grazie mille!", "en": "Great, tomorrow at five. Thanks a lot!" }
    ],
    "preguntas": [
      { "tipo": "elige", "p": "¿Qué incluye la renta?", "ok": "el agua", "opciones": ["el agua", "la luz", "el agua y la luz"],
        "trad": { "it": "Cosa include l'affitto?", "en": "What does the rent include?" } },
      { "tipo": "elige", "p": "¿Qué parte del departamento no tiene muebles?", "ok": "la sala", "opciones": ["la sala", "la recámara", "la cocina"],
        "trad": { "it": "Quale parte dell'appartamento non ha mobili?", "en": "Which part of the flat has no furniture?" } },
      { "tipo": "elige", "p": "¿Cuándo va a verlo Diego?", "ok": "mañana a las cinco", "opciones": ["hoy", "mañana a las cinco", "ahorita"],
        "trad": { "it": "Quando va a vederlo Diego?", "en": "When is Diego going to see it?" } }
    ]
  },
  {
    "id": "cafe-buenos-aires",
    "titulo": "Un cortado en San Telmo",
    "nivel": "B1",
    "acento": "argentina",
    "personas": {
      "sofi": { "nombre": "Sofi", "voz": "argentina", "acento": "argentina" },
      "nico": { "nombre": "Nico", "voz": "argentino", "acento": "argentina" }
    },
    "lineas": [
      { "quien": "sofi", "es": "Para mí, un cortado y dos medialunas, por favor.", "it": "Per me, un macchiato e due cornetti, per favore.", "en": "For me, a cortado and two croissants, please." },
      { "quien": "nico", "es": "Y para mí, un café con leche. Che, ¿vos no tenías que trabajar hoy?", "it": "E per me un caffellatte. Ehi, ma tu oggi non dovevi lavorare?", "en": "And a white coffee for me. Hey, weren't you supposed to be working today?" },
      { "quien": "sofi", "es": "No, hoy me tomé el día. ¿Querés hacer algo a la tarde?", "it": "No, oggi mi sono presa la giornata. Vuoi fare qualcosa nel pomeriggio?", "en": "No, I took the day off. Do you want to do something this afternoon?" },
      { "quien": "nico", "es": "Dale. Podemos caminar por San Telmo, que hoy hay feria.", "it": "Dai. Possiamo fare una passeggiata a San Telmo, che oggi c'è il mercatino.", "en": "Sure. We could walk around San Telmo, there's a street market today." },
      { "quien": "sofi", "es": "Me encanta. ¿Y después vamos al cine?", "it": "Mi piace un sacco. E dopo andiamo al cinema?", "en": "I love that. And afterwards shall we go to the cinema?" },
      { "quien": "nico", "es": "Bueno, pero la película la elijo yo.", "it": "Va bene, ma il film lo scelgo io.", "en": "OK, but I'm choosing the film." },
      { "quien": "sofi", "es": "Ya sé lo que vas a elegir. ¡Otra vez una de acción!", "it": "So già cosa sceglierai. Di nuovo un film d'azione!", "en": "I already know what you'll pick. An action film again!" },
      { "quien": "nico", "es": "Sí, ¿y qué? Ahora pedimos la cuenta y nos vamos.", "it": "Sì, e allora? Adesso chiediamo il conto e andiamo.", "en": "Yes, so what? Let's get the bill now and go." }
    ],
    "preguntas": [
      { "tipo": "elige", "p": "¿Qué pide Sofi?", "ok": "un cortado y dos medialunas", "opciones": ["un cortado y dos medialunas", "un café con leche", "un té"],
        "trad": { "it": "Cosa ordina Sofi?", "en": "What does Sofi order?" } },
      { "tipo": "elige", "p": "¿Por qué no trabaja Sofi hoy?", "ok": "se tomó el día", "opciones": ["se tomó el día", "está enferma", "es domingo"],
        "trad": { "it": "Perché Sofi oggi non lavora?", "en": "Why isn't Sofi working today?" } },
      { "tipo": "elige", "p": "¿Qué van a hacer primero?", "ok": "caminar por la feria", "opciones": ["caminar por la feria", "ir al cine", "volver a casa"],
        "trad": { "it": "Cosa faranno prima?", "en": "What will they do first?" } }
    ]
  }
];

// De dónde es cada acento y en qué se nota (la ventanita de la etiqueta).
window.JN_ACENTOS = {
  "madrid": {
    "bandera": "es",
    "nombre": { "es": "Madrid (España)", "it": "Madrid (Spagna)", "en": "Madrid (Spain)" },
    "notas": {
      "es": ["La «z» y la «c» (ce, ci) suenan como la «th» inglesa: «gracias» = «grathias».", "La «s» se pronuncia siempre entera.", "«Vosotros» para hablar a varias personas de confianza."],
      "it": ["La «z» e la «c» (ce, ci) suonano come la «th» inglese: «gracias» = «grathias».", "La «s» si pronuncia sempre per intero.", "«Vosotros» per parlare a più persone in confidenza."],
      "en": ["“Z” and “c” (ce, ci) sound like English “th”: “gracias” = “grathias”.", "The “s” is always fully pronounced.", "“Vosotros” for talking to several people informally."]
    }
  },
  "andalucia": {
    "bandera": "es",
    "nombre": { "es": "Sevilla (Andalucía, España)", "it": "Siviglia (Andalusia, Spagna)", "en": "Seville (Andalusia, Spain)" },
    "notas": {
      "es": ["La «s» al final de sílaba se suaviza o casi desaparece: «loh tomateh».", "Muchos no distinguen «s» y «z»: dicen «grasias» (seseo).", "Las palabras se acortan: «pa’» (para), «niña» como saludo cariñoso."],
      "it": ["La «s» a fine sillaba si aspira o quasi sparisce: «loh tomateh».", "Molti non distinguono «s» e «z»: dicono «grasias» (seseo).", "Le parole si accorciano: «pa’» (para); «niña» come saluto affettuoso."],
      "en": ["An “s” at the end of a syllable is softened or almost dropped: “loh tomateh”.", "Many people don't distinguish “s” and “z”: they say “grasias” (seseo).", "Words get shortened: “pa’” (para); “niña” as a friendly greeting."]
    }
  },
  "mexico": {
    "bandera": "mx",
    "nombre": { "es": "Ciudad de México", "it": "Città del Messico", "en": "Mexico City" },
    "notas": {
      "es": ["«Z» y «c» suenan como «s» (seseo), como en toda América.", "No se usa «vosotros»: siempre «ustedes».", "Palabras propias: «departamento» (piso), «rentar» (alquilar), «recámara» (dormitorio), «ahorita» (ahora mismo), «¿bueno?» al teléfono."],
      "it": ["«Z» e «c» suonano come «s» (seseo), come in tutta l'America.", "Non si usa «vosotros»: sempre «ustedes».", "Parole proprie: «departamento» (piso), «rentar» (alquilar), «recámara» (dormitorio), «ahorita» (adesso), «¿bueno?» al telefono."],
      "en": ["“Z” and “c” sound like “s” (seseo), as all over Latin America.", "No “vosotros”: always “ustedes”.", "Local words: “departamento” (flat), “rentar” (to rent), “recámara” (bedroom), “ahorita” (right now), “¿bueno?” on the phone."]
    }
  },
  "argentina": {
    "bandera": "ar",
    "nombre": { "es": "Buenos Aires (Argentina)", "it": "Buenos Aires (Argentina)", "en": "Buenos Aires (Argentina)" },
    "notas": {
      "es": ["«Vos» en lugar de «tú», con su verbo: «vos querés», «vos tenés».", "La «ll» y la «y» suenan como «sh»: «yo» = «sho», «calle» = «cashe».", "Palabras propias: «che» (oye), «dale» (vale), «medialunas» (cruasanes), «a la tarde» (por la tarde)."],
      "it": ["«Vos» al posto di «tú», con il suo verbo: «vos querés», «vos tenés».", "La «ll» e la «y» suonano come «sc» di «scena»: «yo» = «sho», «calle» = «cashe».", "Parole proprie: «che» (ehi), «dale» (va bene), «medialunas» (cornetti), «a la tarde» (nel pomeriggio)."],
      "en": ["“Vos” instead of “tú”, with its own verb forms: “vos querés”, “vos tenés”.", "“Ll” and “y” sound like “sh”: “yo” = “sho”, “calle” = “cashe”.", "Local words: “che” (hey), “dale” (OK), “medialunas” (croissants), “a la tarde” (in the afternoon)."]
    }
  }
};
