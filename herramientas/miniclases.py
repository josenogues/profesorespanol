"""Mini-clases de expresiones (dic 2026): clases cortas (15–20 min) para José.

Cada una gira en torno a UNA situación (no expresiones sueltas) y tiene cuatro
partes: la escena (diálogo de Lucía y Javi con altavoz), las expresiones
(cuándo y con qué tono), «a hablar» (noticias o situaciones que José lee en
clase y el alumno reacciona) y unos ejercicios cortos para después.

Las páginas `clase-<id>-it.html` y `clase-<id>-en.html` salen de aquí: no
tocarlas a mano. El marco (menú, cabecera, pie) se copia de una clase que ya
existe, así que si cambia el menú basta con volver a pasar este script.

Uso: python3 herramientas/miniclases.py
"""
import html
import re
from pathlib import Path

WEB = Path(__file__).resolve().parent.parent
MARCO = "clase-suavizar"   # clase de la que se copia el marco de la página

T = {  # textos fijos de la página, por idioma
    "it": dict(leccion="Mini-lezione", escena="La scena", expr="Le espressioni",
               hablar="Parliamo", despues="Per dopo",
               col=("Espressione", "Quando", "In italiano"),
               trad="", elige="Scegli", escribe="Scrivilo", resp="Scrivi la risposta",
               check="Controlla", hecho="Fatto", seguir="Per continuare da solo",
               ejercitate="Esercitati", inicio="Home", clases="Le mie lezioni",
               solo_es="solo in Spagna", colo="molto colloquiale"),
    "en": dict(leccion="Mini lesson", escena="The scene", expr="The expressions",
               hablar="Let's talk", despues="For later",
               col=("Expression", "When", "In English"),
               trad="", elige="Choose", escribe="Write it", resp="Type your answer",
               check="Check", hecho="Done", seguir="To keep going on your own",
               ejercitate="Practise", inicio="Home", clases="My classes",
               solo_es="Spain only", colo="very informal"),
}

# ─────────────────────────────── LAS CLASES ───────────────────────────────
# En `dialogo`: (quién, español, {it, en}). En `expresiones`, grupos:
# (título por idioma, [(español, {it: (cuándo, traducción), en: …}, marcas)]).
# `marcas`: "es" = solo España, "colo" = muy coloquial.
# `noticias`: lo que José lee en clase; `ejercicios`: (tipo, {idioma: enunciado},
# respuesta, opciones) con tipo "elige" o "escribe".

CLASES = [
{
  "id": "no-me-digas", "num": 315, "nivel": "A2", "traducir": True, "temas": ["expresiones-comunes"],
  "titulo": {"es": "¡No me digas! Reaccionar a lo que te cuentan",
             "it": "¡No me digas! Reagire a quello che ti raccontano",
             "en": "¡No me digas! Reacting to someone's news"},
  "sub": {"it": "Un amico ti racconta il suo fine settimana. In spagnolo non si ascolta in silenzio: si reagisce, con una parola o due.",
          "en": "A friend tells you about their weekend. In Spanish you don't listen in silence: you react, with a word or two."},
  "escena_intro": {"it": "Lunedì mattina, al bar sotto l'ufficio. Javi racconta il suo fine settimana e Lucía reagisce a ogni notizia.",
                   "en": "Monday morning, at the café below the office. Javi tells Lucía about his weekend and she reacts to every bit of news."},
  "dialogo": [
    ("javi", "¡Hola, Lucía! ¿Qué tal el fin de semana?", {"it": "Ciao, Lucía! Com'è andato il fine settimana?", "en": "Hi, Lucía! How was your weekend?"}),
    ("lucia", "Muy bien. El sábado fui al cine con mi hermana.", {"it": "Benissimo. Sabato sono andata al cinema con mia sorella.", "en": "Really good. On Saturday I went to the cinema with my sister."}),
    ("javi", "¡Qué bien! Yo, uf… El viernes perdí el móvil en el metro.", {"it": "Che bello! Io, uff… Venerdì ho perso il cellulare in metro.", "en": "Great! Me, phew… On Friday I lost my phone on the metro."}),
    ("lucia", "¡Vaya! ¿Y lo encontraste?", {"it": "Accidenti! E l'hai ritrovato?", "en": "Oh no! Did you find it?"}),
    ("javi", "Sí, una señora lo dejó en la taquilla.", {"it": "Sì, una signora l'ha lasciato alla biglietteria.", "en": "Yes, a lady left it at the ticket office."}),
    ("lucia", "¡Menos mal!", {"it": "Meno male!", "en": "Thank goodness!"}),
    ("javi", "El sábado fui a la playa con mis primos… y llovió todo el día.", {"it": "Sabato sono andato al mare con i miei cugini… e ha piovuto tutto il giorno.", "en": "On Saturday I went to the beach with my cousins… and it rained all day."}),
    ("lucia", "¡Qué rollo! ¡Qué pena!", {"it": "Che palle! Che peccato!", "en": "What a drag! What a shame!"}),
    ("javi", "Pero el domingo me llamaron de la empresa de Valencia. ¡Me dan el trabajo!", {"it": "Però domenica mi hanno chiamato dall'azienda di Valencia. Mi danno il lavoro!", "en": "But on Sunday the company in Valencia called me. I've got the job!"}),
    ("lucia", "¡No me digas! ¡Enhorabuena!", {"it": "Ma dai! Complimenti!", "en": "No way! Congratulations!"}),
    ("javi", "Y en la estación compré lotería y gané cincuenta euros.", {"it": "E alla stazione ho comprato un biglietto della lotteria e ho vinto cinquanta euro.", "en": "And at the station I bought a lottery ticket and won fifty euros."}),
    ("lucia", "¡Qué suerte! Pues hoy invitas tú.", {"it": "Che fortuna! Allora oggi offri tu.", "en": "Lucky you! Then it's your treat today."}),
  ],
  "expresiones": [
    ({"it": "Una buona notizia", "en": "Good news"}, [
      ("¡Qué bien!", {"it": ("Per qualsiasi cosa bella, anche piccola.", "Che bello! / Che bene!"),
                      "en": ("For anything nice, even small things.", "Great! / How nice!")}, ""),
      ("¡Qué suerte!", {"it": ("Quando a qualcuno va bene senza merito.", "Che fortuna!"),
                        "en": ("When something good happens by luck.", "Lucky you!")}, ""),
      ("¡Enhorabuena!", {"it": ("Per un traguardo: lavoro, esame, un figlio. Per il compleanno, invece, <i>¡Felicidades!</i>", "Complimenti! / Congratulazioni!"),
                         "en": ("For an achievement: a job, an exam, a baby. For a birthday, <i>¡Felicidades!</i>", "Congratulations!")}, ""),
    ]),
    ({"it": "Una brutta notizia", "en": "Bad news"}, [
      ("¡Qué pena!", {"it": ("Per una cosa triste o un'occasione persa. Attenzione: <i>¡qué pecado!</i> non esiste in questo senso.", "Che peccato!"),
                      "en": ("For something sad or a missed chance. Not «what a pain»!", "What a shame! / What a pity!")}, ""),
      ("¡Vaya!", {"it": ("Un piccolo guaio. Leggero, si usa tantissimo.", "Accidenti! / Mannaggia!"),
                  "en": ("A small setback. Light, and used all the time.", "Oh no! / Oh dear!")}, ""),
      ("¡Qué rollo!", {"it": ("Per una cosa noiosa o scocciante.", "Che palle! / Che noia!"),
                       "en": ("For something boring or annoying.", "What a drag! / How boring!")}, "es colo"),
    ]),
    ({"it": "Sollievo e sorpresa", "en": "Relief and surprise"}, [
      ("¡Menos mal!", {"it": ("Quando una cosa poteva andare male e invece no.", "Meno male! (uguale!)"),
                       "en": ("When something could have gone wrong, but didn't.", "Thank goodness! / Phew!")}, ""),
      ("¡No me digas!", {"it": ("Per una notizia che non ti aspettavi, buona o cattiva.", "Ma dai! / Non ci credo!"),
                         "en": ("For news you didn't expect, good or bad.", "No way! / You don't say!")}, ""),
    ]),
  ],
  "consejo": {"it": "In spagnolo il silenzio sembra disinteresse. Reagisci sempre, e poi fai una domanda: <i>¿Y qué pasó? ¿Y ahora qué? ¿Cómo fue?</i> Così la conversazione va avanti da sola.",
              "en": "In Spanish, silence sounds like you're not interested. Always react, then ask something: <i>¿Y qué pasó? ¿Y ahora qué? ¿Cómo fue?</i> That keeps the conversation going on its own."},
  "hablar_intro": {"it": "José ti legge una notizia. Tu reagisci con un'espressione e poi fai una domanda. Poi tocca a te: racconta la tua settimana (una cosa bella, una brutta e una sorprendente) e José reagisce.",
                   "en": "José reads you a piece of news. You react with an expression and then ask a question. Then it's your turn: tell José about your week (one good thing, one bad and one surprising) and he reacts."},
  "noticias": [
    ("He aprobado el examen de conducir.", {"it": "Ho passato l'esame della patente.", "en": "I've passed my driving test."}),
    ("Mañana empiezo a trabajar a las seis de la mañana.", {"it": "Domani inizio a lavorare alle sei di mattina.", "en": "Tomorrow I start work at six in the morning."}),
    ("Me he dejado las llaves dentro de casa.", {"it": "Ho lasciato le chiavi dentro casa.", "en": "I've locked my keys inside."}),
    ("…pero el vecino tenía una copia.", {"it": "…ma il vicino aveva una copia.", "en": "…but my neighbour had a spare."}),
    ("Mi hermana se casa en junio.", {"it": "Mia sorella si sposa a giugno.", "en": "My sister is getting married in June."}),
    ("Han cancelado el concierto del sábado.", {"it": "Hanno cancellato il concerto di sabato.", "en": "Saturday's concert has been cancelled."}),
    ("Me ha tocado un viaje a Canarias en un sorteo.", {"it": "Ho vinto un viaggio alle Canarie a un'estrazione.", "en": "I've won a trip to the Canary Islands in a raffle."}),
    ("El jefe nos ha puesto una reunión el viernes a las siete de la tarde.", {"it": "Il capo ci ha messo una riunione venerdì alle sette di sera.", "en": "The boss has put a meeting on Friday at seven in the evening."}),
    ("¡Voy a ser tía!", {"it": "Divento zia!", "en": "I'm going to be an aunt!"}),
  ],
  "ejercicios": [
    ("elige", {"it": "«He aprobado el examen.» Rispondi:", "en": "«He aprobado el examen.» You say:"}, "¡Enhorabuena!", ["¡Qué pena!", "¡Enhorabuena!"]),
    ("elige", {"it": "«Ha llovido todo el fin de semana.» Rispondi:", "en": "«Ha llovido todo el fin de semana.» You say:"}, "¡Qué rollo!", ["¡Qué bien!", "¡Qué rollo!"]),
    ("escribe", {"it": "Dillo in spagnolo: <b>Che peccato!</b>", "en": "Say it in Spanish: <b>What a shame!</b>"}, "qué pena|que pena", None),
    ("elige", {"it": "Oggi è il compleanno di Lucía. Le dici:", "en": "It's Lucía's birthday today. You say:"}, "¡Felicidades!", ["¡Enhorabuena!", "¡Felicidades!"]),
    ("elige", {"it": "«Perdí la cartera… pero alguien la devolvió.» Rispondi:", "en": "«Perdí la cartera… pero alguien la devolvió.» You say:"}, "¡Menos mal!", ["¡Vaya!", "¡Menos mal!"]),
    ("escribe", {"it": "Dillo in spagnolo: <b>Che fortuna!</b>", "en": "Say it in Spanish: <b>Lucky you!</b>"}, "qué suerte|que suerte", None),
    ("elige", {"it": "Una notizia che proprio non ti aspettavi. Dici:", "en": "News you really didn't expect. You say:"}, "¡No me digas!", ["¡No me digas!", "¡Qué suerte!"]),
    ("escribe", {"it": "Completa: ¡Menos ___!", "en": "Fill in: ¡Menos ___!"}, "mal", None),
  ],
  "seguir": ["expresiones-comunes", "modismos"],
},
{
  "id": "quedamos", "num": 325, "nivel": "A2", "traducir": True, "temas": ["expresiones-comunes"],
  "titulo": {"es": "¿Quedamos? Hacer planes (y decir que no)",
             "it": "¿Quedamos? Fare programmi (e dire di no)",
             "en": "¿Quedamos? Making plans (and saying no)"},
  "sub": {"it": "Proporre, accettare e rifiutare senza fare brutta figura: le frasi che si usano ogni giorno per vedersi con gli amici.",
          "en": "Suggesting, accepting and turning down plans without sounding rude: the phrases you use every day to meet up with friends."},
  "escena_intro": {"it": "Lucía chiama Javi per vedersi nel fine settimana. Non è facile trovare il giorno giusto.",
                   "en": "Lucía calls Javi to meet up at the weekend. Finding the right day isn't easy."},
  "dialogo": [
    ("lucia", "Oye, Javi, ¿quedamos este fin de semana?", {"it": "Senti, Javi, ci vediamo questo fine settimana?", "en": "Hey, Javi, shall we meet up this weekend?"}),
    ("javi", "¡Vale! ¿Te viene bien el viernes?", {"it": "Va bene! Ti va bene venerdì?", "en": "Sure! Does Friday suit you?"}),
    ("lucia", "El viernes me viene fatal: ceno con mis padres. ¿Y el sábado?", {"it": "Venerdì non posso proprio: ceno con i miei. E sabato?", "en": "Friday is really bad for me: I'm having dinner with my parents. What about Saturday?"}),
    ("javi", "El sábado por la mañana trabajo… ¿Por la tarde?", {"it": "Sabato mattina lavoro… Il pomeriggio?", "en": "On Saturday morning I'm working… In the afternoon?"}),
    ("lucia", "Perfecto. Hay un concierto en el parque. ¿Te apuntas?", {"it": "Perfetto. C'è un concerto al parco. Ci stai?", "en": "Perfect. There's a concert in the park. Are you in?"}),
    ("javi", "¡Me apunto! ¿A qué hora quedamos?", {"it": "Ci sto! A che ora ci vediamo?", "en": "Count me in! What time shall we meet?"}),
    ("lucia", "A las seis en la puerta del parque.", {"it": "Alle sei all'ingresso del parco.", "en": "At six at the park gate."}),
    ("javi", "Vale. ¿Y después cenamos algo?", {"it": "Va bene. E dopo mangiamo qualcosa?", "en": "OK. And afterwards shall we get some dinner?"}),
    ("lucia", "Ya veremos… Depende de la hora.", {"it": "Vedremo… Dipende dall'ora.", "en": "We'll see… It depends on the time."}),
    ("javi", "Venga, vale. ¡Hasta el sábado!", {"it": "Dai, va bene. A sabato!", "en": "Alright then. See you Saturday!"}),
  ],
  "expresiones": [
    ({"it": "Per proporre", "en": "Suggesting"}, [
      ("¿Quedamos?", {"it": ("Per proporre di vedersi. Qui <i>quedar</i> non è «restare»: è darsi appuntamento.", "Ci vediamo?"),
                      "en": ("To suggest meeting up. Here <i>quedar</i> means arranging to meet.", "Shall we meet up?")}, ""),
      ("¿Te viene bien…?", {"it": ("Per chiedere se un giorno o un'ora va bene all'altro.", "Ti va bene…?"),
                            "en": ("To ask if a day or time works for the other person.", "Does … suit you?")}, ""),
      ("¿Te apuntas?", {"it": ("Per invitare qualcuno a un piano che c'è già.", "Ci stai? / Vieni anche tu?"),
                        "en": ("To invite someone to a plan that's already on.", "Are you in? / Fancy coming?")}, ""),
    ]),
    ({"it": "Per dire di sì", "en": "Saying yes"}, [
      ("¡Me apunto!", {"it": ("La risposta a <i>¿te apuntas?</i>", "Ci sto! / Vengo anch'io!"),
                       "en": ("The answer to <i>¿te apuntas?</i>", "Count me in! / I'm in!")}, ""),
      ("Venga, vale.", {"it": ("Per accettare, chiudendo la conversazione.", "Dai, va bene."),
                        "en": ("To agree and wrap up the conversation.", "Alright then. / OK, sure.")}, "es"),
    ]),
    ({"it": "Per dire di no (o non dirlo)", "en": "Saying no (or not quite)"}, [
      ("Me viene fatal.", {"it": ("Quando proprio non puoi. Sembra forte, ma è normale e gentile.", "Non posso proprio. / Mi va malissimo."),
                           "en": ("When you really can't. It sounds strong, but it's normal and polite.", "It's really bad for me.")}, ""),
      ("Otro día.", {"it": ("Per dire di no lasciando la porta aperta.", "Un'altra volta."),
                     "en": ("To say no but leave the door open.", "Another time.")}, ""),
      ("Ya veremos.", {"it": ("Né sì né no. Spesso è un no gentile.", "Vedremo."),
                       "en": ("Neither yes nor no. Often a polite no.", "We'll see.")}, ""),
    ]),
  ],
  "consejo": {"it": "Un «no» secco suona brusco. Si dice <i>no puedo</i> + un motivo + un'alternativa: <i>El viernes me viene fatal, ¿y el sábado?</i>",
              "en": "A flat «no» sounds rude. Say <i>no puedo</i> + a reason + another option: <i>El viernes me viene fatal, ¿y el sábado?</i>"},
  "hablar_intro": {"it": "José ti propone dei piani. Tu accetti o rifiuti, ma se rifiuti dai un motivo e proponi un'altra cosa. Poi tocca a te: proponi tu i piani e José prova a non venire.",
                   "en": "José suggests some plans. You accept or say no, but if you say no, give a reason and suggest something else. Then swap: you make the plans and José tries to get out of them."},
  "noticias": [
    ("¿Quedamos mañana para tomar un café?", {"it": "Ci vediamo domani per un caffè?", "en": "Shall we meet for a coffee tomorrow?"}),
    ("¿Te apuntas a una cena el sábado? Somos ocho.", {"it": "Vieni a cena sabato? Siamo in otto.", "en": "Are you in for dinner on Saturday? There are eight of us."}),
    ("¿Te viene bien ir al gimnasio el lunes a las siete de la mañana?", {"it": "Ti va bene andare in palestra lunedì alle sette di mattina?", "en": "Does the gym on Monday at seven in the morning suit you?"}),
    ("Vamos al cine esta noche. ¿Te apuntas?", {"it": "Stasera andiamo al cinema. Ci stai?", "en": "We're going to the cinema tonight. Are you in?"}),
    ("¿Me ayudas con la mudanza el domingo?", {"it": "Mi aiuti con il trasloco domenica?", "en": "Will you help me move house on Sunday?"}),
    ("¿Quedamos en la playa a las cuatro?", {"it": "Ci vediamo in spiaggia alle quattro?", "en": "Shall we meet at the beach at four?"}),
    ("El jueves hay partido. ¿Lo vemos juntos?", {"it": "Giovedì c'è la partita. La guardiamo insieme?", "en": "There's a match on Thursday. Shall we watch it together?"}),
    ("¿Vamos juntos a la fiesta de Marta?", {"it": "Andiamo insieme alla festa di Marta?", "en": "Shall we go to Marta's party together?"}),
  ],
  "ejercicios": [
    ("elige", {"it": "Venerdì non puoi proprio: El viernes me viene ___.", "en": "You really can't on Friday: El viernes me viene ___."}, "fatal", ["fatal", "bien"]),
    ("escribe", {"it": "Dillo in spagnolo: <b>Ci sto!</b> → ¡Me ___!", "en": "Say it in Spanish: <b>Count me in!</b> → ¡Me ___!"}, "apunto", None),
    ("elige", {"it": "«Ya veremos» spesso vuol dire…", "en": "«Ya veremos» often means…"},
     {"it": "Forse no", "en": "Probably not"}, {"it": ["Sì, sicuro", "Forse no"], "en": ["Yes, sure", "Probably not"]}),
    ("elige", {"it": "Per proporre di vedersi:", "en": "To suggest meeting up:"}, "¿Quedamos?", ["¿Nos quedamos?", "¿Quedamos?"]),
    ("escribe", {"it": "Ti va bene martedì? → ¿Te ___ bien el martes?", "en": "Does Tuesday suit you? → ¿Te ___ bien el martes?"}, "viene", None),
    ("elige", {"it": "Rifiutare in modo gentile:", "en": "Saying no politely:"}, "Hoy no puedo, ¿otro día?", ["No.", "Hoy no puedo, ¿otro día?"]),
    ("escribe", {"it": "Dillo in spagnolo: <b>Ci stai?</b> → ¿Te ___?", "en": "Say it in Spanish: <b>Are you in?</b> → ¿Te ___?"}, "apuntas", None),
    ("elige", {"it": "Accettare e chiudere la conversazione:", "en": "Agreeing and wrapping up:"}, "Venga, vale.", ["Venga, vale.", "Ya veremos."]),
  ],
  "seguir": ["expresiones-comunes", "modismos"],
},
{
  "id": "animo", "num": 415, "nivel": "A2–B1", "traducir": True, "temas": ["expresiones-comunes"],
  "titulo": {"es": "¡Ánimo! Tranquilizar y dar ánimos",
             "it": "¡Ánimo! Tranquillizzare e fare coraggio",
             "en": "¡Ánimo! Reassuring and encouraging someone"},
  "sub": {"it": "Un amico è nervoso, ha paura o le cose gli sono andate male. Cosa gli dici prima, durante e dopo.",
          "en": "A friend is nervous, scared or things have gone wrong. What you say before, during and after."},
  "escena_intro": {"it": "Domani Javi ha un colloquio di lavoro ed è molto nervoso. Lucía lo tranquillizza.",
                   "en": "Javi has a job interview tomorrow and he's very nervous. Lucía calms him down."},
  "dialogo": [
    ("javi", "Mañana tengo la entrevista y estoy muy nervioso.", {"it": "Domani ho il colloquio e sono molto nervoso.", "en": "I've got the interview tomorrow and I'm really nervous."}),
    ("lucia", "¡Ánimo! Tú puedes.", {"it": "Coraggio! Ce la puoi fare.", "en": "Chin up! You can do it."}),
    ("javi", "¿Y si me preguntan algo y no sé qué decir?", {"it": "E se mi chiedono qualcosa e non so cosa dire?", "en": "What if they ask me something and I don't know what to say?"}),
    ("lucia", "Tranquilo. No pasa nada: dices que lo piensas un momento.", {"it": "Stai tranquillo. Non succede niente: dici che ci pensi un attimo.", "en": "Relax. It's no big deal: you say you'll think about it for a moment."}),
    ("javi", "Es que hay cuarenta candidatos…", {"it": "È che ci sono quaranta candidati…", "en": "It's just that there are forty candidates…"}),
    ("lucia", "Ya, pero te han llamado a ti. Seguro que sale bien.", {"it": "Sì, ma hanno chiamato te. Vedrai che va bene.", "en": "I know, but they called you. I'm sure it'll go well."}),
    ("javi", "¿Y si no me eligen?", {"it": "E se non mi scelgono?", "en": "What if they don't pick me?"}),
    ("lucia", "Pues otra vez será. Lo importante es intentarlo.", {"it": "Allora sarà per la prossima. L'importante è provarci.", "en": "Then better luck next time. What matters is trying."}),
    ("javi", "Tienes razón. Gracias, Lucía.", {"it": "Hai ragione. Grazie, Lucía.", "en": "You're right. Thanks, Lucía."}),
    ("lucia", "¡Mucha suerte! Y luego me cuentas.", {"it": "In bocca al lupo! E poi mi racconti.", "en": "Good luck! And let me know how it goes."}),
    ("javi", "(Al día siguiente) ¡Lucía! ¡Me han cogido!", {"it": "(Il giorno dopo) Lucía! Mi hanno preso!", "en": "(The next day) Lucía! They've taken me on!"}),
    ("lucia", "¿Ves? ¡Ya te lo dije! Me alegro mucho.", {"it": "Visto? Te l'avevo detto! Sono proprio contenta.", "en": "See? I told you! I'm so happy for you."}),
  ],
  "expresiones": [
    ({"it": "Prima", "en": "Before"}, [
      ("¡Ánimo!", {"it": ("A chi deve affrontare qualcosa di difficile o è giù.", "Coraggio! / Forza!"),
                   "en": ("To someone facing something hard, or feeling down.", "Chin up! / Come on!")}, ""),
      ("Tú puedes.", {"it": ("Per dare fiducia.", "Ce la puoi fare."),
                      "en": ("To show you believe in them.", "You can do it.")}, ""),
      ("¡Mucha suerte!", {"it": ("Il nostro «in bocca al lupo» (che non si traduce). Si risponde <i>¡Gracias!</i>", "In bocca al lupo!"),
                          "en": ("Before an exam, an interview, a match…", "Good luck!")}, ""),
    ]),
    ({"it": "Se ha paura", "en": "If they're worried"}, [
      ("Tranquilo / Tranquila", {"it": ("Per calmare qualcuno.", "Stai tranquillo/a."),
                                 "en": ("To calm someone down.", "Relax. / Don't worry.")}, ""),
      ("No pasa nada.", {"it": ("Per dire che non è grave.", "Non fa niente. / Non succede niente."),
                         "en": ("To say it's not serious.", "It's OK. / No big deal.")}, ""),
      ("Seguro que sale bien.", {"it": ("Per dire che andrà bene.", "Vedrai che va bene."),
                                 "en": ("To say it'll go fine.", "I'm sure it'll go well.")}, ""),
    ]),
    ({"it": "Dopo", "en": "After"}, [
      ("Me alegro mucho.", {"it": ("Se è andata bene.", "Sono proprio contento/a (per te)."),
                            "en": ("If it went well.", "I'm so happy for you.")}, ""),
      ("Otra vez será.", {"it": ("Se è andata male: senza drammi.", "Sarà per la prossima."),
                          "en": ("If it went badly, without drama.", "Better luck next time.")}, ""),
    ]),
  ],
  "consejo": {"it": "Per finire, chiedi di sapere com'è andata: <i>Luego me cuentas</i> (poi mi racconti). Lo dice chi ci tiene davvero.",
              "en": "To finish, ask to hear how it went: <i>Luego me cuentas</i> (let me know how it goes). It shows you really care."},
  "hablar_intro": {"it": "José ti racconta una preoccupazione. Tu lo tranquillizzi con almeno due espressioni e un consiglio. Poi tocca a te: racconta una cosa che ti preoccupa (vera o inventata) e José ti fa coraggio.",
                   "en": "José tells you something he's worried about. You reassure him with at least two expressions and a piece of advice. Then swap: tell him something that worries you (real or made up) and he encourages you."},
  "noticias": [
    ("Mañana tengo un examen y no he estudiado mucho.", {"it": "Domani ho un esame e non ho studiato molto.", "en": "I've got an exam tomorrow and I haven't studied much."}),
    ("El lunes empiezo en un trabajo nuevo y no conozco a nadie.", {"it": "Lunedì inizio un lavoro nuovo e non conosco nessuno.", "en": "On Monday I start a new job and I don't know anyone."}),
    ("Tengo que hablar delante de cien personas.", {"it": "Devo parlare davanti a cento persone.", "en": "I have to speak in front of a hundred people."}),
    ("Me voy a vivir solo a otra ciudad.", {"it": "Vado a vivere da solo in un'altra città.", "en": "I'm moving to another city on my own."}),
    ("He suspendido el examen de conducir otra vez.", {"it": "Non ho passato di nuovo l'esame della patente.", "en": "I've failed my driving test again."}),
    ("Tengo una cita el sábado y estoy muy nervioso.", {"it": "Sabato ho un appuntamento e sono molto nervoso.", "en": "I've got a date on Saturday and I'm really nervous."}),
    ("Mi equipo ha perdido la final.", {"it": "La mia squadra ha perso la finale.", "en": "My team has lost the final."}),
    ("¡Me han dado la beca!", {"it": "Mi hanno dato la borsa di studio!", "en": "I've got the scholarship!"}),
  ],
  "ejercicios": [
    ("elige", {"it": "In bocca al lupo! →", "en": "Good luck! →"}, "¡Mucha suerte!", ["¡Qué suerte!", "¡Mucha suerte!"]),
    ("escribe", {"it": "Dillo in spagnolo: <b>Coraggio!</b>", "en": "Say it in Spanish: <b>Chin up!</b>"}, "ánimo|animo", None),
    ("elige", {"it": "Il tuo amico non ha passato l'esame. Dici:", "en": "Your friend has failed the exam. You say:"}, "Otra vez será.", ["Otra vez será.", "¡Enhorabuena!"]),
    ("escribe", {"it": "Ce la puoi fare → Tú ___.", "en": "You can do it → Tú ___."}, "puedes", None),
    ("elige", {"it": "Tranquilo, no ___ nada.", "en": "Tranquilo, no ___ nada."}, "pasa", ["pasa", "pase"]),
    ("elige", {"it": "Seguro que ___ bien.", "en": "Seguro que ___ bien."}, "sale", ["sale", "salga"]),
    ("escribe", {"it": "Sono proprio contento per te → Me ___ mucho.", "en": "I'm so happy for you → Me ___ mucho."}, "alegro", None),
    ("elige", {"it": "Te l'avevo detto! →", "en": "I told you so! →"}, "¡Ya te lo dije!", ["¡Ya te lo dije!", "¡Ya lo digo!"]),
  ],
  "seguir": ["expresiones-comunes", "modismos"],
},
{
  "id": "me-da-igual", "num": 425, "nivel": "A2–B1", "traducir": True, "temas": ["expresiones-comunes"],
  "titulo": {"es": "Me da igual: decidir con un amigo indeciso",
             "it": "Me da igual: decidere con un amico indeciso",
             "en": "Me da igual: deciding with an indecisive friend"},
  "sub": {"it": "Dire che non ti importa, che una cosa non ti convince o che questa proprio no. E occhio al tono.",
          "en": "Saying you don't mind, that something doesn't convince you, or that this one is a definite no. And watch your tone."},
  "escena_intro": {"it": "Lucía e Javi devono scegliere dove cenare. Javi dice che gli è indifferente… ma non è proprio così.",
                   "en": "Lucía and Javi have to choose where to have dinner. Javi says he doesn't mind… but that's not quite true."},
  "dialogo": [
    ("lucia", "¿Dónde cenamos esta noche? ¿Japonés o italiano?", {"it": "Dove ceniamo stasera? Giapponese o italiano?", "en": "Where shall we eat tonight? Japanese or Italian?"}),
    ("javi", "Me da igual. Lo que tú quieras.", {"it": "Per me è uguale. Quello che vuoi tu.", "en": "I don't mind. Whatever you want."}),
    ("lucia", "Venga, Javi, elige tú por una vez.", {"it": "Dai, Javi, scegli tu per una volta.", "en": "Come on, Javi, you choose for once."}),
    ("javi", "Es que me da lo mismo, de verdad.", {"it": "È che per me è lo stesso, davvero.", "en": "It's just that it's all the same to me, really."}),
    ("lucia", "¿Y el mexicano de la esquina?", {"it": "E il messicano all'angolo?", "en": "What about the Mexican place on the corner?"}),
    ("javi", "Uf, el mexicano, paso. La última vez picaba muchísimo.", {"it": "Uff, il messicano, passo. L'ultima volta era piccantissimo.", "en": "Ugh, the Mexican one, I'll pass. Last time it was really spicy."}),
    ("lucia", "¿Ves? No te da igual. ¿Y la pizzería?", {"it": "Visto? Non ti è indifferente. E la pizzeria?", "en": "See? You do mind. What about the pizzeria?"}),
    ("javi", "Ni fu ni fa. La pizza de allí está regular.", {"it": "Né carne né pesce. La pizza lì è così così.", "en": "Meh. The pizza there is so-so."}),
    ("lucia", "¡Pues elige tú!", {"it": "E allora scegli tu!", "en": "Then you choose!"}),
    ("javi", "Vale, vale… Japonés. ¿Contenta?", {"it": "Va bene, va bene… Giapponese. Contenta?", "en": "OK, OK… Japanese. Happy?"}),
    ("lucia", "Como quieras. Pero pagas tú.", {"it": "Come vuoi. Però paghi tu.", "en": "As you like. But you're paying."}),
    ("javi", "¡Eso sí que no!", {"it": "Questo proprio no!", "en": "No way, not that!"}),
  ],
  "expresiones": [
    ({"it": "Non mi importa", "en": "I don't mind"}, [
      ("Me da igual.", {"it": ("La più usata. Detta troppo, sembra che non ti importi di niente.", "Per me è uguale."),
                        "en": ("The most common one. Say it too often and it sounds like you don't care.", "I don't mind.")}, ""),
      ("Me da lo mismo.", {"it": ("Uguale a <i>me da igual</i>.", "Per me è lo stesso."),
                           "en": ("Same as <i>me da igual</i>.", "It's all the same to me.")}, ""),
      ("Lo que tú quieras.", {"it": ("Lasci scegliere all'altro. Dopo <i>lo que</i>, congiuntivo.", "Quello che vuoi tu."),
                              "en": ("You let the other person choose. After <i>lo que</i>, subjunctive.", "Whatever you want.")}, ""),
      ("Como quieras.", {"it": ("Con un sorriso è gentile; detta secca, sembra che sei arrabbiato.", "Come vuoi."),
                         "en": ("With a smile it's kind; said flatly, it sounds annoyed.", "As you like.")}, ""),
    ]),
    ({"it": "Non mi convince", "en": "Not convinced"}, [
      ("Ni fu ni fa.", {"it": ("Per una cosa che non è né buona né cattiva.", "Né carne né pesce. / Così così."),
                        "en": ("For something neither good nor bad.", "Meh. / So-so.")}, "colo"),
      ("Está regular.", {"it": ("Attenzione: <i>regular</i> non è «normale», è «così così», quasi male.", "È così così."),
                         "en": ("Careful: <i>regular</i> isn't «regular», it's «so-so», almost bad.", "It's so-so.")}, ""),
      ("Paso.", {"it": ("Per rifiutare una proposta, tra amici.", "Passo. / Non mi va."),
                 "en": ("To turn something down, among friends.", "I'll pass.")}, "colo"),
    ]),
    ({"it": "Questo invece mi importa", "en": "This, I do mind"}, [
      ("¡Eso sí que no!", {"it": ("Per un limite chiaro. Spesso scherzando.", "Questo proprio no!"),
                           "en": ("To draw a clear line. Often as a joke.", "No way, not that!")}, ""),
    ]),
  ],
  "consejo": {"it": "Con <i>me da igual</i> la conversazione si ferma. Aggiungi un motivo o una preferenza piccola: <i>Me da igual, pero hoy me apetece algo ligero.</i>",
              "en": "<i>Me da igual</i> stops the conversation. Add a reason or a small preference: <i>Me da igual, pero hoy me apetece algo ligero.</i>"},
  "hablar_intro": {"it": "José ti fa scegliere. Rispondi con un'espressione e un motivo. Poi tocca a te fare l'indeciso: José insiste finché scegli.",
                   "en": "José makes you choose. Answer with an expression and a reason. Then you play the indecisive one: José keeps pushing until you choose."},
  "noticias": [
    ("¿Vamos a la playa o a la montaña?", {"it": "Andiamo al mare o in montagna?", "en": "Shall we go to the beach or the mountains?"}),
    ("¿Pizza o hamburguesa?", {"it": "Pizza o hamburger?", "en": "Pizza or burger?"}),
    ("¿Vemos una serie o una película?", {"it": "Guardiamo una serie o un film?", "en": "Shall we watch a series or a film?"}),
    ("¿Quedamos a las ocho o a las nueve?", {"it": "Ci vediamo alle otto o alle nove?", "en": "Shall we meet at eight or nine?"}),
    ("¿Qué tal el restaurante de ayer?", {"it": "Com'era il ristorante di ieri?", "en": "How was yesterday's restaurant?"}),
    ("¿Vamos en tren o en coche?", {"it": "Andiamo in treno o in macchina?", "en": "Shall we go by train or by car?"}),
    ("¿Te gusta esta canción?", {"it": "Ti piace questa canzone?", "en": "Do you like this song?"}),
    ("¿Hacemos la cena tú y yo, o pedimos algo?", {"it": "Prepariamo noi la cena o ordiniamo qualcosa?", "en": "Shall we cook dinner ourselves or order something?"}),
  ],
  "ejercicios": [
    ("elige", {"it": "Per me è uguale →", "en": "I don't mind →"}, "Me da igual.", ["Me da igual.", "Me da igualdad."]),
    ("escribe", {"it": "Lo que tú ___ (querer, congiuntivo).", "en": "Lo que tú ___ (querer, subjunctive)."}, "quieras", None),
    ("elige", {"it": "Il film non era né bello né brutto. Era…", "en": "The film was neither good nor bad. It was…"}, "ni fu ni fa", ["ni fu ni fa", "ni sí ni no"]),
    ("escribe", {"it": "Per rifiutare tra amici: <b>Passo.</b>", "en": "Turning it down among friends: <b>I'll pass.</b>"}, "paso", None),
    ("elige", {"it": "«La comida estaba regular» vuol dire che era…", "en": "«La comida estaba regular» means it was…"},
     {"it": "così così", "en": "so-so"}, {"it": ["normale, buona", "così così"], "en": ["normal, fine", "so-so"]}),
    ("elige", {"it": "Come vuoi →", "en": "As you like →"}, "Como quieras.", ["Como quieres.", "Como quieras."]),
    ("escribe", {"it": "Per me è lo stesso → Me da lo ___.", "en": "It's all the same to me → Me da lo ___."}, "mismo", None),
    ("elige", {"it": "Una cosa che ti importa MOLTO:", "en": "Something you REALLY mind:"}, "¡Eso sí que no!", ["Me da igual.", "¡Eso sí que no!"]),
  ],
  "seguir": ["expresiones-comunes", "subjuntivo"],
},
{
  "id": "estoy-harto", "num": 435, "nivel": "A2–B1", "traducir": True, "temas": ["expresiones-comunes"],
  "titulo": {"es": "¡Estoy harto! Quejarse (y que te calmen)",
             "it": "¡Estoy harto! Lamentarsi (e farsi calmare)",
             "en": "¡Estoy harto! Complaining (and calming down)"},
  "sub": {"it": "In Spagna lamentarsi è quasi uno sport. Ecco come si fa, e come si risponde a chi si lamenta.",
          "en": "In Spain, complaining is almost a sport. Here's how to do it, and how to answer someone who's complaining."},
  "escena_intro": {"it": "Lunedì sera. Javi ha avuto una giornata orribile e lo racconta a Lucía.",
                   "en": "Monday evening. Javi has had a horrible day and tells Lucía all about it."},
  "dialogo": [
    ("javi", "¡Buf! ¡Estoy harto de los lunes!", {"it": "Uff! Sono stufo dei lunedì!", "en": "Ugh! I'm sick of Mondays!"}),
    ("lucia", "¿Qué te ha pasado ahora?", {"it": "Cosa ti è successo stavolta?", "en": "What's happened now?"}),
    ("javi", "El autobús ha llegado tarde otra vez. Media hora esperando bajo la lluvia.", {"it": "L'autobus è arrivato in ritardo di nuovo. Mezz'ora ad aspettare sotto la pioggia.", "en": "The bus was late again. Half an hour waiting in the rain."}),
    ("lucia", "Uf, es un palo.", {"it": "Uff, che rottura.", "en": "Ugh, what a pain."}),
    ("javi", "Y en la oficina el ordenador no funcionaba. ¡Me saca de quicio!", {"it": "E in ufficio il computer non funzionava. Mi fa impazzire!", "en": "And at the office the computer wasn't working. It drives me mad!"}),
    ("lucia", "Ya, ya… Te entiendo.", {"it": "Eh, già… Ti capisco.", "en": "I know, I know… I get it."}),
    ("javi", "Y mi compañero, toda la mañana al teléfono, a gritos. No aguanto más.", {"it": "E il mio collega, tutta la mattina al telefono, urlando. Non ce la faccio più.", "en": "And my colleague, on the phone all morning, shouting. I can't take it any more."}),
    ("lucia", "Hombre, díselo.", {"it": "Beh, diglielo.", "en": "Well, tell him."}),
    ("javi", "Ya se lo he dicho mil veces. Siempre igual. Estoy hasta las narices.", {"it": "Gliel'ho già detto mille volte. Sempre la stessa storia. Ne ho fin sopra i capelli.", "en": "I've told him a thousand times. Same old story. I've had it up to here."}),
    ("lucia", "Bueno, ya está bien de quejarte. Vamos a tomar algo.", {"it": "Dai, adesso basta lamentarti. Andiamo a bere qualcosa.", "en": "Right, that's enough complaining. Let's go for a drink."}),
    ("javi", "Vale…", {"it": "Va bene…", "en": "OK…"}),
    ("lucia", "Ya verás: ya se te pasará.", {"it": "Vedrai: ti passerà.", "en": "You'll see: you'll get over it."}),
  ],
  "expresiones": [
    ({"it": "Lamentarsi", "en": "Complaining"}, [
      ("Estoy harto de…", {"it": ("Con un nome o un infinito: <i>harto del tráfico, harto de esperar</i>. Una donna dice <i>harta</i>.", "Sono stufo/a di…"),
                                   "en": ("With a noun or an infinitive: <i>harto del tráfico, harto de esperar</i>. A woman says <i>harta</i>.", "I'm sick of… / fed up with…")}, ""),
      ("Estoy hasta las narices.", {"it": ("Un gradino sopra <i>harto</i>.", "Ne ho fin sopra i capelli."),
                                    "en": ("One step up from <i>harto</i>.", "I've had it up to here.")}, "es colo"),
      ("No aguanto más.", {"it": ("Quando hai finito la pazienza.", "Non ce la faccio più."),
                           "en": ("When your patience has run out.", "I can't take it any more.")}, ""),
      ("Siempre igual.", {"it": ("Per una cosa che si ripete sempre.", "Sempre la stessa storia."),
                          "en": ("For something that keeps happening.", "Same old story.")}, ""),
    ]),
    ({"it": "Quello che ti dà fastidio", "en": "What bugs you"}, [
      ("Me saca de quicio.", {"it": ("Una cosa o una persona che ti fa arrabbiare.", "Mi fa impazzire. / Mi manda in bestia."),
                              "en": ("A thing or a person that makes you angry.", "It drives me mad.")}, ""),
      ("Es un palo.", {"it": ("Una cosa pesante che devi fare o sopportare.", "È una rottura. / È una scocciatura."),
                       "en": ("Something tedious you have to do or put up with.", "It's a pain.")}, "es colo"),
    ]),
    ({"it": "Per calmare (o per dire basta)", "en": "Calming down (or saying enough)"}, [
      ("Ya está bien.", {"it": ("Per chiudere una lamentela o una discussione.", "Adesso basta."),
                         "en": ("To put an end to a complaint or an argument.", "That's enough.")}, ""),
      ("Ya se te pasará.", {"it": ("Per dire che il malumore passerà.", "Ti passerà."),
                            "en": ("To say the bad mood will pass.", "You'll get over it.")}, ""),
    ]),
  ],
  "consejo": {"it": "Chi ascolta non deve risolvere niente: basta un <i>¡Qué rollo!</i>, un <i>Es un palo</i> o un <i>Ya…</i> per far sentire all'altro che lo capisci.",
              "en": "The listener doesn't have to fix anything: a <i>¡Qué rollo!</i>, an <i>Es un palo</i> or a <i>Ya…</i> is enough to show you understand."},
  "hablar_intro": {"it": "José ti dà una situazione. Tu ti lamenti con almeno due espressioni e José ti risponde. Poi lamentati di una cosa vera della tua settimana; José ti calma (o ti dice <i>ya está bien</i>).",
                   "en": "José gives you a situation. You complain using at least two expressions and José answers. Then complain about something real from your week; José calms you down (or tells you <i>ya está bien</i>)."},
  "noticias": [
    ("Tu vecino pone música a las tres de la mañana.", {"it": "Il tuo vicino mette musica alle tre di notte.", "en": "Your neighbour plays music at three in the morning."}),
    ("Tu tren llega tarde todos los días.", {"it": "Il tuo treno arriva in ritardo ogni giorno.", "en": "Your train is late every day."}),
    ("Tu jefe te escribe correos el domingo.", {"it": "Il tuo capo ti scrive email la domenica.", "en": "Your boss sends you emails on Sundays."}),
    ("Llueve desde hace dos semanas.", {"it": "Piove da due settimane.", "en": "It's been raining for two weeks."}),
    ("Tu compañero de piso nunca friega los platos.", {"it": "Il tuo coinquilino non lava mai i piatti.", "en": "Your flatmate never does the dishes."}),
    ("El wifi no funciona otra vez.", {"it": "Il wifi non funziona di nuovo.", "en": "The wifi isn't working again."}),
    ("Tienes que hacer la declaración de la renta.", {"it": "Devi fare la dichiarazione dei redditi.", "en": "You have to do your tax return."}),
    ("Tu móvil se queda sin batería a mediodía.", {"it": "Il tuo cellulare si scarica a mezzogiorno.", "en": "Your phone runs out of battery by midday."}),
  ],
  "ejercicios": [
    ("elige", {"it": "Estoy harto ___ esperar.", "en": "Estoy harto ___ esperar."}, "de", ["de", "a"]),
    ("escribe", {"it": "Non ce la faccio più → No ___ más.", "en": "I can't take it any more → No ___ más."}, "aguanto", None),
    ("elige", {"it": "Mi fa impazzire → Me saca de ___.", "en": "It drives me mad → Me saca de ___."}, "quicio", ["quicio", "casa"]),
    ("elige", {"it": "«Es un palo» vuol dire…", "en": "«Es un palo» means…"},
     {"it": "È una scocciatura", "en": "It's a pain"}, {"it": ["È facilissimo", "È una scocciatura"], "en": ["It's really easy", "It's a pain"]}),
    ("escribe", {"it": "Adesso basta! → ¡Ya está ___!", "en": "That's enough! → ¡Ya está ___!"}, "bien", None),
    ("elige", {"it": "Sempre la stessa storia →", "en": "Same old story →"}, "Siempre igual.", ["Siempre igual.", "Siempre mismo."]),
    ("escribe", {"it": "Ne ho fin sopra i capelli → Estoy hasta las ___.", "en": "I've had it up to here → Estoy hasta las ___."}, "narices", None),
    ("elige", {"it": "Al tuo amico: vedrai che ti passa →", "en": "To your friend: you'll get over it →"}, "Ya se te pasará.", ["Ya se te pasará.", "Ya te pasarás."]),
  ],
  "seguir": ["expresiones-comunes", "modismos"],
},
{
  "id": "que-fuerte", "num": 455, "nivel": "A2–B1", "traducir": True, "temas": ["expresiones-comunes"],
  "titulo": {"es": "¡Qué fuerte! Sorpresa y cotilleo",
             "it": "¡Qué fuerte! Sorpresa e pettegolezzi",
             "en": "¡Qué fuerte! Surprise and gossip"},
  "sub": {"it": "Quando una notizia non te la aspetti: dire che non ci credi, quanto ti ha sorpreso, e far continuare il racconto.",
          "en": "When news takes you by surprise: saying you don't believe it, how shocked you are, and keeping the story going."},
  "escena_intro": {"it": "Lucía ha un pettegolezzo fresco su due colleghi. Javi non ci può credere.",
                   "en": "Lucía has some fresh gossip about two colleagues. Javi can't believe it."},
  "dialogo": [
    ("lucia", "Javi, ¿sabes lo de Marta y Pablo?", {"it": "Javi, sai di Marta e Pablo?", "en": "Javi, have you heard about Marta and Pablo?"}),
    ("javi", "No, ¿qué pasa?", {"it": "No, cosa succede?", "en": "No, what's going on?"}),
    ("lucia", "¡Que se casan! En marzo.", {"it": "Che si sposano! A marzo.", "en": "They're getting married! In March."}),
    ("javi", "¿En serio? ¡Si solo llevan tres meses juntos!", {"it": "Sul serio? Ma stanno insieme solo da tre mesi!", "en": "Seriously? They've only been together three months!"}),
    ("lucia", "Pues sí. Y hay más: se van a vivir a Australia.", {"it": "Eh sì. E non è finita: vanno a vivere in Australia.", "en": "Yep. And there's more: they're moving to Australia."}),
    ("javi", "¡Anda ya! No me lo creo.", {"it": "Ma va! Non ci credo.", "en": "Get away! I don't believe it."}),
    ("lucia", "Te lo juro. Me lo ha contado ella esta mañana.", {"it": "Te lo giuro. Me l'ha raccontato lei stamattina.", "en": "I swear. She told me herself this morning."}),
    ("javi", "¡Qué fuerte! Me he quedado de piedra.", {"it": "Pazzesco! Sono rimasto di sasso.", "en": "That's crazy! I'm stunned."}),
    ("lucia", "Y yo. Cuando me lo dijo, flipé.", {"it": "Anch'io. Quando me l'ha detto, sono rimasta a bocca aperta.", "en": "Me too. When she told me, I freaked out."}),
    ("javi", "No me lo puedo creer. ¿Y el trabajo?", {"it": "Non ci posso credere. E il lavoro?", "en": "I can't believe it. What about her job?"}),
    ("lucia", "Lo deja. Dice que quiere vivir cerca del mar.", {"it": "Lo lascia. Dice che vuole vivere vicino al mare.", "en": "She's quitting. She says she wants to live by the sea."}),
    ("javi", "Bueno… pues ¡qué envidia!", {"it": "Beh… allora che invidia!", "en": "Well… I'm so jealous!"}),
  ],
  "expresiones": [
    ({"it": "Non ci credo", "en": "I don't believe it"}, [
      ("¿En serio?", {"it": ("La più neutra: va bene con tutti.", "Sul serio? / Davvero?"),
                      "en": ("The most neutral: fine with anyone.", "Seriously? / Really?")}, ""),
      ("¡Anda ya!", {"it": ("Tra amici, quando pensi che l'altro scherzi.", "Ma va! / Ma dai!"),
                     "en": ("Among friends, when you think they're joking.", "Get away! / Come off it!")}, "es colo"),
      ("No me lo puedo creer.", {"it": ("Per una notizia enorme, bella o brutta.", "Non ci posso credere."),
                                 "en": ("For huge news, good or bad.", "I can't believe it.")}, ""),
    ]),
    ({"it": "Quanto ti ha sorpreso", "en": "How shocked you are"}, [
      ("¡Qué fuerte!", {"it": ("Non c'entra la forza: è «che roba!», spesso per una cosa scandalosa.", "Pazzesco! / Che roba!"),
                        "en": ("Nothing to do with strength: it's for something shocking.", "That's crazy! / Wow!")}, "es colo"),
      ("Me he quedado de piedra.", {"it": ("Quando la notizia ti lascia senza parole.", "Sono rimasto/a di sasso."),
                                    "en": ("When the news leaves you speechless.", "I'm stunned. / I was gobsmacked.")}, ""),
      ("¡Estoy flipando!", {"it": ("Dal verbo <i>flipar</i> (<i>flipé, estoy flipando</i>). Per una sorpresa forte.", "Sto sclerando! / Sono a bocca aperta!"),
                  "en": ("From the verb <i>flipar</i> (<i>flipé, estoy flipando</i>). For a big surprise.", "I'm freaking out! / I'm blown away!")}, "es colo"),
    ]),
    ({"it": "Per far continuare il racconto", "en": "Keeping the story going"}, [
      ("Te lo juro.", {"it": ("Chi racconta, per farsi credere.", "Te lo giuro."),
                       "en": ("The storyteller, to be believed.", "I swear.")}, ""),
      ("¡Qué envidia!", {"it": ("Invidia buona, per una cosa bella che succede a un altro.", "Che invidia!"),
                         "en": ("Friendly envy, for something nice happening to someone else.", "I'm so jealous!")}, ""),
    ]),
  ],
  "consejo": {"it": "Dopo la reazione, chiedi di più: <i>¿Y qué más? ¿Y cómo te has enterado?</i> Chi racconta un pettegolezzo vuole che tu faccia domande.",
              "en": "After you react, ask for more: <i>¿Y qué más? ¿Y cómo te has enterado?</i> Whoever's telling gossip wants you to ask questions."},
  "hablar_intro": {"it": "José ti racconta delle notizie sorprendenti, alcune vere e alcune false. Tu reagisci con due espressioni e poi dici se secondo te è vera. Poi tocca a te: racconta tre cose (una falsa) e José indovina.",
                   "en": "José tells you some surprising news, some true and some false. You react with two expressions and then say whether you think it's true. Then it's your turn: tell three things (one false) and José guesses."},
  "noticias": [
    ("Ayer vi a un actor famoso en el supermercado.", {"it": "Ieri ho visto un attore famoso al supermercato.", "en": "Yesterday I saw a famous actor at the supermarket."}),
    ("Mi abuela tiene ochenta y cinco años y se ha abierto TikTok.", {"it": "Mia nonna ha ottantacinque anni e si è aperta TikTok.", "en": "My grandmother is eighty-five and has opened a TikTok account."}),
    ("En Japón hay una isla llena de conejos.", {"it": "In Giappone c'è un'isola piena di conigli.", "en": "In Japan there's an island full of rabbits."}),
    ("He dejado el café.", {"it": "Ho smesso di bere caffè.", "en": "I've given up coffee."}),
    ("Mi vecino tiene un cerdo en casa.", {"it": "Il mio vicino ha un maiale in casa.", "en": "My neighbour keeps a pig at home."}),
    ("En España mucha gente cena a las diez de la noche.", {"it": "In Spagna molti cenano alle dieci di sera.", "en": "In Spain lots of people have dinner at ten at night."}),
    ("Mi hermano ha corrido una maratón sin entrenar.", {"it": "Mio fratello ha corso una maratona senza allenarsi.", "en": "My brother ran a marathon without training."}),
    ("El vecino del quinto se ha comprado un barco.", {"it": "Il vicino del quinto piano si è comprato una barca.", "en": "The neighbour on the fifth floor has bought a boat."}),
  ],
  "ejercicios": [
    ("elige", {"it": "Sul serio? →", "en": "Seriously? →"}, "¿En serio?", ["¿De serio?", "¿En serio?"]),
    ("escribe", {"it": "Non ci posso credere → No me lo puedo ___.", "en": "I can't believe it → No me lo puedo ___."}, "creer", None),
    ("elige", {"it": "«¡Qué fuerte!» vuol dire…", "en": "«¡Qué fuerte!» means…"},
     {"it": "Pazzesco!", "en": "That's crazy!"}, {"it": ["Che forza!", "Pazzesco!"], "en": ["How strong!", "That's crazy!"]}),
    ("escribe", {"it": "Sono rimasto di sasso → Me he quedado de ___.", "en": "I'm stunned → Me he quedado de ___."}, "piedra", None),
    ("elige", {"it": "Ma va! (non ci credo) →", "en": "Get away! (I don't believe it) →"}, "¡Anda ya!", ["¡Anda ya!", "¡Vaya ya!"]),
    ("elige", {"it": "Ieri, con la notizia, (yo) ___ (flipar).", "en": "Yesterday, with the news, (yo) ___ (flipar)."}, "flipé", ["flipé", "flipaba"]),
    ("escribe", {"it": "Te lo giuro → Te lo ___.", "en": "I swear → Te lo ___."}, "juro", None),
    ("elige", {"it": "Il tuo amico parte per le Maldive. Dici:", "en": "Your friend is off to the Maldives. You say:"}, "¡Qué envidia!", ["¡Qué envidia!", "¡Qué pena!"]),
  ],
  "seguir": ["expresiones-comunes", "modismos"],
},
{
  "id": "hacer-las-paces", "num": 515, "nivel": "B1–B2", "traducir": True, "temas": ["expresiones-comunes"],
  "titulo": {"es": "Hacer las paces: discutir y arreglarlo",
             "it": "Hacer las paces: litigare e fare pace",
             "en": "Hacer las paces: arguing and making up"},
  "sub": {"it": "Quando sale la tensione, quando chiedi scusa e quando si chiude il discorso. Tra coinquilini, ma vale per tutti.",
          "en": "When tension rises, when you apologise and when you put it behind you. Between flatmates, but it works for everyone."},
  "escena_intro": {"it": "Lucía e Javi dividono l'appartamento. Stasera ci sono di nuovo i piatti da lavare.",
                   "en": "Lucía and Javi share a flat. Tonight the dishes are piled up again."},
  "dialogo": [
    ("lucia", "Javi, ¿otra vez los platos sin fregar? Me pone de los nervios.", {"it": "Javi, di nuovo i piatti da lavare? Mi dà sui nervi.", "en": "Javi, the dishes not done again? It gets on my nerves."}),
    ("javi", "Oye, no te pongas así. Los friego luego.", {"it": "Ehi, non fare così. Li lavo dopo.", "en": "Hey, don't be like that. I'll do them later."}),
    ("lucia", "«Luego, luego»… Siempre dices lo mismo.", {"it": "«Dopo, dopo»… Dici sempre la stessa cosa.", "en": "«Later, later»… You always say that."}),
    ("javi", "¿Y tú? ¡Tienes tus cosas por todo el salón!", {"it": "E tu? Hai le tue cose in tutto il salotto!", "en": "And you? Your stuff is all over the living room!"}),
    ("lucia", "¡Eso no tiene nada que ver!", {"it": "Non c'entra niente!", "en": "That's got nothing to do with it!"}),
    ("javi", "(Más tarde) Lucía, ¿tienes un momento? Antes se me fue de las manos.", {"it": "(Più tardi) Lucía, hai un momento? Prima mi è sfuggita di mano.", "en": "(Later) Lucía, have you got a minute? Earlier it got out of hand."}),
    ("lucia", "Ya… A mí también. Perdona, no era mi intención gritarte.", {"it": "Già… Anche a me. Scusa, non era mia intenzione urlarti.", "en": "I know… Me too. Sorry, I didn't mean to shout at you."}),
    ("javi", "Nada, nada. Tienes razón con lo de los platos.", {"it": "Niente, niente. Hai ragione per i piatti.", "en": "No, no, it's fine. You're right about the dishes."}),
    ("lucia", "Y tú con lo del salón. ¿Hacemos las paces?", {"it": "E tu per il salotto. Facciamo pace?", "en": "And you're right about the living room. Shall we make up?"}),
    ("javi", "Venga. Borrón y cuenta nueva.", {"it": "Dai. Acqua passata.", "en": "Go on. Clean slate."}),
    ("lucia", "Pues tú friegas y yo recojo el salón.", {"it": "Allora tu lavi i piatti e io sistemo il salotto.", "en": "So you wash up and I tidy the living room."}),
    ("javi", "Trato hecho.", {"it": "Affare fatto.", "en": "Deal."}),
  ],
  "expresiones": [
    ({"it": "Quando sale la tensione", "en": "When tension rises"}, [
      ("Me pone de los nervios.", {"it": ("Per una cosa che ti irrita molto.", "Mi dà sui nervi."),
                                   "en": ("For something that really irritates you.", "It gets on my nerves.")}, ""),
      ("No te pongas así.", {"it": ("Per chiedere all'altro di calmarsi. Imperativo negativo: congiuntivo.", "Non fare così. / Non prenderla così."),
                             "en": ("To ask the other person to calm down. Negative command: subjunctive.", "Don't be like that.")}, ""),
      ("Eso no tiene nada que ver.", {"it": ("Quando l'altro cambia argomento per difendersi.", "Non c'entra niente."),
                                      "en": ("When the other person changes the subject to defend themselves.", "That's got nothing to do with it.")}, ""),
    ]),
    ({"it": "Per chiedere scusa", "en": "Apologising"}, [
      ("Se me fue de las manos.", {"it": ("Ammetti di aver esagerato, senza drammi.", "Mi è sfuggita di mano."),
                                   "en": ("Admitting you went too far, without drama.", "It got out of hand.")}, ""),
      ("No era mi intención.", {"it": ("Per dire che non volevi far male. Con infinito: <i>no era mi intención gritarte</i>.", "Non era mia intenzione."),
                                "en": ("To say you didn't mean any harm. With an infinitive: <i>no era mi intención gritarte</i>.", "I didn't mean to.")}, ""),
    ]),
    ({"it": "Per chiudere", "en": "Putting it behind you"}, [
      ("Hacer las paces", {"it": ("Plurale: <i>las paces</i>. <i>¿Hacemos las paces?</i>", "Fare pace."),
                           "en": ("Plural: <i>las paces</i>. <i>¿Hacemos las paces?</i>", "To make up.")}, ""),
      ("Borrón y cuenta nueva.", {"it": ("Si dimentica tutto e si riparte.", "Acqua passata. / Ripartiamo da zero."),
                                  "en": ("Forget it all and start again.", "Clean slate. / Let bygones be bygones.")}, ""),
      ("Trato hecho.", {"it": ("Per accettare un accordo.", "Affare fatto."),
                        "en": ("To accept an agreement.", "Deal.")}, ""),
    ]),
  ],
  "consejo": {"it": "Per chiedere scusa lo spagnolo usa molto il <i>se</i>: la colpa è delle cose. <i>Se me fue de las manos, se me olvidó, se me rompió.</i> Suona meno duro che <i>lo rompí</i>.",
              "en": "When apologising, Spanish uses <i>se</i> a lot, as if things did it on their own: <i>se me fue de las manos, se me olvidó, se me rompió.</i> It sounds softer than <i>lo rompí</i>."},
  "hablar_intro": {"it": "Gioco di ruolo: José è il tuo coinquilino. Scegliete una situazione, prima litigate (con le espressioni della tensione) e poi fate pace. Poi scambiatevi i ruoli.",
                   "en": "Role-play: José is your flatmate. Pick a situation, argue first (using the tension expressions) and then make up. Then swap roles."},
  "noticias": [
    ("Tu compañero de piso se ha comido tu yogur.", {"it": "Il tuo coinquilino ha mangiato il tuo yogurt.", "en": "Your flatmate has eaten your yoghurt."}),
    ("Pone la música alta cuando estudias.", {"it": "Mette la musica alta quando studi.", "en": "They play loud music when you're studying."}),
    ("Nunca baja la basura.", {"it": "Non porta mai giù la spazzatura.", "en": "They never take the rubbish out."}),
    ("Ha invitado a diez amigos sin avisar.", {"it": "Ha invitato dieci amici senza avvisare.", "en": "They've invited ten friends without telling you."}),
    ("Ha cogido tu cargador y no te lo devuelve.", {"it": "Ha preso il tuo caricabatterie e non te lo ridà.", "en": "They've taken your charger and won't give it back."}),
    ("Se ha duchado una hora y no queda agua caliente.", {"it": "Ha fatto una doccia di un'ora e non c'è più acqua calda.", "en": "They had an hour-long shower and there's no hot water left."}),
    ("Llega a las cuatro de la mañana y hace ruido.", {"it": "Torna alle quattro di notte e fa rumore.", "en": "They come home at four in the morning and make noise."}),
    ("Ha usado tu champú… y se lo ha acabado.", {"it": "Ha usato il tuo shampoo… e l'ha finito.", "en": "They've used your shampoo… and finished it."}),
  ],
  "ejercicios": [
    ("escribe", {"it": "Mi dà sui nervi → Me pone de los ___.", "en": "It gets on my nerves → Me pone de los ___."}, "nervios", None),
    ("elige", {"it": "Non fare così →", "en": "Don't be like that →"}, "No te pongas así.", ["No te pones así.", "No te pongas así."]),
    ("elige", {"it": "Mi è sfuggita di mano → Se me ___ de las manos.", "en": "It got out of hand → Se me ___ de las manos."}, "fue", ["fue", "fui"]),
    ("escribe", {"it": "Non era mia intenzione → No era mi ___.", "en": "I didn't mean to → No era mi ___."}, "intención|intencion", None),
    ("elige", {"it": "Fare pace →", "en": "To make up →"}, "hacer las paces", ["hacer la paz", "hacer las paces"]),
    ("elige", {"it": "Dimenticare tutto e ripartire:", "en": "Forget it all and start again:"}, "Borrón y cuenta nueva.", ["Borrón y cuenta nueva.", "Eso no tiene nada que ver."]),
    ("escribe", {"it": "Affare fatto! → ¡Trato ___!", "en": "Deal! → ¡Trato ___!"}, "hecho", None),
    ("elige", {"it": "Non c'entra niente →", "en": "That's got nothing to do with it →"}, "Eso no tiene nada que ver.", ["Eso no tiene nada que ver.", "Eso no tiene nada de ver."]),
  ],
  "seguir": ["expresiones-comunes", "modismos"],
},
{
  "id": "que-cara", "num": 615, "nivel": "B2", "traducir": False, "temas": ["modismos"],
  "titulo": {"es": "¡Qué cara! Hablar de un compañero",
             "it": "¡Qué cara! Parlare di un collega",
             "en": "¡Qué cara! Talking about a colleague"},
  "sub": {"it": "Modi di dire per descrivere com'è una persona e cosa combina. Molti assomigliano all'italiano; due no.",
          "en": "Idioms to describe what someone is like and what they get up to. Some have an English twin; two are traps."},
  "escena_intro": {"it": "Dopo una riunione, Javi è furioso con Rubén, un collega. Lucía lo ascolta. (B2: niente traduzioni; le parole che non capisci, chiedile a José.)",
                   "en": "After a meeting, Javi is furious with Rubén, a colleague. Lucía listens. (B2: no translations; ask José about any word you don't know.)"},
  "dialogo": [
    ("javi", "¿Has visto a Rubén en la reunión? ¡Qué cara tiene!", {}),
    ("lucia", "¿Qué ha hecho ahora?", {}),
    ("javi", "Ha presentado mi informe como si fuera suyo.", {}),
    ("lucia", "¡Será caradura! ¿Y no le has dicho nada?", {}),
    ("javi", "No, me quedé en blanco. Y como yo no tengo pelos en la lengua, me daba miedo pasarme.", {}),
    ("lucia", "Pues el jefe ya sabe cómo es. Hace un mes metió la pata con un cliente.", {}),
    ("javi", "Ya, pero siempre cae de pie.", {}),
    ("lucia", "Y encima se pasa el día dando la lata con que está agobiado.", {}),
    ("javi", "¿Agobiado? Si se pasa las reuniones en las nubes.", {}),
    ("lucia", "Mira, mañana le dices las cosas claras, con calma. Y tú, ponte las pilas con la presentación del viernes.", {}),
    ("javi", "¿Me estás tomando el pelo? ¡Si la tengo hecha desde el lunes!", {}),
    ("lucia", "Pues entonces, ¡a por él!", {}),
  ],
  "expresiones": [
    ({"it": "Com'è", "en": "What they're like"}, [
      ("Tener cara / ser un caradura", {"it": ("Chi fa cose sfacciate senza vergogna. Trappola: non è «avere una faccia».", "Avere la faccia tosta. / Essere uno sfacciato."),
                                        "en": ("Someone who does cheeky things shamelessly.", "To have a nerve. / To be cheeky.")}, ""),
      ("No tener pelos en la lengua", {"it": ("Chi dice quello che pensa. Uguale all'italiano!", "Non avere peli sulla lingua."),
                                       "en": ("Someone who says what they think.", "Not to mince your words.")}, ""),
      ("Estar en las nubes", {"it": ("Chi è distratto. Uguale all'italiano.", "Avere la testa tra le nuvole."),
                              "en": ("Someone who's distracted. Same as in English.", "To have your head in the clouds.")}, ""),
    ]),
    ({"it": "Cosa combina", "en": "What they get up to"}, [
      ("Meter la pata", {"it": ("Fare un errore che mette in imbarazzo.", "Fare una gaffe."),
                         "en": ("Making an embarrassing mistake.", "To put your foot in it.")}, ""),
      ("Dar la lata", {"it": ("Insistere fino a stancare.", "Rompere le scatole."),
                       "en": ("Going on and on until it's tiring.", "To pester. / To go on about it.")}, "colo"),
      ("Tomar el pelo", {"it": ("Trappola: non c'entrano i capelli.", "Prendere in giro."),
                         "en": ("Joking or tricking someone. A trap: nothing to do with hair.", "To pull someone's leg.")}, ""),
    ]),
    ({"it": "Come gli va", "en": "How things go for them"}, [
      ("Caer de pie", {"it": ("Uscire bene da una situazione difficile. Uguale all'italiano.", "Cadere in piedi."),
                       "en": ("Coming out of a tricky situation well. Same as in English.", "To land on your feet.")}, ""),
      ("Ponerse las pilas", {"it": ("Mettersi a lavorare sul serio (le pile sono le batterie).", "Darsi una mossa."),
                             "en": ("Getting down to work seriously (<i>pilas</i> are batteries).", "To get your act together.")}, "colo"),
    ]),
  ],
  "consejo": {"it": "Le due trappole per un italiano: <i>tomar el pelo</i> (prendere in giro, non tirare i capelli) e <i>tener cara</i> (faccia tosta, non «avere una faccia»).",
              "en": "The two traps: <i>tomar el pelo</i> (pull someone's leg, not their hair) and <i>meter la pata</i> (put your foot in it, but the Spanish «foot» is an animal's <i>pata</i>)."},
  "hablar_intro": {"it": "José descrive una persona o una situazione. Tu dici quale espressione ci va e racconti di qualcuno che conosci così (senza nomi). Poi descrivi tu una persona con due espressioni e José indovina di chi parli (o se è inventata).",
                   "en": "José describes a person or a situation. You say which expression fits and tell him about someone you know who's like that (no names). Then you describe someone using two expressions and José guesses (or whether they're made up)."},
  "noticias": [
    ("Siempre llega tarde y encima pide que le esperen.", {}),
    ("Le dice a su jefa exactamente lo que piensa.", {}),
    ("Le preguntó a su nueva novia por la boda de su ex.", {}),
    ("Te llama diez veces al día para pedirte favores.", {}),
    ("Le dijo a su hermano que le había tocado la lotería. Era mentira.", {}),
    ("Lo despidieron y a la semana encontró un trabajo mejor.", {}),
    ("En clase nunca sabe por qué página vamos.", {}),
    ("Faltan dos semanas para el examen y no ha abierto el libro.", {}),
  ],
  "ejercicios": [
    ("elige", {"it": "Fare una gaffe →", "en": "To put your foot in it →"}, "meter la pata", ["meter el pie", "meter la pata"]),
    ("escribe", {"it": "Faccia tosta → Rubén es un ___.", "en": "He's got a nerve → Rubén es un ___."}, "caradura", None),
    ("elige", {"it": "Prendere in giro →", "en": "To pull someone's leg →"}, "tomar el pelo", ["tomar el pelo", "tirar del pelo"]),
    ("escribe", {"it": "Dice quello che pensa: No tiene pelos en la ___.", "en": "Says what they think: No tiene pelos en la ___."}, "lengua", None),
    ("elige", {"it": "Darsi una mossa →", "en": "To get your act together →"}, "ponerse las pilas", ["ponerse las baterías", "ponerse las pilas"]),
    ("elige", {"it": "Rompere le scatole →", "en": "To pester →"}, "dar la lata", ["dar la lata", "dar la caja"]),
    ("escribe", {"it": "Distratto: Siempre está en las ___.", "en": "Distracted: Siempre está en las ___."}, "nubes", None),
    ("elige", {"it": "Ha perso il lavoro e dopo una settimana ne ha trovato uno migliore. Ha…", "en": "Lost their job and found a better one a week later. They've…"}, "caído de pie", ["caído de pie", "metido la pata"]),
  ],
  "seguir": ["modismos", "expresiones-comunes"],
},
]

# ─────────────────────────────── LA PÁGINA ───────────────────────────────
NOMBRES = {"expresiones-comunes": {"it": "Espressioni comuni", "en": "Common expressions"},
           "modismos": {"it": "Modi di dire", "en": "Idioms & sayings"},
           "subjuntivo": {"it": "Il congiuntivo", "en": "The subjunctive"}}


def a(s):  # para atributos
    return html.escape(s, quote=True)


def decir(es):
    """Lo que lee el altavoz: sin acotaciones «(Más tarde)» y sin barras (se leería «barra»)."""
    es = re.sub(r"^\([^)]*\)\s*", "", es)
    if " / " in es:
        es = ". ".join(x[:1].upper() + x[1:] for x in es.split(" / "))
    return es


def altavoz(es):
    return f'<button type="button" class="speak-btn" data-text="{a(decir(es))}"><i class="ti ti-volume"></i></button>'


def acot(es):
    m = re.match(r"^(\([^)]*\))\s*(.*)$", es)
    return f'<i style="color:var(--muted)">{html.escape(m.group(1))}</i> {html.escape(m.group(2))}' if m else html.escape(es)


def tarjeta(titulo, cuerpo, icono=""):
    ic = f'<i class="ti {icono}" aria-hidden="true"></i> ' if icono else ""
    return f'<div class="topic-card"><h4 style="font-size:19px;margin:0 0 10px">{ic}{titulo}</h4>{cuerpo}</div>'


def ejercicio(c, L, i, tipo, enun, resp, opciones):
    t = T[L]
    exid = f"{c['id']}-{i}"
    if isinstance(resp, dict):
        resp = resp[L]
    if isinstance(opciones, dict):
        opciones = opciones[L]
    if tipo == "elige":
        bot = "".join(f'<button class="option-btn" data-value="{a(o)}">{html.escape(o)}</button>' for o in opciones)
        cuerpo = f'<div class="exercise-options">{bot}</div>'
        kick = t["elige"]
    else:
        cuerpo = (f'<div class="exercise-row exercise-row-fill"><input type="text" class="exercise-input" '
                  f'placeholder="{t["resp"]}"><button class="exercise-check">{t["check"]}</button></div>')
        kick = t["escribe"]
    return (f'<div class="exercise-block" data-exid="{exid}" data-answer="{a(resp)}"><div class="exercise-kicker">'
            f'<span>{kick}</span><span class="exercise-done-badge"><i class="ti ti-check"></i> {t["hecho"]}</span></div>'
            f'<p class="exercise-prompt">{enun[L]}</p>{cuerpo}<p class="exercise-feedback"></p></div>')


def seccion(c, L):
    t = T[L]
    trad = c["traducir"]
    p = [f'<section class="grammar-section">',
         f'<span class="eyebrow">{t["leccion"]} · {c["nivel"]}</span>',
         f'<h3 style="font-size:23px;margin:6px 0 6px">{c["titulo"][L]}</h3>',
         f'<p class="subtitle" style="margin-bottom:4px">{c["sub"][L]}</p>']
    # 1. la escena
    lineas = []
    for quien, es, tr in c["dialogo"]:
        nom = "Lucía" if quien == "lucia" else "Javi"
        sub = f'<span class="esc-trad">{html.escape(tr[L])}</span>' if trad else ""
        lineas.append(f'<li class="esc-linea">{altavoz(es)}<span><span class="esc-quien esc-{quien}">{nom}</span> '
                      f'{acot(es)}{sub}</span></li>')
    p.append(tarjeta(f"1. {t['escena']}", f'<p class="subtitle" style="margin:0 0 6px">{c["escena_intro"][L]}</p>'
                     f'<ul class="esc-trans">{"".join(lineas)}</ul>'))
    # 2. las expresiones
    bloques = []
    for grupo, lista in c["expresiones"]:
        filas = []
        for es, d, marcas in lista:
            cuando, tr = d[L]
            et = [t[k] for k, m in (("solo_es", "es"), ("colo", "colo")) if m in marcas.split()]
            nota = f' <span style="color:var(--muted);font-size:14px">({", ".join(et)})</span>' if et else ""
            filas.append(f'<li class="esc-linea">{altavoz(es)}<span><b>{html.escape(es)}</b> '
                         f'<span style="color:var(--text-secondary)">= {tr}</span>{nota}'
                         f'<span class="esc-trad" style="font-style:normal">{cuando}</span></span></li>')
        bloques.append(f'<h5 style="font-family:var(--font-head);font-size:16px;margin:14px 0 2px">{grupo[L]}</h5>'
                       f'<ul class="esc-trans" style="padding-top:0;padding-bottom:0">{"".join(filas)}</ul>')
    tabla = "".join(bloques)
    tabla += f'<div class="tip-box"><i class="ti ti-bulb" aria-hidden="true"></i> {c["consejo"][L]}</div>'
    p.append(tarjeta(f"2. {t['expr']}", tabla))
    # 3. a hablar
    items = []
    for es, tr in c["noticias"]:
        sub = f'<span class="esc-trad">{html.escape(tr[L])}</span>' if trad else ""
        items.append(f'<li class="esc-linea"><span>{html.escape(es)}{sub}</span></li>')
    p.append(tarjeta(f"3. {t['hablar']}", f'<p class="subtitle" style="margin:0 0 6px">{c["hablar_intro"][L]}</p>'
                     f'<ul class="esc-trans">{"".join(items)}</ul>', "ti-message-circle-2"))
    # 4. para después
    ejs = "".join(ejercicio(c, L, i + 1, *e) for i, e in enumerate(c["ejercicios"]))
    p.append(tarjeta(f"4. {t['despues']}", ejs, "ti-pencil"))
    p.append(f'<div class="jn-racha" data-ir="ejercicios-{L}.html"></div>')
    links = "".join(f'<a class="topic-toc-item" href="{s}-{L}.html">{NOMBRES[s][L]}</a>' for s in c["seguir"])
    links += f'<a class="topic-toc-item" href="ejercicios-{L}.html?tema={c["seguir"][0]}">{t["ejercitate"]}</a>'
    p.append(f'<h4 style="font-family:var(--font-head);font-size:17px;margin:26px 0 10px">{t["seguir"]}</h4>'
             f'<div class="topic-toc-items">{links}</div>')
    p.append("</section>")
    return "\n".join(p)


def pagina(c, L):
    marco = (WEB / f"{MARCO}-{L}.html").read_text()
    titulo = re.sub(r"<[^>]+>", "", c["titulo"][L])
    out = re.sub(r"<title>[^<]*</title>", f"<title>{html.escape(titulo)} | Habla Español con José</title>", marco, count=1)
    out = out.replace(f'data-clase="{MARCO.removeprefix("clase-")}"', f'data-clase="{c["id"]}"', 1)
    out = re.sub(r'(<div class="breadcrumb">.*?/ [^/]+ / )[^<]*(</div>)',
                 lambda m: m.group(1) + html.escape(titulo) + m.group(2), out, count=1)
    ini, fin = out.index('<section class="grammar-section">'), out.index("</section>") + len("</section>")
    return out[:ini] + seccion(c, L) + out[fin:]


def main():
    for c in CLASES:
        for L in ("it", "en"):
            if any(L not in v for v in (c["sub"],)):
                continue
            (WEB / f"clase-{c['id']}-{L}.html").write_text(pagina(c, L))
            print("escrita", f"clase-{c['id']}-{L}.html")


if __name__ == "__main__":
    main()
