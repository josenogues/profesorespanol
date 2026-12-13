# -*- coding: utf-8 -*-
"""El buscador de «Mis clases».

Se usa con el sitio servido en el 8947:
    python3 -m http.server 8947 --directory .   (en otra terminal)
    python3 herramientas/prueba_buscar_clases.py [--capturas DIR]

Los títulos de las clases no siempre le recuerdan al alumno qué vimos: tiene
que poder buscar por etiqueta, tema, tiempo verbal, fecha y por lo que hay
dentro de la clase o de su lectura. Aquí se mira en las tres pistas.
"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from firebase_falso import monta, hora
from playwright.sync_api import sync_playwright

CAPT = sys.argv[sys.argv.index('--capturas') + 1] if '--capturas' in sys.argv else None


def alumno(email, idioma, clases):
    return {"email": email, "nombre": "X", "idioma": idioma, "activo": True,
            "updatedAt": hora(-1), "clases": clases}


IT = [{"id": "essere-it", "fecha": "2026-09-15", "nota": ""},
      {"id": "desinenze-it", "fecha": "2026-10-06", "nota": ""},
      {"rapida": {"rid": "l1", "titulo": "Lectura", "lecturaDe": "desinenze-it", "temas": [], "extra": [], "deberes": ""},
       "fecha": "2026-10-13", "nota": ""},
      {"id": "motor", "fecha": "2026-11-03", "nota": ""},
      {"id": "si-tuviera", "fecha": "2026-11-24", "nota": ""},
      {"rapida": {"rid": "l2", "titulo": "Lectura", "lecturaDe": "si-tuviera", "temas": [], "extra": [], "deberes": ""},
       "fecha": "2026-11-25", "nota": ""},
      {"id": "cuando-llegues", "fecha": "2026-12-01", "nota": ""},
      {"rapida": {"rid": "r1", "titulo": "Clase libre", "temas": ["ser-estar"], "extra": ["conversación"],
                  "deberes": "Escribe cinco frases sobre tu ciudad."}, "fecha": "2026-12-04", "nota": ""}]
EN = [{"id": "presente", "fecha": "2026-10-01", "nota": ""},
      {"id": "to-be", "fecha": "2026-10-08", "nota": ""},
      {"id": "barca", "fecha": "2026-11-10", "nota": ""},
      {"rapida": {"rid": "l3", "titulo": "Lectura", "lecturaDe": "barca", "temas": [], "extra": [], "deberes": ""},
       "fecha": "2026-11-12", "nota": ""},
      {"id": "would", "fecha": "2026-11-20", "nota": ""},
      {"id": "por-para", "fecha": "2026-12-02", "nota": ""}]
ES = [{"id": "motor", "fecha": "2026-10-20", "nota": ""},
      {"id": "llamada", "fecha": "2026-11-17", "nota": ""},
      {"id": "cuando-llegues", "fecha": "2026-12-01", "nota": ""}]
DB = {"it@x.com": alumno("it@x.com", "it", IT), "en@x.com": alumno("en@x.com", "en", EN),
      "es@x.com": alumno("es@x.com", "es", ES)}

fallos = []


def ok(c, t):
    print(('   ok  ' if c else '  FALLO ') + t)
    if not c:
        fallos.append(t)


def visibles(pg):
    return pg.evaluate("[...document.querySelectorAll('#cl-lista .cl-row')].filter(r=>r.style.display!=='none')"
                       ".map(r=>r.querySelector('.cl-tit').innerText.trim())")


def busca(pg, q, espera=500):
    pg.fill('#cl-filtro', q)
    pg.wait_for_timeout(espera)
    return visibles(pg)


with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium')

    def abre(email, pista, movil=False, oscuro=False):
        ctx = b.new_context(**(p.devices['iPhone 13'] if movil else {'viewport': {'width': 1400, 'height': 1000}}))
        monta(ctx, DB)
        ctx.add_init_script(
            "localStorage.setItem('__falso_usuario','%s');localStorage.setItem('jn_access_granted','true');"
            "localStorage.setItem('jn_student_email','%s');localStorage.setItem('jn_track','%s');%s"
            % (email, email, pista, "localStorage.setItem('jn_theme','dark');" if oscuro else ""))
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto('http://localhost:8947/mis-clases-%s.html' % pista)
        pg.wait_for_timeout(2500)
        return pg, errs

    print('═══ italiano ═══')
    pg, errs = abre('it@x.com', 'it')
    todas = visibles(pg)
    ok(len(todas) == 6, 'sin buscar, sus seis filas: %s' % todas)
    ok(pg.locator('.cl-prueba').count() == 0, 'sin etiquetas sueltas debajo del buscador (José, 13 dic)')
    r = busca(pg, 'congiuntivo')
    ok(len(r) >= 1 and all(t in todas for t in r), '«congiuntivo» (tiempo verbal, en italiano): %s' % r)
    r = busca(pg, 'subjuntivo')
    ok(any('Cuando' in t for t in r), '«subjuntivo» (en español): %s' % r)
    r = busca(pg, 'ottobre')
    ok(sorted(r) == sorted(['Le desinenze dell’indicativo']), 'por mes: «ottobre» → %s' % r)
    r = busca(pg, '24/11')
    ok(r == ['Si tuviera dinero…'], 'por fecha corta: %s' % r)
    r = busca(pg, 'abuelo', 900)
    ok(r == ['Si tuviera dinero…'], 'por una palabra de la lectura (abuelo): %s' % r)
    trozo = pg.locator('.cl-row:visible .cl-donde').first
    ok(trozo.is_visible() and 'abuelo' in trozo.inner_text().lower(), 'y enseña el trozo: ' + trozo.inner_text())
    r = busca(pg, 'estaba comiendo')
    ok('Il motore comanda' in r, 'por una frase de dentro de la clase: %s' % r)
    r = busca(pg, 'ciudad')
    ok(len(r) == 1, 'por los deberes de una clase rápida: %s' % r)
    r = busca(pg, 'xyzzy')
    ok(r == [] and pg.locator('#cl-vacio').is_visible(), 'nada → aviso')
    pg.click('#cl-borrar')
    pg.wait_for_timeout(200)
    ok(len(visibles(pg)) == 6 and pg.input_value('#cl-filtro') == '', 'la cruz lo borra')
    chip = pg.locator('#cl-lista .cl-chip[data-etiqueta]').first
    et = chip.get_attribute('data-etiqueta')
    url = pg.url
    chip.click()
    pg.wait_for_timeout(300)
    ok(pg.url == url and pg.input_value('#cl-filtro') == et, 'tocar una etiqueta la busca (no abre la clase): ' + et)
    ok(not errs, 'sin errores de JS: %s' % errs)
    if CAPT:
        busca(pg, 'abuelo', 900)
        pg.screenshot(path=os.path.join(CAPT, '2-ordenador-texto-lectura.png'))
        busca(pg, '')
        pg.screenshot(path=os.path.join(CAPT, '1-ordenador-it.png'))
    pg.context.close()

    print('═══ inglés ═══')
    pg, errs = abre('en@x.com', 'en')
    r = busca(pg, 'Remontamos', 900)
    ok(len(r) == 1, 'la lectura del Barça por su título: %s' % r)
    r = busca(pg, 'conditional', 900)
    ok(len(r) >= 1, '«conditional»: %s' % r)
    r = busca(pg, 'a1')
    ok(len(r) >= 2, 'por nivel «A1»: %s' % r)
    r = busca(pg, 'december')
    ok(len(r) == 1, 'por mes en inglés: %s' % r)
    ok(not errs, 'sin errores de JS: %s' % errs)
    if CAPT:
        busca(pg, 'cuyo', 900)
        busca(pg, 'because')
        pg.screenshot(path=os.path.join(CAPT, '3-ordenador-en.png'))
    pg.context.close()

    print('═══ español ═══')
    pg, errs = abre('es@x.com', 'es')
    r = busca(pg, 'diciembre')
    ok(r == ['Cuando llegues'] or len(r) == 1, '«diciembre»: %s' % r)
    r = busca(pg, 'gerundio', 900)
    ok(len(r) >= 1, '«gerundio» (dentro): %s' % r)
    ok(not errs, 'sin errores de JS: %s' % errs)
    pg.context.close()

    if CAPT:
        pg, errs = abre('it@x.com', 'it', movil=True)
        pg.screenshot(path=os.path.join(CAPT, '4-movil-it.png'))
        busca(pg, 'congiuntivo', 900)
        pg.evaluate("scrollTo(0, document.getElementById('cl-filtro').getBoundingClientRect().top + scrollY - 70)")
        pg.screenshot(path=os.path.join(CAPT, '5-movil-congiuntivo.png'))
        pg.context.close()
        pg, errs = abre('it@x.com', 'it', movil=True, oscuro=True)
        busca(pg, 'tejado', 900)
        pg.evaluate("scrollTo(0, document.getElementById('cl-filtro').getBoundingClientRect().top + scrollY - 70)")
        pg.screenshot(path=os.path.join(CAPT, '6-movil-oscuro.png'))
        pg.context.close()
    b.close()

print('\n%d fallos' % len(fallos) if fallos else '\nTODO BIEN')
sys.exit(1 if fallos else 0)
