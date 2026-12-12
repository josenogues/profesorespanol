# -*- coding: utf-8 -*-
"""La portada: saluda por el nombre y pone delante lo que toca.

    python3 herramientas/prueba_portada.py

  · saluda con el nombre de pila de la ficha, y a secas si no hay ficha;
  · enseña la próxima clase, en el idioma del alumno;
  · «cinco minutos» sale solo si ya ha dado alguna clase, y lleva a lo visto;
  · los botones del morado (entrar a clase, Mis clases, reservar), las filas de
    práctica, las materias de teoría y «Sobre mí» llevan a su sitio;
  · el día de la clase, «Entrar a clase» va en dorado;
  · en el móvil no se sale nada por los lados.
"""
import datetime
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from firebase_falso import monta
from playwright.sync_api import sync_playwright

B = os.environ.get("BASE", "http://127.0.0.1:8947")


def mas(d):
    return (datetime.date.today() + datetime.timedelta(days=d)).isoformat()


DB = {
    "anna@x.com": {"email": "anna@x.com", "nombre": "Anna Rossi", "activo": True, "clases": [
        {"id": "motor", "fecha": mas(-9), "nota": ""},
        {"rapida": {"rid": "r1", "titulo": "Por y para", "temas": ["por-para"]}, "fecha": mas(-3), "nota": ""},
        {"id": "cuando-llegues", "fecha": mas(9), "nota": ""},
        {"id": "si-tuviera", "fecha": mas(3), "nota": ""}]},
    # recién dada de alta: ni nombre, ni clases
    "nueva@x.com": {"email": "nueva@x.com", "activo": True, "clases": []},
    # con clase hoy
    "hoy@x.com": {"email": "hoy@x.com", "nombre": "Leo", "activo": True, "clases": [
        {"id": "motor", "fecha": mas(-7), "nota": ""}, {"id": "si-tuviera", "fecha": mas(0), "nota": ""}]},
}
err = []


def comprueba(cond, texto):
    if not cond:
        err.append(texto)
    print("   %s %s" % ("ok " if cond else "MAL", texto))


def abre(br, quien, pista, ancho=1200):
    c = br.new_context(viewport={"width": ancho, "height": 900})
    monta(c, json.loads(json.dumps(DB)))
    c.add_init_script("localStorage.setItem('__falso_usuario','%s');localStorage.setItem('jn_access_granted','true');"
                      "localStorage.setItem('jn_student_email','%s');localStorage.setItem('jn_track','%s');" % (quien, quien, pista))
    pg = c.new_page()
    pg.on("pageerror", lambda e: err.append("JS: %s" % e))
    pg.goto(B + "/index.html", wait_until="load")
    pg.wait_for_timeout(1300)
    return c, pg


with sync_playwright() as p:
    br = p.chromium.launch(executable_path="/opt/pw-browsers/chromium")

    print("\n═══ con su ficha ═══")
    c, pg = abre(br, "anna@x.com", "it")
    comprueba(pg.locator("#hola-saludo").inner_text().strip() == "¡Hola, Anna!", "saluda con el nombre de pila")
    prox = pg.locator("#hola-prox")
    comprueba(prox.is_visible() and "La tua prossima lezione:" in prox.inner_text() and "Si tuviera dinero" in prox.inner_text()
              and "Cuando llegues" not in prox.inner_text(), "enseña la próxima clase, que es la más cercana, y en italiano")
    comprueba("tra 3 giorni," in prox.inner_text(), "y dice cuánto falta («tra 3 giorni»)")
    comprueba(prox.locator("a").get_attribute("href") == "mis-clases-it.html", "y lleva a «Mis clases»")
    comprueba(pg.evaluate("document.documentElement.lang") == "it", "la página dice que está en italiano (lectores de pantalla)")
    comprueba(not pg.locator(".page-header .breadcrumb").is_visible(), "en el ordenador, sin ruta «Home» suelta")
    res = pg.locator("#hola-reservar")
    comprueba(res.is_visible() and "Prenota un'altra lezione" in res.inner_text() and "hola-btn-linea" in res.get_attribute("class"),
              "quien ya tiene clases ve «Reservar otra clase», en blanco")
    comprueba("hola-btn-linea" in pg.locator("#hola-entrar").get_attribute("class"), "sin clase hoy, «Entrar a clase» va en blanco")
    hoy = pg.locator("#hola-hoy")
    comprueba(hoy.is_visible() and hoy.get_attribute("href") == "ejercicios-it.html?hoy=t:por-para,motor",
              "«cinco minutos» lleva a lo ya visto, de lo último a lo más antiguo (%s)" % hoy.get_attribute("href"))
    comprueba(pg.evaluate("localStorage.getItem('jn_nombre')") == "Anna Rossi", "y recuerda el nombre para la próxima vez")
    # cambiar de idioma sin recargar
    pg.locator('.lang-track-btn[data-track="en"]').click()
    pg.wait_for_timeout(300)
    comprueba("Your next class:" in prox.inner_text() and "in 3 days," in prox.inner_text()
              and hoy.get_attribute("href").startswith("ejercicios-en.html"),
              "al pasar a inglés cambian la próxima clase y el enlace")
    comprueba(prox.locator("a").get_attribute("href") == "mis-clases-en.html" and pg.evaluate("document.documentElement.lang") == "en",
              "y también el enlace de la próxima clase y el idioma de la página")
    comprueba(pg.locator("#hola-saludo").inner_text().strip() == "¡Hola, Anna!", "y el saludo sigue en español")

    print("\n═══ adónde llevan las cosas ═══")
    hoy.click()
    pg.wait_for_load_state("load")
    pg.wait_for_timeout(700)
    comprueba("ejercicios-en.html" in pg.url and pg.locator("#ex-uno-label").inner_text().strip() == "1 / 6",
              "«cinco minutos» abre la tanda")
    for selector, destino, que in (('.hola-btn[data-base="mis-clases"]', "mis-clases-it.html", "el botón «Mis clases»"),
                                   ('.prac-fila[data-q="modo=curso"]', "ejercicios-it.html?modo=curso", "la fila «Cursos»"),
                                   ('.prac-fila[data-q="modo=tema"]', "ejercicios-it.html?modo=tema", "la fila «Por tema»"),
                                   ('.prac-fila[data-base="escucha"]', "escucha-it.html", "la fila «Escuchar»"),
                                   ('.bloque-teoria .prac-fila[data-base="vocabulario"]', "vocabulario-it.html", "la materia «Vocabulario»"),
                                   ('.bloque-teoria .prac-fila[data-base="profesional"]', "profesional-it.html", "«Español profesional»"),
                                   ("footer a[href^='sobre-mi']", "sobre-mi-it.html", "«Sobre mí» del pie (salta a la suya)")):
        pg.goto(B + "/index.html", wait_until="load")
        pg.wait_for_timeout(500)
        pg.locator(selector).click()
        pg.wait_for_load_state("load")
        comprueba(pg.url.endswith(destino), "%s lleva a %s" % (que, destino))
    pg.goto(B + "/index.html", wait_until="load")
    pg.wait_for_timeout(300)
    comprueba(pg.locator(".bloque-teoria .prac-fila").count() == 5 and pg.locator(".bloque-practica .prac-fila").count() == 5 and pg.locator(".inicio-pj").count() == 2,
              "están las cinco materias, cinco filas de práctica (con «cinco minutos») y Lucía y Javi")
    aula = pg.locator("#hola-entrar")
    comprueba(aula.get_attribute("href") == "https://meet.google.com/xhh-wujz-ywi" and aula.get_attribute("target") == "_blank",
              "y el botón de entrar en clase abre la sala en otra pestaña")
    # la segunda visita saluda con el nombre sin esperar a la ficha
    pg.goto(B + "/index.html", wait_until="domcontentloaded")
    comprueba(pg.locator("#hola-saludo").inner_text().strip() == "¡Hola, Anna!", "la segunda vez saluda por el nombre desde el primer momento")
    c.close()

    print("\n═══ sin nombre y sin clases ═══")
    c, pg = abre(br, "nueva@x.com", "es")
    comprueba(pg.locator("#hola-saludo").inner_text().strip() == "¡Hola!", "sin nombre en la ficha, saluda a secas")
    comprueba(pg.locator("#hola-hoy").get_attribute("href") is None and "Saldrá después" in pg.locator("#hola-hoy").inner_text(), "sin clases, «cinco minutos» está apagado y sin enlace")
    comprueba(pg.locator("#hola-prox").is_visible() and "Tu primera clase saldrá aquí" in pg.locator("#hola-prox").inner_text(),
              "pero se le dice que su primera clase saldrá ahí")
    res = pg.locator("#hola-reservar")
    comprueba(res.is_visible() and res.get_attribute("href") == "https://tidycal.com/hablaconjose" and "Reservar clase" in res.inner_text(),
              "y tiene «Reservar clase» a mano")
    comprueba("hola-btn-oro" in res.get_attribute("class"), "en dorado")
    comprueba(pg.locator("#hola-entrar").is_visible(), "sin quitarle «Entrar a clase», por si la primera es ya")
    comprueba(pg.locator('.hola-btn[data-base="mis-clases"]').is_visible(), "pero «Mis clases» está")
    comprueba(pg.locator(".bloque-practica .prac-fila").count() == 5, "y la práctica sigue con sus cinco filas")
    c.close()

    print("\n═══ el día de la clase ═══")
    c, pg = abre(br, "hoy@x.com", "en")
    comprueba("hola-btn-oro" in pg.locator("#hola-entrar").get_attribute("class"), "«Entrar a clase» va en dorado")
    comprueba("Book another class" in pg.locator("#hola-reservar").inner_text(), "y «Book another class», en inglés")
    c.close()

    print("\n═══ en el móvil ═══")
    for ancho in (390, 320):
        c, pg = abre(br, "anna@x.com", "it", ancho)
        comprueba(pg.evaluate("document.documentElement.scrollWidth <= innerWidth"), "a %d px nada se sale por los lados" % ancho)
        comprueba(pg.evaluate("document.getElementById('hola-saludo').getBoundingClientRect().top") < 330,
                  "a %d px el saludo está arriba, a la vista" % ancho)
        comprueba(pg.locator(".hola-globos span").nth(2).is_visible(), "a %d px se ven los tres globos" % ancho)
        c.close()
    br.close()

print("\n" + ("SIN ERRORES" if not err else "ERRORES:\n  " + "\n  ".join(err)))
sys.exit(1 if err else 0)
