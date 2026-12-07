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
  "id": "no-me-digas", "num": 305, "nivel": "A2", "traducir": True,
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
]

# ─────────────────────────────── LA PÁGINA ───────────────────────────────
NOMBRES = {"expresiones-comunes": {"it": "Espressioni comuni", "en": "Common expressions"},
           "modismos": {"it": "Modi di dire", "en": "Idioms & sayings"}}


def a(s):  # para atributos
    return html.escape(s, quote=True)


def altavoz(es):
    return f'<button type="button" class="speak-btn" data-text="{a(es)}"><i class="ti ti-volume"></i></button>'


def tarjeta(titulo, cuerpo, icono=""):
    ic = f'<i class="ti {icono}" aria-hidden="true"></i> ' if icono else ""
    return f'<div class="topic-card"><h4 style="font-size:19px;margin:0 0 10px">{ic}{titulo}</h4>{cuerpo}</div>'


def ejercicio(c, L, i, tipo, enun, resp, opciones):
    t = T[L]
    exid = f"{c['id']}-{i}"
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
                      f'{html.escape(es)}{sub}</span></li>')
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
