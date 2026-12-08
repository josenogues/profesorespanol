# -*- coding: utf-8 -*-
"""Regenera el índice del buscador a partir de las páginas.

El buscador de la web no lee las páginas: lee este índice, que son archivos
aparte. Si se edita una página y no se vuelve a generar el índice, el
buscador sigue encontrando el texto viejo. Por eso esto vive en el repo y no
en el portátil de nadie.

El índice va partido en cuatro: search-index-es.js, -it.js y -en.js con las
páginas de cada pista, y search-index-comun.js con las que no son de ninguna
(portada, «Sobre mí», privacidad). Antes era un solo archivo de 450 KB con
las tres pistas, y un alumno italiano se bajaba también todo el texto en
español y en inglés para que luego el buscador se lo escondiera. Ahora se
baja el suyo y el común: menos de la mitad.

    python3 herramientas/indexar.py

Qué entra: todas las páginas menos las que llevan «noindex» (las clases y
«Mis clases», que son de cada alumno) y el panel del profesor.
"""
import glob
import html
import json
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# el panel es del profesor; la privacidad sí se busca, que para eso está
# la bienvenida es para quien todavía no es alumno: no sale en el buscador
FUERA = {"panel-profesor.html", "bienvenida.html", "bienvenida-it.html", "bienvenida-en.html",
         # las páginas escaparate son para quien llega de fuera: el alumno tiene la teoría
         "falsi-amici-spagnolo-it.html", "ser-or-estar-spanish-en.html", "spanish-false-friends-en.html",
         # «Sobre mí» ya está una vez (sobre-mi.html): las de it y en son la misma página para Google
         "sobre-mi-it.html", "sobre-mi-en.html"}

# el encabezado de la página —migas, botones de idioma, interruptor de tema—
# no es contenido: si entra, buscar «Italiano» devuelve las 173 páginas
BASURA = re.compile(r'<div class="page-header".*?</div>\s*</div>|'
                    r'<(script|style|svg|button|select)\b.*?</\1>|'
                    r'<aside\b.*?</aside>', re.S | re.I)


def limpia(trozo):
    trozo = BASURA.sub(" ", trozo)
    trozo = re.sub(r"<[^>]+>", " ", trozo)
    return re.sub(r"\s+", " ", html.unescape(trozo)).strip()


def titulo(s, cuerpo):
    for etiqueta in ("h2", "h1"):
        m = re.search(rf"<{etiqueta}[^>]*>(.*?)</{etiqueta}>", s, re.S)
        if m:
            t = limpia(m.group(1))
            if t:
                return t
    m = re.search(r"<title>(.*?)</title>", s, re.S)
    return limpia(m.group(1)).split(" | ")[0] if m else cuerpo[:40]


def entrada(ruta):
    s = open(ruta, encoding="utf-8").read()
    if re.search(r'<meta[^>]+name="robots"[^>]+noindex', s, re.I):
        return None
    m = re.search(r"<main\b[^>]*>(.*?)</main>", s, re.S | re.I)
    if not m:
        return None
    cuerpo = limpia(m.group(1))
    if len(cuerpo) < 40:
        return None
    return {"url": os.path.basename(ruta), "title": titulo(s, cuerpo), "text": cuerpo}


PARTES = ("comun", "es", "it", "en")


def parte_de(url):
    m = re.search(r"-(es|it|en)\.html$", url)
    return m.group(1) if m else "comun"


def ruta_parte(parte):
    return os.path.join(RAIZ, "search-index-%s.js" % parte)


# ── El texto de cada clase, para el buscador de «Mis clases» ─────────────
# Las clases llevan «noindex» (son de cada alumno) y no entran en el índice de
# arriba. Pero en «Mis clases» el alumno busca entre SUS clases, y los títulos
# no siempre le recuerdan qué vimos: tiene que poder buscar por lo que hay
# dentro («cuando llegues», «gerundio»…). Un archivo por pista, que
# mis-clases.js solo pide cuando el alumno toca el buscador.
def ruta_textos(pista):
    return os.path.join(RAIZ, "clases-texto-%s.js" % pista)


def textos_clases():
    cambiadas = []
    for pista in ("es", "it", "en"):
        textos = {}
        for ruta in sorted(glob.glob(os.path.join(RAIZ, "clase-*-%s.html" % pista))):
            s = open(ruta, encoding="utf-8").read()
            m = re.search(r"<main\b[^>]*>(.*?)</main>", s, re.S | re.I)
            if not m:
                continue
            base = os.path.basename(ruta)[:-len("-%s.html" % pista)]
            textos[base] = limpia(m.group(1))
        texto = ("(window.JN_TEXTO_CLASES = window.JN_TEXTO_CLASES || {}).%s = " % pista
                 + json.dumps(textos, ensure_ascii=False, sort_keys=True) + ";\n")
        destino = ruta_textos(pista)
        viejo = open(destino, encoding="utf-8").read() if os.path.exists(destino) else None
        if viejo != texto:
            with open(destino, "w", encoding="utf-8") as f:
                f.write(texto)
            cambiadas.append(os.path.basename(destino))
        print(f"{len(textos):4} clases → {os.path.basename(destino)}")
    return cambiadas


def main():
    entradas = []
    saltadas = []
    for ruta in sorted(glob.glob(os.path.join(RAIZ, "*.html"))):
        if os.path.basename(ruta) in FUERA:
            saltadas.append((os.path.basename(ruta), "excluida a mano"))
            continue
        e = entrada(ruta)
        if e:
            entradas.append(e)
        else:
            saltadas.append((os.path.basename(ruta), "noindex o sin contenido"))

    # Cada parte se apunta en window.JN_INDICE con su nombre: el buscador
    # carga las que le hacen falta y las junta. El ?v= con que se piden lo
    # pone herramientas/versiones.py, que es quien sabe la huella de cada una.
    cambiadas = []
    for parte in PARTES:
        suyas = [e for e in entradas if parte_de(e["url"]) == parte]
        texto = ("(window.JN_INDICE = window.JN_INDICE || {}).%s = " % parte
                 + json.dumps(suyas, ensure_ascii=False) + ";\n")
        destino = ruta_parte(parte)
        viejo = open(destino, encoding="utf-8").read() if os.path.exists(destino) else None
        if viejo != texto:
            with open(destino, "w", encoding="utf-8") as f:
                f.write(texto)
            cambiadas.append(os.path.basename(destino))
        print(f"{len(suyas):4} páginas → {os.path.basename(destino)}")

    cambiadas += textos_clases()
    if cambiadas:
        print("Han cambiado: " + ", ".join(cambiadas)
              + " — pasa herramientas/versiones.py para que se pidan los nuevos.")
    print(f"{len(entradas)} páginas indexadas en total")
    print(f"{len(saltadas)} fuera del índice:")
    for n, por in saltadas:
        print(f"   {n:34} {por}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
