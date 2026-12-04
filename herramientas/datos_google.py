#!/usr/bin/env python3
"""La ficha para Google (datos estructurados, schema.org) de las páginas abiertas.

    python3 herramientas/datos_google.py           # la pone al día en bienvenida.html y sobre-mi.html
    python3 herramientas/datos_google.py --mira    # solo dice si está al día

Por qué: Google lee la página, pero no sabe con seguridad qué es cada cosa.
Esta ficha se lo dice sin adivinar: hay un profesor (José), da clases de
español online, cuestan tanto (individual y en grupo), habla italiano e
inglés y está en TikTok, Instagram y YouTube. Con eso puede enseñar mejor
la página en los resultados. No se ve en la página: va en un
<script type="application/ld+json"> dentro del <head>.

Va en las páginas que ve cualquiera: la bienvenida (las clases y sus
precios) y «Sobre mí» (el profesor), cada una en sus tres idiomas. Las
españolas las pone este archivo; las de italiano e inglés las ponen
bienvenida_idiomas.py y sobre_mi_idiomas.py al sacarlas. revisar.py avisa
si alguna se ha quedado atrás.

Lo que NO lleva, a propósito: las estrellas de las reseñas. Las reseñas son
de Preply, y Google no quiere que una web se puntúe a sí misma con reseñas
que no se escribieron en ella (podría castigar la página).

Si cambia un precio o una red, se cambia aquí (y en la página, claro).
"""
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB = "https://hablaconjose.com"
REDES = ["https://www.tiktok.com/@hablaconjose",
         "https://www.instagram.com/hablaconjose/",
         "https://www.youtube.com/@hablaconjose"]

TXT = {
    "es": {
        "profe": "Profesor de español",
        "quien": "Profesor nativo de español. Da clases online por videollamada, a solas o en grupos "
                 "pequeños, con recursos para alumnos que hablan italiano o inglés.",
        "clases": "Clases de español online",
        "clases_desc": "Clases de español por videollamada con un profesor nativo, solo tú o en un grupo "
                       "pequeño, y una web que sale de tus clases: ejercicios, lecturas y teoría.",
        "indiv": "Clase individual (50 minutos)",
        "grupo": "Clase en grupo (1 hora, hasta 4 personas; precio por persona)",
    },
    "it": {
        "profe": "Insegnante di spagnolo",
        "quien": "Insegnante madrelingua di spagnolo. Fa lezioni online in videochiamata, da solo o in "
                 "piccoli gruppi, con materiale per studenti che parlano italiano o inglese.",
        "clases": "Lezioni di spagnolo online",
        "clases_desc": "Lezioni di spagnolo in videochiamata con un insegnante madrelingua, da solo o in un "
                       "piccolo gruppo, e un sito che nasce dalle tue lezioni: esercizi, letture e teoria.",
        "indiv": "Lezione individuale (50 minuti)",
        "grupo": "Lezione di gruppo (1 ora, fino a 4 persone; prezzo a persona)",
    },
    "en": {
        "profe": "Spanish teacher",
        "quien": "Native Spanish teacher. Online lessons by video call, one-to-one or in small groups, "
                 "with resources for students who speak Italian or English.",
        "clases": "Online Spanish lessons",
        "clases_desc": "Spanish lessons by video call with a native teacher, one-to-one or in a small group, "
                       "plus a website built from your lessons: exercises, readings and theory.",
        "indiv": "One-to-one lesson (50 minutes)",
        "grupo": "Group lesson (1 hour, up to 4 people; price per person)",
    },
}


def url(pag, l):
    return WEB + "/" + pag + ("" if l == "es" else "-" + l)


def ficha(l, pag):
    t = TXT[l]
    jose = {
        "@type": "Person",
        "@id": WEB + "/#jose",
        "name": "José",
        "jobTitle": t["profe"],
        "description": t["quien"],
        "image": WEB + "/profile.jpg",
        "url": url("sobre-mi", l),
        "knowsLanguage": ["es", "it", "en"],
        "sameAs": REDES,
    }
    web = {
        "@type": "WebSite",
        "@id": WEB + "/#web",
        "url": WEB + "/",
        "name": "Habla Español con José",
        "inLanguage": ["es", "it", "en"],
        "publisher": {"@id": WEB + "/#jose"},
    }
    if pag == "sobre-mi":
        grafo = [{
            "@type": "ProfilePage",
            "@id": url(pag, l) + "#pagina",
            "url": url(pag, l),
            "inLanguage": l,
            "isPartOf": {"@id": WEB + "/#web"},
            "mainEntity": {"@id": WEB + "/#jose"},
        }, jose, web]
    else:
        reserva = url("bienvenida", l) + "#reservar"
        grafo = [web, jose, {
            "@type": "Service",
            "@id": url(pag, l) + "#clases",
            "name": t["clases"],
            "description": t["clases_desc"],
            "serviceType": t["clases"],
            "url": url(pag, l),
            "inLanguage": l,
            "provider": {"@id": WEB + "/#jose"},
            "areaServed": "Worldwide",
            "availableChannel": {"@type": "ServiceChannel", "serviceUrl": url(pag, l),
                                 "availableLanguage": ["es", "it", "en"]},
            "offers": [
                {"@type": "Offer", "name": t["indiv"], "price": "18.00", "priceCurrency": "EUR",
                 "url": reserva},
                {"@type": "Offer", "name": t["indiv"], "price": "15.00", "priceCurrency": "GBP",
                 "url": reserva},
                {"@type": "Offer", "name": t["grupo"], "price": "14.50", "priceCurrency": "EUR",
                 "url": url(pag, l) + "#grupos"},
                {"@type": "Offer", "name": t["grupo"], "price": "12.00", "priceCurrency": "GBP",
                 "url": url(pag, l) + "#grupos"},
            ],
        }]
    datos = {"@context": "https://schema.org", "@graph": grafo}
    cuerpo = json.dumps(datos, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return '<script type="application/ld+json">\n' + cuerpo + "\n</script>"


BLOQUE = re.compile(r'<script type="application/ld\+json">.*?</script>', re.S)


def pon(s, l, pag):
    """Cambia la ficha de la página por la buena; si no tiene, la pone antes de </head>."""
    nueva = ficha(l, pag)
    if BLOQUE.search(s):
        return BLOQUE.sub(lambda m: nueva, s, count=1)
    return s.replace("</head>", nueva + "\n</head>", 1)


def main():
    mira = "--mira" in sys.argv
    viejas = []
    for pag in ("bienvenida", "sobre-mi"):
        ruta = os.path.join(REPO, pag + ".html")
        s = open(ruta, encoding="utf-8").read()
        nueva = pon(s, "es", pag)
        if nueva != s:
            viejas.append(pag + ".html")
            if not mira:
                open(ruta, "w", encoding="utf-8").write(nueva)
    if mira:
        print("desfasadas: " + ", ".join(viejas) if viejas else "al día")
        sys.exit(1 if viejas else 0)
    print("puesta en: " + ", ".join(viejas) if viejas else "ya estaba al día")


if __name__ == "__main__":
    main()
