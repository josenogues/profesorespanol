# -*- coding: utf-8 -*-
"""Entrar con enlace por correo, y que siga funcionando con las reglas cerradas.

Se usa con el sitio servido en el 8947:
    python3 -m http.server 8947 --directory .   (en otra terminal)
    python3 herramientas/prueba_entrada.py

Comprueba lo mismo dos veces: con los permisos de Firestore abiertos (como
están hoy) y cerrados (como quedarán al publicar firestore.rules). Lo segundo
es lo que importa: que cerrar los permisos no deja a nadie fuera."""
import sys, json
sys.path.insert(0, '/home/user/profesorespanol/herramientas')
from firebase_falso import monta, hora, ENLACE_FALSO, ENLACE_GASTADO
from playwright.sync_api import sync_playwright

B = "http://localhost:8947"
PROF = "ncjosemaria@gmail.com"
err = []

DB = {
  "anna@x.com": {"email": "anna@x.com", "nombre": "Anna", "activo": True,
                 "updatedAt": hora(-1), "exerciseCount": 12,
                 "clases": [{"id": "motor", "fecha": "2026-10-25", "nota": ""}]},
  "baja@x.com": {"email": "baja@x.com", "nombre": "Marta", "activo": False},
  # de baja, pero José le ha dejado el acceso para que acabe lo que tenía
  "bajaentra@x.com": {"email": "bajaentra@x.com", "nombre": "Dídac",
                      "activo": False, "acceso": True},
  # de alta, pero con el acceso cortado a propósito
  "altafuera@x.com": {"email": "altafuera@x.com", "nombre": "Olga",
                      "activo": True, "acceso": False},
  PROF: {"email": PROF, "nombre": "Yo", "activo": True, "updatedAt": hora(0)}
}

PAG = "/clase-motor-es.html"


def nuevo(br, reglas, track="es", ancho=1200, navegador=None):
    """track=None es un alumno nuevo de verdad: no ha elegido recorrido.

    `navegador` es el idioma del suyo (en-GB, it-IT...), que es lo que se mira
    cuando no ha elegido nada."""
    opts = {"viewport": {"width": ancho, "height": 900}}
    if navegador:
        opts["locale"] = navegador
    c = br.new_context(**opts)
    monta(c, json.loads(json.dumps(DB)), reglas=reglas, profesor=PROF)
    if track:
        c.add_init_script("localStorage.setItem('jn_track','%s');" % track)
    return c


def entra(pg, email, pag=PAG):
    """Todo el camino: pedir el enlace y volver por él.

    El panel tiene su propia ventanita, con otros ids que la de los alumnos."""
    es_panel = "panel" in pag
    caja = "#panel-gate-box, .panel-gate-box" if es_panel else ".access-gate-modal"
    campo = "#panel-gate-input" if es_panel else ".access-gate-input"
    boton = "#panel-gate-btn" if es_panel else ".access-gate-btn"
    pg.goto(B + pag, wait_until="domcontentloaded")
    pg.wait_for_timeout(900)
    pg.fill(campo, email)
    pg.click(boton)
    pg.wait_for_timeout(700)
    aviso = pg.locator(caja).inner_text()
    enlaces = pg.evaluate("globalThis.__ENLACES || []")
    if not enlaces:
        err.append("no se ha mandado ningún enlace a " + email)
        return aviso
    # el enlace del correo: la misma página con el código pegado
    pg.goto(B + pag + ENLACE_FALSO, wait_until="domcontentloaded")
    pg.wait_for_timeout(1800)
    return aviso


with sync_playwright() as p:
    br = p.chromium.launch(executable_path="/opt/pw-browsers/chromium")

    for reglas in (False, True):
        etiqueta = "reglas cerradas" if reglas else "reglas abiertas"
        print("\n═══ %s ═══" % etiqueta)

        # ── 1. un alumno entra ──
        c = nuevo(br, reglas)
        pg = c.new_page(); pg.on("pageerror", lambda e: err.append("JS: %s" % e))
        aviso = entra(pg, "Anna@X.com")
        dentro = not pg.locator(".access-gate-overlay").count()
        print("1 · alumno:", "entra" if dentro else "NO entra")
        print("   el aviso decía:", " / ".join(aviso.split("\n")[1:3]))
        if "Mira tu correo" not in aviso:
            err.append("%s: no avisa de que mire el correo" % etiqueta)
        if not dentro:
            err.append("%s: un alumno con ficha no entra" % etiqueta)
        # el código no se queda en la barra de direcciones
        if "oobCode" in pg.url:
            err.append("%s: el código del enlace se queda en la URL" % etiqueta)
        print("   url tras entrar:", pg.url.rsplit("/", 1)[1])
        # y sigue dentro al recargar
        pg.goto(B + "/mis-clases-es.html", wait_until="domcontentloaded"); pg.wait_for_timeout(1700)
        if pg.locator(".access-gate-overlay").count():
            err.append("%s: al cambiar de página le vuelve a salir la puerta" % etiqueta)
        print("   otra página:", "sigue dentro" if not pg.locator(".access-gate-overlay").count() else "LE ECHA")
        # y puede escribir su progreso
        pg.evaluate("window.jnCloudSetFields('anna@x.com',{exerciseCount:99})")
        pg.wait_for_timeout(900)
        n = pg.evaluate("globalThis.__DB['anna@x.com'].exerciseCount")
        print("   guarda su progreso:", n)
        if n != 99:
            err.append("%s: un alumno no puede guardar su propio progreso" % etiqueta)
        # pero NO la ficha de otro
        otro = pg.evaluate("""window.jnCloudSetFields('baja@x.com',{nombre:'hackeado'})
                              .then(()=> 'ESCRIBIÓ', e => 'denegado')""")
        print("   escribir en la ficha de otro:", otro)
        if reglas and otro != "denegado":
            err.append("con reglas cerradas, un alumno puede escribir en fichas ajenas")
        c.close()

        # ── 2. un email que no es de alumno ──
        c = nuevo(br, reglas)
        pg = c.new_page(); pg.on("pageerror", lambda e: err.append("JS: %s" % e))
        entra(pg, "cualquiera@x.com")
        msg = pg.locator(".access-gate-error").inner_text().strip() if pg.locator(".access-gate-overlay").count() else ""
        print("2 · sin ficha:", msg[:52] or "¡HA ENTRADO!")
        if not pg.locator(".access-gate-overlay").count():
            err.append("%s: ha entrado alguien sin ficha" % etiqueta)
        c.close()

        # ── 3. dado de baja ──
        c = nuevo(br, reglas)
        pg = c.new_page(); pg.on("pageerror", lambda e: err.append("JS: %s" % e))
        entra(pg, "baja@x.com")
        print("3 · dado de baja:", "fuera" if pg.locator(".access-gate-overlay").count() else "¡HA ENTRADO!")
        if not pg.locator(".access-gate-overlay").count():
            err.append("%s: entra alguien dado de baja" % etiqueta)
        c.close()

        # ── 3bis. estar de alta y poder entrar son dos cosas distintas ──
        # Hay quien se da de baja y sigue viendo la web un tiempo, y quien
        # está de alta y se queda fuera. Lo decide el campo «acceso», que
        # manda sobre «activo».
        for email, quien, debe_entrar in (("bajaentra@x.com", "de baja con acceso", True),
                                          ("altafuera@x.com", "de alta sin acceso", False)):
            c = nuevo(br, reglas)
            pg = c.new_page(); pg.on("pageerror", lambda e: err.append("JS: %s" % e))
            entra(pg, email)
            dentro = not pg.locator(".access-gate-overlay").count()
            print("3b· %-20s %s" % (quien, "entra" if dentro else "fuera"))
            if dentro != debe_entrar:
                err.append("%s: %s %s" % (etiqueta, quien,
                           "no entra y debería" if debe_entrar else "entra y no debería"))
            c.close()

        # ── 4. el panel ──
        c = nuevo(br, reglas)
        pg = c.new_page(); pg.on("pageerror", lambda e: err.append("[panel] JS: %s" % e))
        entra(pg, PROF, "/panel-profesor.html")
        pg.wait_for_timeout(1500)
        abierto = pg.locator("#panel-content").is_visible()
        filas = pg.locator("tbody tr.al-fila").count()
        print("4 · panel con el email del profesor:", "abre" if abierto else "NO abre",
              "| alumnos en la tabla:", filas)
        if not abierto: err.append("%s: el panel no abre para el profesor" % etiqueta)
        if filas < 2: err.append("%s: el panel no lee los alumnos (%d filas)" % (etiqueta, filas))
        c.close()

        # ── 5. el panel con el email de un alumno ──
        c = nuevo(br, reglas)
        pg = c.new_page(); pg.on("pageerror", lambda e: err.append("[panel2] JS: %s" % e))
        entra(pg, "anna@x.com", "/panel-profesor.html")
        pg.wait_for_timeout(1200)
        abierto = pg.locator("#panel-content").is_visible()
        texto = pg.locator("#panel-gate-texto").inner_text().strip()
        print("5 · panel con email de alumna:", "¡ABRE!" if abierto else "no abre")
        print("   dice:", texto[:62])
        if abierto: err.append("%s: el panel abre con el email de una alumna" % etiqueta)
        c.close()

    # ── 6. sin Firebase: al que ya estaba dentro no se le echa ──
    print("\n═══ sin Firebase ═══")
    c = nuevo(br, True)
    pg = c.new_page(); pg.on("pageerror", lambda e: err.append("JS: %s" % e))
    entra(pg, "anna@x.com")
    c2 = br.new_context(viewport={"width": 1200, "height": 900})
    monta(c2, json.loads(json.dumps(DB)), reglas=True, profesor=PROF)
    c2.route("**gstatic.com/firebasejs/**", lambda x: x.abort())
    c2.add_init_script("localStorage.setItem('jn_access_granted','true');"
                       "localStorage.setItem('jn_student_email','anna@x.com');")
    pg2 = c2.new_page()
    pg2.goto(B + PAG, wait_until="domcontentloaded")
    pg2.wait_for_timeout(12000)
    sigue = not pg2.locator(".access-gate-overlay").count()
    print("6 · estaba dentro y Firebase cae:", "sigue dentro" if sigue else "LE ECHA")
    if not sigue: err.append("un fallo de Firebase echa a quien ya estaba dentro")
    c2.close(); c.close()

    # ── 7. sin Firebase y de nuevas: no se le deja pasar ──
    c = br.new_context(viewport={"width": 1200, "height": 900})
    monta(c, json.loads(json.dumps(DB)), reglas=True, profesor=PROF)
    c.route("**gstatic.com/firebasejs/**", lambda x: x.abort())
    pg = c.new_page()
    pg.goto(B + PAG, wait_until="domcontentloaded")
    pg.wait_for_timeout(12000)
    msg = pg.locator(".access-gate-error").inner_text().strip()
    print("7 · de nuevas y sin Firebase:", msg[:58] or "(sin aviso)")
    if not pg.locator(".access-gate-overlay").count():
        err.append("sin Firebase y de nuevas, ha entrado igual")
    c.close()

    # ── 8. la puerta en los tres idiomas ──
    print("\n═══ idiomas ═══")
    for track, trozo in (("es", "Escribe el email"), ("it", "Scrivi l’email"), ("en", "Enter the email")):
        c = nuevo(br, True, track=track)
        pg = c.new_page()
        pg.goto(B + PAG, wait_until="domcontentloaded"); pg.wait_for_timeout(900)
        txt = pg.locator(".access-gate-modal").inner_text()
        ok = trozo in txt
        print("   %s: %s" % (track, txt.split("\n")[1][:46]))
        if not ok: err.append("la puerta no sale en %s" % track)
        c.close()

    # ── 8bis. un alumno nuevo, que todavía no ha elegido recorrido ──
    # El fallo: jn_track no existe hasta que elige, y la puerta se iba al
    # español. Un alumno de Reino Unido entró por primera vez y le salió en
    # español el cartel del enlace. Ahora manda su navegador, y si tampoco
    # dice nada, el idioma de la página.
    print("\n═══ alumno nuevo, sin recorrido elegido ═══")
    CASOS = (
        ("en-GB", "/clase-motor-es.html",     "Enter the email",  "inglés en una página española"),
        ("it-IT", "/clase-motor-es.html",     "Scrivi l’email",   "italiano en una página española"),
        ("es-ES", "/clase-motor-es.html",     "Escribe el email", "español"),
        ("de-DE", "/clase-sonidos-en.html", "Enter the email",  "navegador raro, página inglesa"),
        ("de-DE", "/clase-motor-es.html",     "Escribe el email", "navegador raro, página española"),
    )
    for navegador, pag, trozo, qué in CASOS:
        c = nuevo(br, True, track=None, navegador=navegador)
        pg = c.new_page()
        pg.goto(B + pag, wait_until="domcontentloaded"); pg.wait_for_timeout(900)
        txt = pg.locator(".access-gate-modal").inner_text()
        print("   %-6s %-24s %s" % (navegador, pag.strip("/"), txt.split("\n")[1][:42]))
        if trozo not in txt:
            err.append("sin recorrido elegido (%s): la puerta no sale como toca" % qué)
        c.close()

    # y lo que él haya elegido manda sobre el navegador
    c = nuevo(br, True, track="es", navegador="en-GB")
    pg = c.new_page()
    pg.goto(B + "/clase-sonidos-en.html", wait_until="domcontentloaded"); pg.wait_for_timeout(900)
    txt = pg.locator(".access-gate-modal").inner_text()
    print("   eligió es, navegador en-GB, página en: %s" % txt.split("\n")[1][:42])
    if "Escribe el email" not in txt:
        err.append("su elección tiene que mandar sobre el idioma del navegador")
    c.close()

    # ── 9. el enlace abierto en otro navegador ──
    # Es el caso normal: pides el enlace en el ordenador y abres el correo en
    # el móvil. Firebase exige el email otra vez (interceptar el enlace no
    # basta). Se simula borrando el email apuntado antes de abrir el enlace.
    print("\n═══ enlace abierto en otro navegador ═══")
    for email_confirma, espera in (("anna@x.com", "entra"), ("otro@x.com", "no entra")):
        c = nuevo(br, True)
        pg = c.new_page()
        ventanitas = []
        pg.on("dialog", lambda d: (ventanitas.append(d.message), d.dismiss()))
        pg.on("pageerror", lambda e: err.append("JS: %s" % e))
        pg.goto(B + PAG, wait_until="domcontentloaded"); pg.wait_for_timeout(900)
        pg.fill(".access-gate-input", "anna@x.com")
        pg.click(".access-gate-btn"); pg.wait_for_timeout(700)
        # «otro navegador»: ya no sabemos a quién se lo mandamos
        pg.evaluate("localStorage.removeItem('jn_email_pendiente')")
        pg.goto(B + PAG + ENLACE_FALSO, wait_until="domcontentloaded")
        pg.wait_for_timeout(1800)
        if ventanitas:
            err.append("sale una ventanita del navegador: %s" % ventanitas[0][:40])
        titulo = pg.locator(".access-gate-modal h3").inner_text().strip()
        print("   pantalla al volver:", titulo)
        if "onfirma" not in titulo:
            err.append("no pide confirmar el email: %r" % titulo)
        pg.fill(".access-gate-input", email_confirma)
        pg.click(".access-gate-btn"); pg.wait_for_timeout(1800)
        dentro = not pg.locator(".access-gate-overlay").count()
        print("   confirmando con %-12s -> %s" % (email_confirma, "entra" if dentro else "no entra"))
        if (dentro and espera != "entra") or (not dentro and espera == "entra"):
            err.append("confirmando con %s: esperaba %s" % (email_confirma, espera))
        if not dentro:
            print("   dice:", pg.locator(".access-gate-error").inner_text().strip()[:54])
        if ventanitas:
            err.append("ventanita del navegador en la confirmación")
        c.close()
    # En el móvil, lo natural para volver a la web es abrir el correo y pulsar
    # otra vez el enlace con el que se entró. Ese enlace ya está gastado, pero
    # el alumno sigue dentro en ese navegador: tiene que pasar sin más. Antes
    # se le pedía «confirma tu email», el enlace gastado fallaba, se le decía
    # que el email no era el bueno y vuelta a pedir otro enlace. Cada vez.
    print("\n═══ volver pulsando el enlace viejo del correo ═══")
    c = nuevo(br, True)
    pg = c.new_page()
    pg.on("pageerror", lambda e: err.append("JS: %s" % e))
    entra(pg, "anna@x.com")
    if pg.locator(".access-gate-overlay").count():
        err.append("enlace viejo: no ha llegado a entrar la primera vez")
    for vez in (1, 2):
        pg.goto(B + PAG + ENLACE_GASTADO, wait_until="domcontentloaded")
        pg.wait_for_timeout(1800)
        dentro = not pg.locator(".access-gate-overlay").count()
        print("   ya dentro, pulsa el enlace viejo (vez %d): %s" % (vez, "pasa sin preguntar" if dentro else
              "LE PARA: " + pg.locator(".access-gate-modal h3").inner_text().strip()))
        if not dentro:
            err.append("ya estaba dentro y el enlace viejo le vuelve a pedir el email")
        if "oobCode" in pg.url:
            err.append("el código del enlace se queda en la barra de direcciones")
    c.close()

    # La excepción a lo anterior: si en este navegador se acaba de pedir un
    # enlace para OTRA dirección, el enlace sí se usa, aunque hubiera alguien
    # dentro. Es cambiar de cuenta, y tiene que seguir funcionando.
    c = nuevo(br, True)
    pg = c.new_page()
    pg.on("pageerror", lambda e: err.append("JS: %s" % e))
    entra(pg, "anna@x.com")
    pg.evaluate("""() => { localStorage.setItem('jn_email_pendiente', 'bajaentra@x.com');
      localStorage.setItem('__falso_enlace', JSON.stringify({ email: 'bajaentra@x.com' })); }""")
    pg.goto(B + PAG + ENLACE_FALSO, wait_until="domcontentloaded")
    pg.wait_for_timeout(1800)
    quien = pg.evaluate("localStorage.getItem('jn_student_email')")
    print("   dentro como anna, pide enlace para otra cuenta y lo abre: entra como", quien)
    if quien != "bajaentra@x.com" or pg.locator(".access-gate-overlay").count():
        err.append("cambiar de cuenta con un enlace nuevo: se queda como %s" % quien)
    c.close()

    # El mismo enlace viejo en un navegador donde NO está dentro: ahí sí hay
    # que pedirle otro, pero diciéndole la verdad —que el enlace ya no vale—
    # y no que se ha equivocado de email.
    print("\n═══ enlace viejo donde no ha entrado ═══")
    c = nuevo(br, True)
    pg = c.new_page()
    pg.on("pageerror", lambda e: err.append("JS: %s" % e))
    pg.goto(B + PAG + ENLACE_GASTADO, wait_until="domcontentloaded")
    pg.wait_for_timeout(1800)
    titulo = pg.locator(".access-gate-modal h3").inner_text().strip()
    print("   pantalla:", titulo)
    pg.fill(".access-gate-input", "anna@x.com")
    pg.click(".access-gate-btn"); pg.wait_for_timeout(1500)
    aviso = pg.locator(".access-gate-error").inner_text().strip()
    print("   tras confirmar, dice:", aviso[:70])
    if "ya no vale" not in aviso:
        err.append("enlace gastado: no dice que el enlace ya no vale, dice %r" % aviso[:60])
    if not pg.locator(".access-gate-input").count():
        err.append("enlace gastado: no deja pedir otro")
    c.close()

    # ── la web desde el icono de la pantalla de inicio (iPhone) ──
    # Ahí el enlace del correo se abre en el navegador, nunca en la web del
    # icono, así que se copia y se pega. Gmail lo copia envuelto en otro
    # enlace y codificado: tiene que servir igual.
    print("\n═══ desde el icono de la pantalla de inicio ═══")
    ICONO = "Object.defineProperty(navigator,'standalone',{get:()=>true});"
    GMAIL = ("https://www.google.com/url?q=https://x.firebaseapp.com/__/auth/action"
             "?apiKey%3DFALSA%26mode%3DsignIn%26oobCode%3DFALSO%26continueUrl%3Dhttps://x"
             "&source=gmail&ust=1&usg=AO")

    def pide_desde_icono(c):
        pg = c.new_page()
        pg.on("pageerror", lambda e: err.append("JS: %s" % e))
        pg.goto(B + PAG, wait_until="domcontentloaded"); pg.wait_for_timeout(900)
        pg.fill(".access-gate-input", "anna@x.com")
        pg.click(".access-gate-btn"); pg.wait_for_timeout(700)
        return pg

    # con permiso para leer lo copiado: un toque y dentro
    c = nuevo(br, True, ancho=390)
    c.add_init_script(ICONO)
    c.grant_permissions(["clipboard-read", "clipboard-write"], origin=B)
    pg = pide_desde_icono(c)
    if not pg.locator(".access-gate-pega").count():
        err.append("desde el icono: no sale el botón de pegar el enlace")
    # algo que no es el enlace: avisa y no deja pasar
    pg.evaluate("navigator.clipboard.writeText('hola, qué tal')")
    pg.click(".access-gate-pega"); pg.wait_for_timeout(800)
    aviso = pg.locator(".access-gate-error").inner_text().strip()
    print("   pegando otra cosa:", aviso[:60])
    if "No encuentro el enlace" not in aviso:
        err.append("desde el icono: pegar otra cosa no avisa (%r)" % aviso[:50])
    pg.evaluate("navigator.clipboard.writeText(%r)" % GMAIL)
    pg.click(".access-gate-pega"); pg.wait_for_timeout(1500)
    dentro = not pg.locator(".access-gate-overlay").count()
    print("   pegando el enlace de Gmail:", "entra" if dentro else "NO entra")
    if not dentro:
        err.append("desde el icono: con el enlace de Gmail pegado no entra")
    c.close()

    # sin permiso para leer lo copiado: sale la casilla y se pega a mano
    c = nuevo(br, True, ancho=390)
    c.add_init_script(ICONO + "navigator.clipboard.readText=()=>Promise.reject(new Error('no'));")
    pg = pide_desde_icono(c)
    pg.click(".access-gate-pega"); pg.wait_for_timeout(400)
    if not pg.locator(".access-gate-pegado").is_visible():
        err.append("desde el icono: si no deja leer lo copiado, no sale la casilla")
    pg.fill(".access-gate-pegado", GMAIL); pg.wait_for_timeout(1500)
    dentro = not pg.locator(".access-gate-overlay").count()
    print("   pegando a mano:", "entra" if dentro else "NO entra")
    if not dentro:
        err.append("desde el icono: pegando a mano no entra")
    c.close()

    # si el iPhone cierra la web mientras copia el enlace, al volver sigue en
    # «pega el enlace», sin pedirle el email otra vez
    c = nuevo(br, True, ancho=390)
    c.add_init_script(ICONO)
    pg = pide_desde_icono(c)
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(1800)
    if not pg.locator(".access-gate-pega").count():
        err.append("desde el icono: al volver a abrir la web vuelve a pedir el email")
    print("   al volver a abrirla:", pg.locator(".access-gate-modal h3").inner_text().strip())
    c.close()

    # en el navegador normal no cambia nada
    c = nuevo(br, True, ancho=390)
    pg = pide_desde_icono(c)
    if pg.locator(".access-gate-pega").count():
        err.append("en el navegador normal sale el botón de pegar el enlace")
    c.close()
    br.close()

print()
print("\n".join(err) if err else "SIN ERRORES")
sys.exit(1 if err else 0)
