#!/usr/bin/env python3
"""Saca sobre-mi-it.html y sobre-mi-en.html de sobre-mi.html.

    python3 herramientas/sobre_mi_idiomas.py            # las escribe
    python3 herramientas/sobre_mi_idiomas.py --mira     # solo dice si están al día

Lo mismo que la bienvenida (ver bienvenida_idiomas.py): la página lleva los
tres idiomas dentro y cambia el texto al abrirse, pero Google solo veía la
española. Así cada idioma tiene su dirección, con su título, su descripción,
su ficha para Google y el texto ya escrito en su idioma.

La que se toca a mano es SIEMPRE sobre-mi.html; las otras dos salen de ella
y revisar.py las rehace solo. No tocarlas a mano: se pierde el cambio.
"""
import html
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bienvenida_idiomas import traduce  # noqa: E402
import datos_google  # noqa: E402

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FUENTE = os.path.join(REPO, "sobre-mi.html")

CABECERA = {
    "it": ("Chi sono: José, tutor di spagnolo madrelingua | Habla Español con José",
           "José, tutor di spagnolo madrelingua: lezioni online in videochiamata, da solo o in un "
           "piccolo gruppo, per studenti di tutto il mondo. Chi sono e cosa dicono i miei studenti."),
    "en": ("About me: José, native Spanish tutor from Spain | Habla Español con José",
           "José, native Spanish tutor from Spain: online lessons by video call, one-to-one or in a small group, "
           "for students all over the world. Who I am and what my students say."),
}
LOCALE = {"it": "it_IT", "en": "en_GB"}
FLECHAS = {"it": ("Precedente", "Successiva"), "en": ("Previous", "Next")}

AVISO = ("<!-- Sale de sobre-mi.html con herramientas/sobre_mi_idiomas.py "
         "(revisar.py la rehace): NO TOCAR A MANO, se pierde el cambio. -->\n")


def hace(l):
    s = open(FUENTE, encoding="utf-8").read()
    titulo, desc = CABECERA[l]

    def cambia(viejo, nuevo, cuantas=1):
        nonlocal s
        if s.count(viejo) != cuantas:
            raise SystemExit("sobre-mi.html: esperaba %d vez «%s» y hay %d"
                             % (cuantas, viejo[:60], s.count(viejo)))
        s = s.replace(viejo, nuevo)

    cambia("<!DOCTYPE html>\n", "<!DOCTYPE html>\n" + AVISO)
    cambia('<html lang="es"', '<html lang="%s"' % l)
    s = re.sub(r"<title>[^<]*</title>", "<title>%s</title>" % html.escape(titulo), s, count=1)
    s = re.sub(r'<meta name="description" content="[^"]*">',
               '<meta name="description" content="%s">' % html.escape(desc), s, count=1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">',
               '<meta property="og:description" content="%s">' % html.escape(desc), s, count=1)
    s = re.sub(r'<meta property="og:title" content="[^"]*">',
               '<meta property="og:title" content="%s">' % html.escape(titulo), s, count=1)
    cambia('<meta property="og:url" content="https://hablaconjose.com/sobre-mi">',
           '<meta property="og:url" content="https://hablaconjose.com/sobre-mi-%s">' % l)
    cambia('compartir/bienvenida-es.jpg', 'compartir/bienvenida-%s.jpg' % l)
    cambia('<meta property="og:locale" content="es_ES">',
           '<meta property="og:locale" content="%s">' % LOCALE[l])
    cambia('<link rel="canonical" href="https://hablaconjose.com/sobre-mi">',
           '<link rel="canonical" href="https://hablaconjose.com/sobre-mi-%s">' % l)
    s = datos_google.pon(s, l, "sobre-mi")
    # la presentación, ya en su idioma (con el español debajo, como al elegirlo)
    cambia('<p class="hero-bio hero-bio-%s" style="display:none">' % l,
           '<p class="hero-bio hero-bio-%s">' % l)
    cambia('<p class="hero-bio-translation" style="display:none">', '<p class="hero-bio-translation">')
    cambia('<p class="hero-bio hero-bio-es">', '<p class="hero-bio hero-bio-es" style="display:none">')
    # el nombre de los países de las banderas
    s = re.sub(r'(<img\b[^>]*?) alt="[^"]*" title="[^"]*"([^>]*\bdata-alt-%s="([^"]*)")' % l,
               lambda m: '%s alt="%s" title="%s"%s' % (m.group(1), m.group(3), m.group(3), m.group(2)), s)
    cambia('aria-label="Anterior"', 'aria-label="%s"' % FLECHAS[l][0])
    cambia('aria-label="Siguiente"', 'aria-label="%s"' % FLECHAS[l][1])
    # el pie lleva a este mismo «Sobre mí»
    s = s.replace('href="sobre-mi.html"', 'href="sobre-mi-%s.html"' % l)
    return traduce(s, l)


def main():
    mira = "--mira" in sys.argv
    viejas = []
    for l in CABECERA:
        ruta = os.path.join(REPO, "sobre-mi-%s.html" % l)
        nueva = hace(l)
        antes = open(ruta, encoding="utf-8").read() if os.path.exists(ruta) else None
        if antes == nueva:
            continue
        viejas.append(os.path.basename(ruta))
        if not mira:
            with open(ruta, "w", encoding="utf-8") as f:
                f.write(nueva)
    if mira:
        print("desfasadas: " + ", ".join(viejas) if viejas else "al día")
        sys.exit(1 if viejas else 0)
    print("rehechas: " + ", ".join(viejas) if viejas else "ya estaban al día")


if __name__ == "__main__":
    main()
