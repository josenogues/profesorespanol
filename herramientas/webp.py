#!/usr/bin/env python3
"""Hace la copia WebP de cada foto de la bienvenida (bienvenida/*.jpg).

    python3 herramientas/webp.py          # hace las que falten o estén atrasadas
    python3 herramientas/webp.py --mira   # solo dice si falta alguna

Por qué: la bienvenida es lo primero que ve quien llega de Google o de los
vídeos, muchas veces en el móvil. En WebP las mismas capturas pesan casi la
mitad (calidad 80: a la vista, iguales). La página pide la WebP y, si el
navegador es tan viejo que no la entiende, la JPG de al lado: por eso las
JPG se quedan (y las vistas previas al compartir, en compartir/, siguen en
JPG porque WhatsApp y compañía las prefieren así).

graba_recorrido.py lo llama al terminar; revisar.py avisa si falta alguna.
"""
import glob
import os
import sys

from PIL import Image

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CALIDAD = 80


def pendientes():
    for jpg in sorted(glob.glob(os.path.join(REPO, "bienvenida", "*.jpg"))):
        webp = jpg[:-4] + ".webp"
        if not os.path.exists(webp) or os.path.getmtime(webp) < os.path.getmtime(jpg):
            yield jpg, webp


def main():
    if "--mira" in sys.argv:
        faltan = [os.path.basename(w) for _, w in pendientes() if not os.path.exists(w)]
        print("faltan: " + ", ".join(faltan) if faltan else "al día")
        sys.exit(1 if faltan else 0)
    hechas = 0
    for jpg, webp in pendientes():
        Image.open(jpg).convert("RGB").save(webp, "WEBP", quality=CALIDAD, method=6)
        hechas += 1
    print("hechas: %d" % hechas if hechas else "ya estaban al día")


if __name__ == "__main__":
    main()
