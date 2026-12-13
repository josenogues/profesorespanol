# -*- coding: utf-8 -*-
"""El repaso de una clase, de punta a punta.

Se usa con el sitio servido en el 8947:
    python3 -m http.server 8947 --directory .   (en otra terminal)
    python3 herramientas/prueba_repaso.py

José pulsa «Repaso» en una clase de la ficha del alumno, eso le pone otra
clase fechada, y el alumno la abre y hace una tanda de ejercicios sacada de
los temas de esa clase. Aquí se comprueban los tres tramos y, sobre todo,
que el repaso se acabe cuando el alumno toca otro modo del hub: si no, la
tanda seguiría saliendo del repaso y parecería que los botones no hacen nada.
"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from firebase_falso import monta, hora
from playwright.sync_api import sync_playwright
PROFE='ncjosemaria@gmail.com'
DB={"anna@x.com":{"email":"anna@x.com","nombre":"Anna","idioma":"it","activo":True,
     "updatedAt":hora(-1),
     "clases":[{"id":"presente","fecha":"2026-10-01","nota":""},
               {"id":"to-be","fecha":"2026-10-08","nota":""},
               # el repaso ya guardado: el Firestore falso no comparte memoria
               # entre pestañas, así que la parte de la alumna se siembra aquí
               {"rapida":{"rid":"r-prueba","titulo":"Repaso: El presente, y los que lo rompen",
                          "repasoDe":"presente","temas":[],"extra":[],"deberes":""},
                "fecha":"2026-11-02","nota":""},
               # un repaso de una clase que no tiene en la lista: va en fila propia
               {"rapida":{"rid":"r-suelto","titulo":"Repaso: Las cosas te gustan a ti",
                          "repasoDe":"gustar","temas":[],"extra":[],"deberes":""},
                "fecha":"2026-11-03","nota":""}]}}
fallos=[]
def ok(c,t):
    print(('   ok  ' if c else '  FALLO ')+t)
    if not c: fallos.append(t)

with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    ctx=b.new_context(viewport={'width':1400,'height':1000}); monta(ctx, DB)
    ctx.add_init_script("localStorage.setItem('__falso_usuario','%s');"
      "localStorage.setItem('jn_profe','true');" % PROFE)
    pg=ctx.new_page(); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
    print('═══ el panel ═══')
    pg.goto('http://localhost:8947/panel-profesor.html'); pg.wait_for_timeout(2500)
    pg.locator('tr', has_text='anna@x.com').first.click(); pg.wait_for_timeout(900)
    pg.locator('[data-fdver="dado"]').click(); pg.wait_for_timeout(300)
    filas=pg.locator('#ficha-lista .fi-row')
    ok(filas.count()==3, 'con «Lo dado», sus clases y el repaso suelto van cada uno en su fila de la clase (%d)' % filas.count())
    pres=pg.locator('#ficha-lista .fi-row[data-clase="presente"]')
    ok(pres.locator('.fi-hija.puesta').count()==1 and '2 nov' in pres.locator('.fi-hija.puesta').inner_text(),
       'el repaso ya puesto sale en verde dentro de su clase, con su fecha')
    ok(pres.locator('.fi-hija.puesta a').get_attribute('href')=='ejercicios-it.html?repaso=presente',
       'y se abre como lo ve ella')
    # ponerle los ejercicios de «To be»
    tobe=pg.locator('#ficha-lista .fi-row[data-clase="to-be"]')
    antes=len(pg.evaluate("window.__DB['anna@x.com'].clases"))
    tobe.locator('[data-pide="repaso"]').click(); pg.wait_for_timeout(300)
    ok(len(pg.evaluate("window.__DB['anna@x.com'].clases"))==antes, 'el + primero pregunta el día')
    tobe.locator('.fi-pide [data-repaso]').click(); pg.wait_for_timeout(1200)
    guard=pg.evaluate("window.__DB['anna@x.com'].clases")
    nueva=[c for c in guard if c.get('rapida',{}).get('repasoDe')=='to-be']
    ok(len(guard)==antes+1 and len(nueva)==1, 'el + guarda un repaso de esa clase')
    ok(bool(nueva and nueva[0].get('fecha')), 'con fecha puesta: '+repr(nueva and nueva[0].get('fecha')))
    ok(tobe.locator('.fi-hija.puesta').count()==1 and tobe.locator('[data-pide="repaso"]').count()==0,
       'y el botón pasa a verde, sin otro +')
    ok(not errs, 'sin errores de JS en el panel: %s' % errs)
    pg.close()

    print('\n═══ lo que ve la alumna ═══')
    pg2=ctx.new_page(); errs2=[]; pg2.on('pageerror', lambda e: errs2.append(str(e)))
    pg2.add_init_script("localStorage.setItem('__falso_usuario','anna@x.com');"
      "localStorage.setItem('jn_access_granted','true');"
      "localStorage.setItem('jn_student_email','anna@x.com');"
      "localStorage.setItem('jn_track','it');")
    pg2.goto('http://localhost:8947/mis-clases-it.html'); pg2.wait_for_timeout(2500)
    # el repaso no va en fila propia: es un botón a la derecha de su clase
    clase=pg2.locator('.cl-row', has_text='Il presente')
    ok(clase.count()==1, 'el repaso no sale como fila aparte de su clase')
    boton=clase.first.locator('.cl-hija')
    # la fecha ya no se ve en la pastilla (13 dic 2026), pero se lee en voz alta
    ok(boton.count()==1 and 'Ripasso' in boton.inner_text() and '2 nov' in (boton.get_attribute('aria-label') or ''),
       'sale como botón dentro de su clase, en su idioma y con su fecha: ' + boton.inner_text().replace('\n',' '))
    ok(boton.get_attribute('href')=='ejercicios-it.html?repaso=presente',
       'el botón abre el repaso: '+str(boton.get_attribute('href')))
    ok(pg2.locator('.cl-row', has_text='Ripasso: ').count()==0, 'y ningún título repite «Ripasso:»')
    # pulsar la fila, fuera del botón, sigue llevando a la clase
    clase.first.click(position={'x':300,'y':20}); pg2.wait_for_timeout(1200)
    ok('clase-presente-en.html' in pg2.url, 'la fila sigue llevando a la clase: '+pg2.url)
    pg2.go_back(); pg2.wait_for_timeout(2500)
    # el repaso de una clase que no está en su lista va en fila propia, con etiqueta
    fila=pg2.locator('.cl-suelta')
    ok(fila.count()==1 and 'ripasso' in fila.first.locator('.cl-tipo').inner_text().lower(),
       'un repaso sin su clase en la lista sale en fila propia, con la etiqueta «Ripasso»')
    fila.first.click(); pg2.wait_for_timeout(500)
    det=fila.first.locator('.cl-repaso')
    print('   dentro:', det.inner_text().replace('\n',' | ')[:200])
    ok('Teoria' not in det.inner_text() and 'Teoría' not in det.inner_text(),
       'dentro no hay bloques de teoría')
    href=det.locator('.cl-rep-boton').get_attribute('href')
    ok(href=='ejercicios-it.html?repaso=gustar', 'el botón abre el repaso: '+str(href))
    ok(not errs2, 'sin errores de JS: %s' % errs2)

    print('\n═══ la tanda ═══')
    pg3=ctx.new_page(); errs3=[]; pg3.on('pageerror', lambda e: errs3.append(str(e)))
    pg3.add_init_script("localStorage.setItem('jn_track','it');")
    pg3.goto('http://localhost:8947/ejercicios-it.html?repaso=presente'); pg3.wait_for_timeout(2500)
    n=pg3.locator('#ex-hub-container .exercise-block').count()
    ok(n>0, 'salen ejercicios: %d' % n)
    cab=pg3.locator('#ex-repaso')
    ok(cab.count()==1, 'con su cabecera')
    print('   cabecera:', cab.inner_text().replace('\n',' | ')[:160])
    ok(pg3.locator('#ex-mode-panel-tema .ex-category-grid').first.is_visible()==False,
       'sin el selector de materias')
    ok(pg3.locator('#ex-step2').is_visible()==False, 'y sin el de temas')
    # van de uno en uno, como «cinco minutos»
    vis="[...document.querySelectorAll('#ex-hub-container .exercise-block')].filter(b => b.offsetParent !== null).length"
    ok(pg3.evaluate(vis)==1 and pg3.locator('#ex-uno-label').inner_text().strip()=='1 / %d' % n,
       'se ve uno solo, y arriba dice 1 / %d' % n)
    ok(not pg3.locator('#ex-level-filter-step').is_visible() and not pg3.locator('#ex-hub-mix').is_visible(),
       'sin filtro de nivel ni mezcla al azar')
    # acierta el primero: pasa solo al segundo
    pg3.evaluate("""() => { const b = document.querySelector('#ex-hub-container .exercise-block.ex-actual');
      const a = (b.dataset.answer || '').split('|')[0];
      const op = [...b.querySelectorAll('.option-btn')].find(x => x.dataset.value.trim().toLowerCase() === a.trim().toLowerCase());
      if(op) op.click(); else if(b.querySelector('.exercise-input')){ b.querySelector('.exercise-input').value = a; b.querySelector('.exercise-check').click(); }
      else document.getElementById('ex-uno-saltar').click(); }""")
    pg3.wait_for_timeout(1300)
    ok(pg3.locator('#ex-uno-label').inner_text().strip()=='2 / %d' % n, 'acertar pasa al siguiente')
    for _ in range(n-1):
        pg3.locator('#ex-uno-saltar').click(); pg3.wait_for_timeout(100)
    fin=pg3.locator('.ex-uno-fin')
    ok(fin.count()==1 and 'Fatto!' in fin.inner_text(), 'al acabar sale el final: '+fin.inner_text().replace('\n',' | ')[:70])
    # otra tanda: tiene que seguir siendo del repaso
    pg3.locator('#ex-uno-otra').click(); pg3.wait_for_timeout(600)
    ok(pg3.locator('#ex-hub-container .exercise-block').count()>0 and pg3.locator('#ex-repaso').count()==1,
       '«otra tanda» sigue dando ejercicios del repaso')
    # si cambia de modo, el repaso se acaba de verdad
    pg3.locator('#ex-mode-back-tema').click(); pg3.wait_for_timeout(500)
    ok(pg3.locator('#ex-repaso').count()==0, 'al cambiar de modo desaparece la cabecera del repaso')
    pg3.locator('.ex-mode-card[data-mode="tema"]').click(); pg3.wait_for_timeout(400)
    ok(pg3.locator('#ex-mode-panel-tema .ex-category-grid').first.is_visible(),
       'y vuelven los selectores de materia')
    ok(pg3.locator('#ex-level-filter-step').is_visible() and pg3.locator('#ex-hub-mix').is_visible()
       and pg3.locator('#ex-uno-barra').count()==0, 'con el filtro de nivel y la mezcla otra vez en su sitio')
    # un id que no existe no debe romper nada
    pg4=ctx.new_page(); e4=[]; pg4.on('pageerror', lambda e: e4.append(str(e)))
    pg4.goto('http://localhost:8947/ejercicios-it.html?repaso=noexiste'); pg4.wait_for_timeout(1500)
    ok(pg4.locator('#ex-repaso').count()==0 and not e4,
       'un repaso de una clase que no existe se ignora sin romper nada')
    ok(not errs3, 'sin errores de JS: %s' % errs3)
    b.close()
print('\n'+('SIN ERRORES' if not fallos else 'FALLOS: %d' % len(fallos)))
sys.exit(1 if fallos else 0)
