#!/usr/bin/env python3
"""Las páginas de teoría y «Escuchar» que se ven sin entrar (y que ve Google).

    python3 herramientas/abiertas.py          # pone al día páginas, robots.txt y sitemap.xml
    python3 herramientas/abiertas.py --mira   # solo dice si algo está desfasado

Por qué (José, 8 dic 2026: «abrir a Google, hazlo cuando y como quieras»): lo
que se paga son las clases con José, no la teoría. Abrir la teoría y los
diálogos de «Escuchar» da a Google cientos de páginas útiles para quien busca
«ser vs estar» o «subjuntivo spagnolo», y quien llega ve cómo es la web.
Sigue cerrado lo del alumno: «Mis clases», las clases, las lecturas (salvo la
de muestra), los ejercicios y el panel.

Qué hace en cada página de ABIERTAS (en sus tres idiomas, las que existan):
- `<meta name="jn-abierta">`: script.js no saca la puerta y pone la franja
  de visitante (enlace a la bienvenida).
- título y descripción pensados para búsquedas, canonical sin «.html»,
  `hreflang` a sus hermanas y la vista previa al compartir (Open Graph).
Todo va entre dos comentarios «abiertas»: se rehace entero cada vez.
- un `<h1>` (SEO, 12 dic 2026): en la teoría, el primer `<h2>` de la página
  pasa a `<h1>` (se ve igual: styles.css los trata igual). En «Escuchar», que
  se pinta con JavaScript, la lista de diálogos va escrita en el HTML dentro
  de `#esc-cont` (escucha.js la sustituye al cargar: es lo mismo que se ve),
  para que Google y las IAs que no ejecutan JavaScript lean la página.
Y en robots.txt y sitemap.xml, el bloque entre «abiertas» y «/abiertas».

Para abrir otra página: añadirla aquí (título en los tres idiomas) y pasar
este script; revisar.py avisa si se olvida.
"""
import html
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOM = "https://hablaconjose.com/"
MARCA = " | Habla Español con José"
LOCALE = {"es": "es_ES", "it": "it_IT", "en": "en_GB"}
INI, FIN = "<!-- abiertas: lo pone herramientas/abiertas.py -->", "<!-- /abiertas -->"

# base → títulos {es, it, en}; "d" (opcional) = descripciones si la página no
# tiene un primer párrafo que sirva.
ABIERTAS = {
    # «Escuchar»: diálogos con acentos y dictados
    "escucha": {
        "es": "Comprensión auditiva en español: diálogos con acentos de España y América (A1–C1)",
        "it": "Ascolto in spagnolo: dialoghi con accenti di Spagna e America Latina (A1–C1)",
        "en": "Spanish listening practice: dialogues with accents from Spain and Latin America (A1–C1)",
        "d": {
            "es": "Diálogos cortos grabados con voces nativas de Madrid, Sevilla, México, Argentina, Cuba, Colombia y más, con preguntas, transcripción y dictados del A1 al B2.",
            "it": "Brevi dialoghi registrati con voci native di Madrid, Siviglia, Messico, Argentina, Cuba, Colombia e altri paesi, con domande, trascrizione e dettati dall'A1 al B2.",
            "en": "Short dialogues recorded with native voices from Madrid, Seville, Mexico, Argentina, Cuba, Colombia and more, with questions, transcripts and dictations from A1 to B2.",
        },
    },
    # test de nivel (10 dic 2026): lleva a la lista de espera de los grupos
    "test-nivel": {
        "es": "Test de nivel de español gratis: 15 preguntas, del A1 al C1",
        "it": "Test di livello di spagnolo gratis: 15 domande, dall'A1 al C1",
        "en": "Free Spanish level test: 15 questions, A1 to C1",
        "d": {
            "es": "¿Qué nivel de español tengo? Test rápido de 15 preguntas, con gramática, lectura y audios con voces nativas de España. Sin registrarte y en unos 5 minutos.",
            "it": "Che livello di spagnolo ho? Test veloce di 15 domande, con grammatica, lettura e audio con voci native spagnole. Senza registrarti, in circa 5 minuti.",
            "en": "What's my level of Spanish? A quick 15-question test with grammar, reading and audio recorded by native speakers from Spain. No sign-up, about 5 minutes.",
        },
    },
    # verbos
    "ser-estar": {"es": "Ser y estar: diferencias, usos y ejemplos",
                  "it": "Ser e estar in spagnolo: la differenza spiegata per italiani",
                  "en": "Ser vs estar: the difference explained for English speakers"},
    "subjuntivo": {"es": "El subjuntivo en español: cuándo se usa y cómo se forma",
                   "it": "Il congiuntivo spagnolo: quando si usa (e dove cambia dall'italiano)",
                   "en": "The Spanish subjunctive explained for English speakers"},
    "indicativo": {"es": "El modo indicativo: los diez tiempos del español",
                   "it": "L'indicativo spagnolo: i tempi semplici e composti",
                   "en": "Spanish indicative tenses: simple and compound, with examples"},
    "imperativo": {"es": "El imperativo en español: formas y usos",
                   "it": "L'imperativo spagnolo: forme, negativo e pronomi",
                   "en": "The Spanish imperative: commands, negatives and pronouns"},
    "tiempos-verbales": {"es": "Qué tiempo verbal uso en español: el mapa de los tiempos",
                         "it": "Che tempo verbale uso in spagnolo: la mappa dei tempi",
                         "en": "Which Spanish tense do I use? A map of the verb tenses"},
    "conjugaciones": {"es": "Conjugación de verbos en español: todas las tablas",
                      "it": "Coniugazione dei verbi spagnoli: tutte le tabelle",
                      "en": "Spanish verb conjugation tables: every tense in one place"},
    "perifrasis": {"es": "Perífrasis verbales: ir a, acabar de, seguir + gerundio…",
                   "it": "Perifrasi verbali spagnole: ir a, acabar de, seguir + gerundio…",
                   "en": "Spanish verbal periphrases: ir a, acabar de, seguir + gerund…"},
    "formas-impersonales": {"es": "Infinitivo, gerundio y participio en español",
                            "it": "Infinito, gerundio e participio in spagnolo",
                            "en": "Spanish infinitive, gerund and past participle"},
    "haber-tener": {"es": "Haber y tener: diferencias y tiempos compuestos",
                    "it": "Haber e tener in spagnolo: perché non sono avere",
                    "en": "Haber vs tener and the Spanish compound tenses"},
    "verbos-reflexivos": {"es": "Verbos reflexivos en español: lista y ejemplos",
                          "it": "Verbi riflessivi spagnoli: lista ed esempi",
                          "en": "Spanish reflexive verbs: list and examples"},
    "especial-atencion-verbos": {
        "es": "Verbos que se confunden en español: pedir o preguntar, dejar, acordarse…",
        "it": "Verbi spagnoli che gli italiani confondono: pedir o preguntar, llevar o traer…",
        "en": "Spanish verbs English speakers mix up: gustar, pedir or preguntar, dejar…",
        "d": {
            "es": "Los verbos que más se confunden en español, uno a uno: pedir y preguntar, dejar y dejar de, recordar y acordarse, ir y venir, llevar y traer. Con ejemplos.",
            "it": "I verbi spagnoli che gli italiani confondono di più: ir e venir, llevar e traer, pedir e preguntar, dejar, acordarse. Spiegati con esempi.",
            "en": "The Spanish verbs English speakers mix up most: gustar, pedir and preguntar, dejar and dejar de, recordar and acordarse. Explained with examples.",
        },
    },
    # gramática
    "especial-atencion-gramatica": {
        "es": "Errores típicos de gramática en español: por y para, muy y mucho…",
        "it": "Errori tipici degli italiani in spagnolo: muy o mucho, «invece», «diventare»…",
        "en": "Common Spanish grammar mistakes: por vs para, adjective order and more",
        "d": {
            "es": "Los puntos de gramática que más fallan al hablar español: por y para, muy y mucho, cómo decir «en vez de» y otros, con ejemplos claros.",
            "it": "I punti di grammatica dove gli italiani sbagliano di più in spagnolo: muy o mucho, come si dice «invece» o «diventare», e altri, con esempi.",
            "en": "The grammar points English speakers get wrong most in Spanish: por vs para, no subject pronoun, adjective order and more, with clear examples.",
        },
    },
    "articulos": {"es": "Los artículos en español: el, la, un, una y lo",
                  "it": "Gli articoli in spagnolo: el, la, lo e le differenze con l'italiano",
                  "en": "Spanish articles: el, la, un, una (and when to leave them out)"},
    "genero-numero": {"es": "Género y número en español: masculino, femenino y plural",
                      "it": "Genere e numero in spagnolo: maschile, femminile e plurale",
                      "en": "Spanish gender and plurals: masculine, feminine and number"},
    "pronombres": {"es": "Pronombres en español: sujeto, objeto directo e indirecto",
                   "it": "I pronomi spagnoli: diretti, indiretti e combinati",
                   "en": "Spanish pronouns: direct, indirect and object pronouns explained"},
    "preposiciones": {"es": "Preposiciones en español: a, en, de, por, para…",
                      "it": "Le preposizioni spagnole: a, en, de, por, para…",
                      "en": "Spanish prepositions: a, en, de, por, para explained"},
    "conectores": {"es": "Conectores en español para hablar con fluidez",
                   "it": "Connettivi spagnoli per parlare in modo fluido",
                   "en": "Spanish connectors to sound more fluent"},
    "estilo-indirecto": {"es": "Estilo indirecto en español: cómo contar lo que dijo alguien",
                         "it": "Il discorso indiretto in spagnolo: regole ed esempi",
                         "en": "Reported speech in Spanish: rules and examples"},
    "falsos-amigos": {"it": "Falsi amici tra italiano e spagnolo: le parole che ingannano",
                      "en": "Spanish false friends for English speakers: the full list"},
    "fonetica": {"es": "Pronunciación del español: sonidos, letras y acentos",
                 "it": "Pronuncia spagnola: suoni, lettere e accenti",
                 "en": "Spanish pronunciation: sounds, letters and stress"},
    # vocabulario y situaciones
    "vocabulario": {"es": "Vocabulario de español por temas",
                    "it": "Vocabolario spagnolo per argomenti",
                    "en": "Spanish vocabulary by topic"},
    "expresiones-comunes": {"es": "Expresiones comunes en español que usan los nativos",
                            "it": "Espressioni comuni in spagnolo che usano i madrelingua",
                            "en": "Common Spanish expressions natives actually use"},
    "modismos": {"es": "Refranes y dichos populares en español",
                 "it": "Proverbi e modi di dire spagnoli",
                 "en": "Spanish sayings and proverbs, explained"},
    "casa": {"es": "Vocabulario de la casa en español",
             "it": "Vocabolario della casa in spagnolo",
             "en": "Spanish vocabulary for the house and home"},
    "clima": {"es": "Vocabulario del clima y las estaciones en español",
              "it": "Il tempo e le stagioni in spagnolo: vocabolario",
              "en": "Spanish weather and seasons vocabulary"},
    "temperatura": {"es": "Hace frío, tengo frío, está frío: hacer, tener y estar",
                    "it": "Hace frío, tengo frío, está frío: hacer, tener ed estar",
                    "en": "Hace frío, tengo frío, está frío: hot and cold in Spanish"},
    "comidas-bebidas": {"es": "Vocabulario de comidas y bebidas en español",
                        "it": "Cibi e bevande in spagnolo: vocabolario",
                        "en": "Spanish food and drink vocabulary"},
    "restaurante": {"es": "En el restaurante: frases en español para pedir y pagar",
                    "it": "Al ristorante in spagnolo: frasi per ordinare e pagare",
                    "en": "Spanish at the restaurant: phrases to order and pay"},
    "cuerpo-humano": {"es": "El cuerpo humano en español: partes y expresiones de salud",
                      "it": "Il corpo umano in spagnolo: parti ed espressioni di salute",
                      "en": "Body parts in Spanish and how to say what hurts"},
    "deportes": {"es": "Vocabulario de deportes en español: jugar, hacer y practicar",
                 "it": "Sport in spagnolo: vocabolario e jugar, hacer, practicar",
                 "en": "Sports in Spanish: vocabulary and jugar vs hacer"},
    "la-hora": {"es": "La hora en español: cómo preguntar y decir la hora",
                "it": "Dire l'ora in spagnolo: domande, risposte e differenze",
                "en": "Telling the time in Spanish"},
    "las-fechas": {"es": "Las fechas en español: cómo decirlas y escribirlas",
                   "it": "Le date in spagnolo: come dirle e scriverle",
                   "en": "Dates in Spanish: how to say and write them"},
    "moverse-ciudad": {"es": "Moverse por la ciudad en español: transporte e indicaciones",
                       "it": "Muoversi in città in spagnolo: mezzi e indicazioni",
                       "en": "Getting around a city in Spanish: transport and directions"},
    "viajes": {"es": "Vocabulario de viajes en español",
               "it": "Viaggiare in spagnolo: vocabolario e frasi utili",
               "en": "Spanish travel vocabulary and phrases"},
    "vida-cotidiana": {"es": "Vida cotidiana en español: rutina, horarios y actividades",
                       "it": "La vita quotidiana in spagnolo: routine e orari",
                       "en": "Daily routine in Spanish: vocabulary and phrases"},
    "trabajo": {"es": "Vocabulario del trabajo en español",
                "it": "Vocabolario del lavoro in spagnolo",
                "en": "Spanish work and office vocabulary"},
    "papeleo": {"es": "Papeleo y cita previa en España: palabras y frases",
                "it": "Burocrazia in Spagna: cita previa, NIE e frasi utili",
                "en": "Paperwork in Spain: cita previa, NIE and useful phrases"},
    # español en el trabajo
    "profesional": {"es": "Español en el trabajo: emails, teléfono y reuniones",
                    "it": "Spagnolo per il lavoro: email, telefono e riunioni",
                    "en": "Business Spanish: emails, phone calls and meetings"},
    "profesional-email": {"es": "El email profesional en español: saludos, cierres y fórmulas",
                          "it": "Email formale in spagnolo: saluti, chiusure e formule",
                          "en": "How to write a formal email in Spanish"},
    "profesional-emails-modelo": {"es": "Modelos de email de trabajo en español",
                                  "it": "Modelli di email di lavoro in spagnolo",
                                  "en": "Spanish work email templates"},
    "profesional-telefono": {"es": "Hablar por teléfono en el trabajo: frases en español",
                             "it": "Al telefono in spagnolo: frasi per il lavoro",
                             "en": "Phone calls in Spanish: phrases for work"},
    "profesional-reuniones": {"es": "Reuniones en español: frases para intervenir y discrepar",
                              "it": "Riunioni in spagnolo: frasi per intervenire e dissentire",
                              "en": "Meetings in Spanish: phrases to interrupt, agree and disagree"},
    "profesional-presentaciones": {"es": "Presentaciones en español: frases de transición",
                                   "it": "Presentazioni in spagnolo: frasi di transizione",
                                   "en": "Presentations in Spanish: transition phrases"},
    "profesional-videollamada": {"es": "Videollamadas en español: frases útiles",
                                 "it": "Videochiamate in spagnolo: frasi utili",
                                 "en": "Video calls in Spanish: useful phrases"},
    "profesional-chat": {"es": "Chat de trabajo en español: Teams y Slack sin meter la pata",
                         "it": "Chat di lavoro in spagnolo: Teams e Slack",
                         "en": "Work chat in Spanish: Teams and Slack phrases"},
    "profesional-cv": {"es": "El CV y la carta de presentación en español",
                       "it": "Il CV e la lettera di presentazione in spagnolo",
                       "en": "Your CV and cover letter in Spanish"},
    "profesional-entrevista": {"es": "La entrevista de trabajo en español: preguntas y respuestas",
                               "it": "Il colloquio di lavoro in spagnolo: domande e risposte",
                               "en": "Job interview in Spanish: questions and answers"},
    "profesional-registro": {"es": "Registro y tono en el español del trabajo",
                             "it": "Registro e tono nello spagnolo del lavoro",
                             "en": "Formal vs informal Spanish at work: register and tone"},
    "profesional-deletrear": {"es": "Deletrear en español: el email, el nombre y los números",
                              "it": "Fare lo spelling in spagnolo: email, nome e numeri",
                              "en": "Spelling in Spanish: your email, name and numbers"},
}


def paginas():
    """(base, idioma, archivo) de cada página abierta que existe."""
    for base, t in ABIERTAS.items():
        for L in ("es", "it", "en"):
            f = f"{base}-{L}.html"
            if L in t and os.path.exists(os.path.join(REPO, f)):
                yield base, L, f


def _texto(x):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", x))).strip()


def descripcion(base, L, s):
    d = ABIERTAS[base].get("d", {}).get(L)
    if not d:
        m = re.search(r"</h[12]>\s*(?:<[^p/][^>]*>\s*)*<p[^>]*>(.*?)</p>", s, re.S)
        d = _texto(m.group(1)) if m else ""
    if len(d) > 158:
        d = d[:155].rsplit(" ", 1)[0].rstrip(",;:—-– ") + "…"
    return d


def cabecera(base, L, s):
    titulo = ABIERTAS[base][L] + MARCA
    desc = descripcion(base, L, s)
    url = DOM + f"{base}-{L}"
    a = html.escape
    lineas = [INI, '<meta name="jn-abierta" content="1">',
              f'<link rel="canonical" href="{url}">',
              f'<meta name="description" content="{a(desc)}">']
    hermanas = [M for M in ("es", "it", "en") if M in ABIERTAS[base]
                and os.path.exists(os.path.join(REPO, f"{base}-{M}.html"))]
    if len(hermanas) > 1:
        for M in hermanas:
            lineas.append(f'<link rel="alternate" hreflang="{M}" href="{DOM}{base}-{M}">')
        xd = "en" if "en" in hermanas else hermanas[0]
        lineas.append(f'<link rel="alternate" hreflang="x-default" href="{DOM}{base}-{xd}">')
    lineas += ['<meta property="og:type" content="article">',
               '<meta property="og:site_name" content="Habla Español con José">',
               f'<meta property="og:title" content="{a(titulo)}">',
               f'<meta property="og:description" content="{a(desc)}">',
               f'<meta property="og:url" content="{url}">',
               f'<meta property="og:image" content="{DOM}compartir/bienvenida-{L}.jpg">',
               '<meta property="og:image:width" content="1200">',
               '<meta property="og:image:height" content="630">',
               f'<meta property="og:locale" content="{LOCALE[L]}">',
               '<meta name="twitter:card" content="summary_large_image">', FIN]
    return titulo, "\n".join(lineas)


ESC_INI, ESC_FIN = "<!-- escuchas: lo pone herramientas/abiertas.py -->", "<!-- /escuchas -->"
ESC_TXT = {
    "es": ("Diálogos", "Dictados del A1 al B2: escuchas una frase y la escribes."),
    "it": ("Dialoghi", "Dettati dall'A1 al B2: ascolti una frase e la scrivi."),
    "en": ("Dialogues", "Dictations from A1 to B2: listen to a sentence and write it down."),
}


def _js_json(js, nombre):
    import json
    m = re.search(r"window\." + nombre + r" = (.*?\n[\]}]);", js, re.S)
    return json.loads(m.group(1)) if m else None


def escuchas_html(L):
    """La lista de diálogos en HTML sencillo (lo mismo que pinta escucha.js)."""
    js = open(os.path.join(REPO, "escuchas.js"), encoding="utf-8").read()
    dial, acc = _js_json(js, "JN_ESCUCHAS") or [], _js_json(js, "JN_ACENTOS") or {}
    a = html.escape
    t = ABIERTAS["escucha"]
    filas = []
    for d in dial:
        lugar = acc.get(d.get("acento"), {}).get("nombre", {}).get(L, "")
        l0 = (d.get("lineas") or [{}])[0]
        frase = a(l0.get("es", ""))
        if L != "es" and l0.get(L):
            frase += " (" + a(l0[L]) + ")"
        filas.append(f'<li><a href="escucha-{L}.html?d={a(d["id"])}">{a(d["titulo"])}</a> · '
                     f'{a(d.get("nivel", ""))} · {a(lugar)}: «{frase}»</li>')
    h2, dict_txt = ESC_TXT[L]
    return (f'{ESC_INI}\n<h1>{a(t[L])}</h1>\n<p class="subtitle">{a(t["d"][L])}</p>\n'
            f'<h2>{h2}</h2>\n<ul>\n' + "\n".join(filas) + f'\n</ul>\n<p>{a(dict_txt)}</p>\n{ESC_FIN}')


def pon_h1(base, L, s):
    if base == "escucha":
        return re.sub(r'(<section class="grammar-section esc" id="esc-cont">).*?(</section>)',
                      lambda m: m.group(1) + "\n" + escuchas_html(L) + "\n" + m.group(2), s, count=1, flags=re.S)
    if base == "test-nivel":
        a = html.escape
        t = ABIERTAS[base]
        return re.sub(r'(<section class="grammar-section tn" id="tn-cont">).*?(</section>)',
                      lambda m: m.group(1) + f'<h1>{a(t[L])}</h1><p class="subtitle">{a(t["d"][L])}</p>' + m.group(2),
                      s, count=1, flags=re.S)
    if "<h1" in s:
        return s
    # el primer título de la página (h2; en «Especial atención», un h3)
    m = re.search(r'<section class="grammar-section">\s*(?:<(?!h[23])[^>]*>[^<]*(?:</[^>]+>)?\s*)*<(h[23])([^>]*)>(.*?)</\1>', s, re.S)
    if not m:
        return s
    return s[:m.start(1) - 1] + "<h1" + m.group(2) + ">" + m.group(3) + "</h1>" + s[m.end():]


def pon_pagina(base, L, f):
    ruta = os.path.join(REPO, f)
    s = open(ruta, encoding="utf-8").read()
    s2 = re.sub(re.escape(INI) + r".*?" + re.escape(FIN) + r"\n?", "", s, flags=re.S)
    titulo, bloque = cabecera(base, L, s2)
    s2 = re.sub(r"<title>.*?</title>", "<title>" + html.escape(titulo, quote=False) + "</title>", s2, count=1, flags=re.S)
    s2 = s2.replace("</title>\n", "</title>\n" + bloque + "\n", 1)
    s2 = pon_h1(base, L, s2)
    if s2 != s:
        open(ruta, "w", encoding="utf-8").write(s2)
        return True
    return False


def pon_bloque(ruta, nuevo, ini, fin):
    s = open(ruta, encoding="utf-8").read()
    s2 = re.sub(re.escape(ini) + r".*?" + re.escape(fin), ini + "\n" + nuevo + "\n" + fin, s, flags=re.S)
    if s2 != s:
        open(ruta, "w", encoding="utf-8").write(s2)
        return True
    return False


def robots():
    return "\n".join(f"Allow: /{f[:-5]}" for _, _, f in paginas())


def sitemap():
    return "\n".join(f"  <url><loc>{DOM}{f[:-5]}</loc></url>" for _, _, f in paginas())


def main():
    mira = "--mira" in sys.argv
    cambios = []
    if mira:
        import shutil, tempfile
        tmp = tempfile.mkdtemp()
        global REPO
        real = REPO
        for _, _, f in paginas():
            shutil.copy(os.path.join(real, f), tmp)
        for f in ("robots.txt", "sitemap.xml", "escuchas.js"):
            shutil.copy(os.path.join(real, f), tmp)
        REPO = tmp
    for base, L, f in paginas():
        if pon_pagina(base, L, f):
            cambios.append(f)
    if pon_bloque(os.path.join(REPO, "robots.txt"), robots(), "# abiertas", "# /abiertas"):
        cambios.append("robots.txt")
    if pon_bloque(os.path.join(REPO, "sitemap.xml"), sitemap(), "<!-- abiertas -->", "<!-- /abiertas -->"):
        cambios.append("sitemap.xml")
    if mira:
        if cambios:
            print("desfasadas: " + ", ".join(cambios[:8]) + (" …" if len(cambios) > 8 else ""))
            sys.exit(1)
        return
    print(("rehechas: " + str(len(cambios)) + " archivos") if cambios else "al día")


if __name__ == "__main__":
    main()
