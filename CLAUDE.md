# Habla Español con José

(Hasta noviembre de 2026 se llamó «Aprende español con José». El proyecto de
Firebase sigue llamándose `aprendeespanol`: es interno y no se cambia.)

Web de José, profesor particular de español. Sus alumnos (sobre todo de Preply,
de muchos países) entran con su email y encuentran sus clases, los ejercicios y
la teoría. Es el complemento de las clases en vídeo, no un curso suelto.

Hablar con José **en español, corto y claro**, sin jerga técnica: él decide
sobre la web, no programa. Es un proyecto de pasión y va a su ritmo: **nada
de plazos, fechas ni planes del día** que no pida él. Antes de algo grande, proponer y esperar su visto
bueno; lo pequeño y claro, hacerlo.

## Reglas de José (permanentes)

**Contenido**
- Tres pistas: `-es`, `-it`, `-en`. Las **explicaciones** de cada clase van en
  el idioma del alumno (italiano o inglés); **en español solo lo que se está
  aprendiendo**.
- Traducciones de ejemplos: **B1 se traduce; B2 y C1 se dejan en español.**
- Lo que rodea al contenido (menú, botones, avisos, fechas) va en el idioma
  del alumno: nada de restos en español en las pistas it/en.
- **Los deberes los pone José y son libres**: nada de seguimiento de deberes,
  ni marcar si se han hecho.
- **Nada de «niveles superados»** ni nada que meta presión.
- **No borrar** las clases ni la pista en español.

**Aspecto**
- Las tablas, notas y tarjetas **nunca son transparentes**: solo se quitó el
  recuadro de fondo de la página. `herramientas/transparentes.py` lo vigila.
- Estilo sobrio (noviembre 2026): títulos en Nunito, botones planos, tarjetas
  blancas con el color solo en el icono, **esquinas poco redondeadas (6px)** y
  **nada de rayas de color a la izquierda** de cajas ni filas («parece hecho
  por una IA»). Mejor menos cajas: «Mis clases» es una agenda de filas, no
  tarjetas. El repaso y la lectura de una clase **no van en fila propia**:
  son botones dorados (lápiz / libro, con su fecha) a la derecha de la fila
  de su clase; solo si esa clase no está en la lista van sueltos, con
  etiqueta. Sin filtro por tipo (José lo descartó al agruparlos).
  **Excepción querida por José:** el saludo de la portada y «Cinco minutos de
  tus clases» (antes «de hoy»: los alumnos no entendían que salen solo de sus
  clases) llevan el degradado violeta, el «¡Hola!» escrito a mano
  (Caveat) y los globos «¿Qué tal? / ¡Vamos! / Poco a poco». También son de
  José y no se quitan: el **título escrito a mano** (Caveat, en el color de su
  sección) arriba de cada página y la **puerta de entrada** con el degradado y
  su foto.
- **La portada de alumnos (13 dic 2026, rehecha con José):** en el morado,
  «Entrar a clase» (dorado el día de la clase), «Mis clases» y «Reservar otra
  clase» (blancos; «Reservar clase» en dorado si aún no tiene ninguna). Debajo,
  **un cuaderno abierto**: la práctica en la hoja izquierda y la teoría en la
  derecha, cinco filas cada una sobre las rayas, la espiral en el centro con
  aire a los dos lados (en el móvil, un bloc con la espiral arriba). «Cinco
  minutos» es la primera fila de práctica, destaca solo por su icono dorado
  lleno y dice qué toca («Repasa: …»); antes de la primera clase sale apagado
  (para que no queden 4 filas contra 5). José descartó: tarjetas en cuadrícula
  («secas, esquemáticas»), fondos dorados o rosas fuertes («agresivo»), Lucía
  y Javi asomando, y la franja de «Sobre mí» (sobra para alumnos; está en el pie).
- **«Mis clases» (13 dic 2026, rehecha con José):** las mismas piezas que la
  portada: a la izquierda, una hoja blanca con todas las clases en filas (fecha
  en cuadrado violeta, título y 3 temas en una línea, lectura/repaso en
  pastillas doradas); a la derecha, «La próxima» (fecha, «Entrar a clase»,
  dorado el día de la clase, «Cinco minutos» y reservar). José descartó:
  etiquetas grises, columna violeta con números, texto suelto sobre las rayas y
  una hoja con espiral encima del papel («un cuaderno encima de un cuaderno»).
- **Tres colores, uno por sección**, los del logo: violeta para «Mis clases»
  (`--c-clases`), dorado para los ejercicios (`--c-ejer`) y rosa para **toda**
  la teoría (`--c-teoria`), sin colores distintos por materia.
- **El menú (noviembre 2026), estilo Canva:** una columna estrecha azul con el
  logo y **tres botones** con icono y nombre: «Mis clases» (pizarra con
  profesor, va directo), «Práctica» (lápiz) y «Teoría» (cerebro). Los iconos
  van en blanco; el de la sección en la que estás, en su color. Práctica y
  Teoría abren un **panel flotante**; en Teoría las materias se despliegan
  (la de la página abierta, ya desplegada); Práctica no se despliega (sus
  tres modos ya llevan a una página donde se elige). La **chincheta** del
  panel (en el color de su sección cuando está puesta) lo deja **fijo** y la
  página se aparta; se recuerda al cambiar de página. José prefirió la
  chincheta a una flecha de plegar. En el móvil: barra abajo con los tres
  botones, el panel sube como hoja, y arriba logo, lupa y un botón para
  idioma y modo oscuro.
- El nombre de la sección sale **una sola vez**: el título a mano (que lleva a
  la portada de la sección). Sin etiqueta de color encima del título de la
  página y, en el ordenador, sin ruta «Inicio / …» (en el móvil sí, porque ahí
  no se ve el título a mano).
- El buscador es una **lupa**: abajo en la columna del menú en el ordenador
  (se estira al pulsarla) y arriba en la barra del móvil. Cada
  resultado lleva la etiqueta de su sección.
- Banderas: siempre las de `banderas/*.svg`, nunca emoji (en Windows salen
  como letras).

**Lecturas (en la web desde el 23 nov 2026)**
- Cada clase de teoría puede tener dos hijas: el **repaso** (ejercicios del
  banco, ya existe) y la **lectura**. No se combinan clases en una lectura:
  para mezclar, José pone dos.
- La lectura: un texto en español escrito para esa clase, 6–8 preguntas
  **solo sobre el texto** (elegir o escribir una palabra, con trampas: «el
  texto no lo dice», tiempos casi iguales…), corregidas por el motor de
  siempre y sin nota final, y al final un **cuadro de escritura libre** que es
  el de los apuntes (se guarda solo, sin «hecho» ni «pendiente»; José lo
  corrige en la clase en vídeo).
- Todo en español. Cada pregunta y la consigna llevan la **traducción
  escondida** tras un botón, en todos los niveles (excepción aceptada a la
  regla B1/B2). El texto no se traduce: solo las palabras difíciles, al
  tocarlas.
- En el panel, lo escrito por el alumno sale en un desplegable dentro de esa
  clase. Hay ocho: «El décimo», de la 540 («Si tuviera dinero…»); «¿Qué tal el tiempo por ahí?», de la 160 («Hablar del tiempo», A1, con el glosario más amplio); y, del 27 nov 2026, «Mis martes» (140, el presente), «El tren de las diez» (145, desde hace, ¿te ayudo?, casi) y «Ya estoy en Granada» (150, ser, estar y hay); y, del 3 dic 2026, «¿Tienes gato?» (170, preguntas sin «do», no, nada, nadie, nunca, tampoco) y «¡Remontamos!» (445, «El partido del Barça, contado en pasado», solo en inglés: he visto / vi, al Barça, los verbos del fútbol; partido inventado contra el Sevilla, jugadores sin nombre a propósito); y, del 7 dic 2026, «La panadería de Rosa» (390, en italiano y, desde el 8 dic 2026, también en inglés: los cinco tiempos regulares y, a petición de José, más condicional y subjuntivo —si tuviera, quiero que, cuando llegues, ojalá— para preparar la 550 y la 540).
- Cómo está hecha: los textos en `lecturas.js` (formato explicado arriba del
  archivo); `lectura-XX.html?clase=<id>` es una sola página por pista
  (`lectura.js`); el botón «Lectura» del panel sale solo en las clases que
  tienen una. Para una nueva: escribir texto y preguntas, **enseñárselos a
  José y esperar su visto bueno**, añadirla a `lecturas.js`, **grabarla**
  (abajo) y pasar `prueba_lectura.py`.
- **Con voz (7 dic 2026, José: «Lucía habla bien, voz clara, alegre»):** botón
  «Escuchar el texto» encima del texto y un altavoz en la burbuja de cada
  palabra del glosario. Las graba el estudio:
  `audios_web.py --solo-lecturas [--clase <id>]` (solo eso; la voz de cada
  lectura, la de quien la cuenta, en `LECTURA_CLASE_VOZ`: una nueva hay que
  añadirla ahí). Las palabras sueltas que salían con acento se sacan del
  propio texto o con su frase de contexto (`DEL_TEXTO`) o con artículo
  (`DECIR`). Cambiar un párrafo = volver a grabar ese párrafo.
  El botón **pausa y sigue donde iba** (Escuchar / Pausa / Seguir, con
  barrita para saltar) y **marca la frase que suena** (fondo dorado suave);
  tocar una frase lleva el audio ahí (8 dic 2026, José). Los tiempos de cada
  frase, en `audio/lecturas-tiempos.js` (los saca el mismo script con
  Whisper, gratis); las frases se cortan igual en `lectura.js` y en
  `audios_web.py` (`FRASE_FIN`).

**Audios y «Escuchar» (en la web desde el 4 dic 2026)**
- Los altavoces de la web (`.speak-btn`) y las lecturas de Práctica suenan con
  **Lucía y Javi** (ElevenLabs): mp3 en `audio/`, índice `audio/indice.js`. Si
  un texto no está grabado, lee la voz del navegador, como antes. Se graban
  desde el estudio: `herramientas/audios_web.py` (palabras sueltas dentro de
  «Repite conmigo: …» y se corta: si no, acento inglés). **Frase nueva con
  altavoz = volver a pasar ese script** (la caché no gasta lo ya grabado).
- **Práctica → Escuchar** (`escucha-XX.html`, datos en `escuchas.js`, página en
  `escucha.js`): diálogos para entrenar el oído por su cuenta (no para clase).
  Cuarta tarjeta de la portada de Práctica (con Cursos, Por nivel y Por tema).
  La página tiene **dos pestañas, Diálogos y Dictados** (`#dictados` abre la
  segunda); los diálogos, por nivel y, dentro, primero España y luego América
  (orden de `JN_ACENTOS`).
  José quiere **muchos países** (no solo España, México y Argentina): hay Madrid,
  Sevilla, México, Argentina, Uruguay, Cuba, Puerto Rico, Guatemala, Colombia,
  Chile, Perú, Venezuela y R. Dominicana, de A1 a C1 (21 diálogos), cada uno con voces nativas.
  Debajo, **dictados** A1–B2 (`JN_DICTADOS`, 10 frases por nivel, `escucha-XX.html?dictado=A2`):
  se oye la frase y se escribe; sin mirar mayúsculas ni signos, las tildes avisan aparte
  («Casi»), y `alt` admite variantes (números en cifra).
  Se escucha sin leer (botón «más despacio»), 3 preguntas, transcripción
  escondida con cada frase para oírla y su traducción; la etiqueta del acento
  abre una ventanita con de dónde es y en qué se nota. Uno nuevo: añadirlo a
  `escuchas.js` (y su acento a `JN_ACENTOS`, bandera en `banderas/`) y grabar.
- José **rechazó clonar su voz** (lo probó y no le convenció): no proponerlo.

**Mini-clases de expresiones (dic 2026, pedidas por José)**
- Clases cortas (15–20 min) que José usa de relleno, en it y en: cada una gira
  en torno a **una situación** (nada de expresiones sueltas): la escena
  (Lucía y Javi, con audio), las expresiones (cuándo, tono, si es solo de
  España), «A hablar» (José lee noticias o situaciones, el alumno reacciona;
  sin baterías de preguntas) y 8 ejercicios para después.
- Ocho: 315 ¡No me digas! · 325 ¿Quedamos? · 415 ¡Ánimo! · 425 Me da igual ·
  435 ¡Estoy harto! · 455 ¡Qué fuerte! · 515 Hacer las paces · 615 ¡Qué cara!
  (la B2 sin traducciones).
- Salen de `herramientas/miniclases.py` (datos y página): **no tocar las
  `clase-*.html` a mano**; tras cambiar una frase con altavoz, grabarla desde
  el estudio.

**Otras notas de clases**
- **Buscador de «Mis clases»** (8 dic 2026, idea de José: los títulos son abstractos
  y hay alumnos con muchas clases): busca por título, etiquetas, temas (idioma del
  alumno y español), nivel, fecha («ottobre», «24/11»), deberes y **el texto de dentro**
  de cada clase y su lectura (`clases-texto-XX.js`, lo saca `indexar.py`; se pide al
  tocar el buscador). Si lo encontrado está dentro, sale el trozo. Tocar una etiqueta
  la busca; debajo, las seis más repetidas. Prueba: `prueba_buscar_clases.py`.
- **La 390 («Las terminaciones del indicativo», A2)** existe en it y en (8 dic 2026):
  cada tiempo con su tabla «cuándo se usa» (ejemplos de la lectura de Rosa) y el
  contraste con el idioma del alumno; el indefinido se nombra también «pretérito
  perfecto simple». Orden de José: presente · imperfecto · indefinido · los dos
  pasados · ejercicios · futuro · condicional · ejercicios.
- **`404.html`** (8 dic 2026): sin ella Cloudflare devolvía la portada con un 200
  a cualquier dirección inventada y el botón de idioma saltaba a la portada en
  las clases de un solo idioma. Lleva a la portada; no quitarla.

**Frases para traducir (17 dic 2026, José):** los ejercicios «Say it in Spanish / Dillo in
spagnolo / Dilo en español» no marcan error: si lo escrito no coincide con ninguna forma de
`data-answer`, sale «Una forma de decirlo: …» con dos formas para comparar (`script.js`,
`esTraduccionLibre`; también con `data-libre`). `data-nota` en un ejercicio añade una aclaración
al acertar (p. ej. «llovía / estaba lloviendo» en la 440). Aun así, poner variantes razonables.

**Test de nivel (10 dic 2026, idea de José para la lista de espera de grupos)**
- `test-nivel-XX.html` (abierta, en `abiertas.py`): 15 preguntas, 3 por nivel A1–C1
  (elegir, hueco, lectura, escucha), una por pantalla, sin corregir hasta el final y con
  «No lo sé». Un nivel se tiene con 2 de 3; para tras dos niveles seguidos sin llegar.
  Al final: nivel orientativo, respuestas y botón a la lista de espera (formulario de
  grupos; `FORM_NIVEL` en `test-nivel.js` para el enlace con el nivel ya marcado).
  Preguntas en `test-nivel-datos.js`; las escuchas (Lucía/Javi, `audio/test-<id>.mp3`)
  las graba el estudio: `audios_web.py --solo-test`. Enlazado desde la portada de
  Práctica; la bienvenida lo enlaza el hilo de grupos.

**Bienvenida (en la web desde el 24 nov 2026)**
- **José no se llama «profesor»** (8 dic 2026: «te enseño español»): ni en
  textos, títulos, pie («Clases de español») ni ficha de Google. En inglés e
  italiano, «tutor». Las reseñas de Preply se dejan tal cual. Titular del saludo:
  «Clases de español con una persona de verdad»; debajo, «Soy José, de España…»
  con el «sin rachas ni presión» dentro de la misma frase. **Cohesión ante todo**
  (José, 9 dic 2026): probó un bloque de eslogan tachado («Habla con ~~la IA~~
  una persona real…») con tarjetas y lo quitó por parecer «metido ahí sin más»;
  nada de bloques sueltos entre el saludo y la presentación, y **su foto una sola
  vez** (la polaroid de la presentación; su vídeo irá en el saludo cuando lo
  grabe). Sin precios en el saludo. «Sobre mí»: el texto a todo lo
  ancho y las reseñas de tres en tres en pantalla ancha (dos en mediana, una en
  el móvil). No poner
  «sin IA» a secas: las voces de Lucía y Javi son de IA.
- `bienvenida.html`: lo que ve quien llega a hablaconjose.com sin haber
  entrado nunca (la portada le manda ahí; con `?entrar`, con el enlace del
  correo o esperándolo, no). Es para captar alumnos: la idea que vende es que
  **la web sale de las clases** («tus clases no se quedan en la
  videollamada»), no «teoría y ejercicios como cualquier web».
- Tiene el **marco de la web** (columna azul con botones para el visitante:
  Cómo funciona, Pruébalo, Reservar y abajo Entrar; fondo de cuaderno). Orden
  (24–25 nov, ideas de José): el degradado con «¡Hola!» y la ventana con el
  **vídeo** entera dentro del violeta (los dos botones, del mismo tamaño).
  Desde el 4 dic 2026 (José, para bajar menos): saludo · presentación ·
  «¡Pruébalo gratis!» · «¿Empezamos?» (precios) · el bloc «¿Cómo funciona?»
  al final. En la tarjeta del grupo, la **lista de espera** («Vengo solo»;
  formulario de Google de José; contado en Privacidad).
- La **presentación**, en el ordenador con **fondo fijo**: la frase «Lo mejor
  de una plataforma online, con la conversación de un profesor nativo»
  (alineada a la izquierda, a todo lo ancho) y, al seguir bajando sin que
  la página se mueva, aparecen (desde que la frase va por la mitad de la pantalla: antes se
  quedaba sola mucho rato) **en una línea** la plataforma (izquierda),
  el «+» (centro) y José (derecha: **polaroid «¡Hola, soy José! :)»**, con la foto apaisada (4 dic 2026, José: así no queda hueco) y los dos títulos, «Una plataforma» y «Un profesor nativo», siempre a la misma altura,
  globos y enlace a «Sobre mí», donde están las reseñas).
- **«¿Cómo funciona?»** es un **bloc de notas con la espiral arriba** que
  pasa una hoja por paso (idea de José: el scroll con la pantalla fija no le
  convencía). Va **sobre el degradado violeta** (el de «Cinco minutos», para
  que no sean hojas blancas sobre papel blanco): en el ordenador, solo como
  un **borde alrededor del bloc**, del ancho del saludo (una caja violeta de
  toda la pantalla era «exagerada»); en el móvil, de lado a lado con las
  flechas dentro. La **tapa** sigue azul (José probó dorada y rosa y se quedó
  con la azul), con «¿Cómo funciona?» a mano y Lucía de
  pegatina; un **separador de color** por tramo, con su lista de pasos y su
  **pestaña** asomando por abajo (lleva a ese tramo); y una **hoja por paso**:
  número y título, la descripción y su pantalla pegada con cinta. **Desde el
  4 dic 2026 (José: para volver arriba había que subir muchísimo) el bloc ya
  no va pegado al scroll**: la página baja normal y la **rueda pasa las hojas
  solo con el ratón encima del bloc** (cuenta dónde empieza el gesto: si
  empieza fuera, la página sigue aunque el bloc pase por debajo); en la
  primera y la última hoja, un gesto nuevo mueve la página. Las hojas se
  levantan por encima de la espiral (hacia arriba, vuelven); también pasan
  pulsando en la hoja. Con la **rueda o el trackpad**, cada
  gesto pasa **una sola hoja** (3 dic 2026: a veces pasaban dos y a veces
  costaba mucho; la inercia del trackpad no cuenta, pero un gesto nuevo
  encima de la inercia sí: con el trackpad del MacBook había que deslizar
  muchas veces; desde la noche del 3 dic, los tirones del dedo tampoco pasan otra hoja y un gesto
  hecho mientras la página aún baja a la hoja anterior ya no se pierde) y todas las hojas piden
  el mismo recorrido. **Solo se ve una hoja**
  y solo se mueve su pantalla. **Sin números en las pantallas** (solo junto
  al texto). **Zoom solo en 1, 2 y 4**, y va **dentro del vídeo** (hecho por
  la página «temblaba» y daba ansia): la pantalla empieza entera, se acerca
  al botón (reservar, entrar a clase, los apuntes), se ve el clic y se queda
  acercada (en el 4, mientras se escribe la nota); en los demás, la pantalla
  baja por la página. **Lo escrito a mano** (aprobado por José): notas en
  3 («¿Un día solo te apetece hablar? Conversación libre.»), 5 (no solo
  gramática: falsos amigos —solo en it/en—, español para el trabajo,
  vocabulario por temas) y 7 (el autobús o la cola del súper); pósits
  amarillos pegados a la pantalla en 1 (clases de 50 minutos), 2 (normalmente
  por Google Meet), 6 (tocar una palabra para traducirla), Ponte a prueba
  (del A1 al C1) y Teoría (en tu idioma, con los ejemplos en español); en la 4,
  nada (José no lee los apuntes). Cada separador, su frase: «Esto lo hacemos
  juntos» / «Esto, tú solo, a tu ritmo» / «Solo si te apetece». En la tapa,
  el logo sin texto, blanco y apagado, abajo a la derecha. Tramos: *La clase* (1 Reserva ·
  2 Entra en clase · 3 Damos la clase · 4 Toma notas) · *Al terminar la
  clase* (5 Practica · 6 Lee · 7 Repasa: «Cinco minutos», con el **teléfono
  solo**) · *Y además…* (+ Ponte a prueba, con tres botones que cambian la
  foto; + Repasa la teoría). **Con el dedo** (móvil y tableta) el bloc **no va
  con el scroll** (las hojas se pasaban de tres en tres y a José no le
  funcionaba): la página baja normal y las hojas se pasan tocando la hoja,
  deslizando a un lado o con las flechas de debajo («3 / 13»); en cada hoja,
  el texto arriba y la pantalla debajo. El **teléfono** del 7 va con el marco,
  las curvas y la isla en proporción a su tamaño, y sus botones al lado: en
  pequeño también tiene que parecer un teléfono. El **vídeo 1**, con calma
  (unos 10 s): la pantalla entera, el ratón pasa por la próxima clase, se
  acerca despacio y luego el clic. Sin JavaScript o en una pantalla muy
  baja, las hojas van una debajo de otra.
- **Reglas de José para los textos de los pasos**: títulos **breves**;
  descripción de **3 a 5 líneas**, con palabras clave en nuestro amarillo;
  y al leerlo todo tienen que quedar claras dos cosas: **clases online con
  el apoyo del profesor y adaptadas**, y **sin presión ni rachas, al ritmo
  del alumno**. Sin repetir (las rachas se nombran una sola vez).
- **«¡Pruébalo gratis!»** en el cuadro violeta con degradado y globos, a dos
  columnas (texto y botones a la izquierda, la pantalla a la derecha, sin
  aire de más): la 540 y su lectura, abiertas sin entrar.
- El cierre **«¿Empezamos?»** (rehecho el 3 dic 2026, ideas de José): estrecho,
  **sin fondo**. Arriba, «Con tu primera clase desbloqueas todo el contenido,
  para siempre» (sin repetir que las siguientes cuestan lo mismo). Cuatro
  pasos, **sin decir «pagas»** (le sonaba agresivo): reserva con los botones
  de abajo · la primera clase, la de bienvenida · te enseño la web · sigues a
  tu ritmo y, para más clases, vuelve al paso 1, sin permanencia. Debajo,
  dos tarjetas. **Desde el 10 dic 2026 el grupo es la opción principal** (José):
  va primero; la individual (18 € / 15 £, 50 min) a su derecha. **Desde el 11 dic
  (José): todo el bloque a lo ancho (pasos y pósit en una fila, reseñas de tres en
  tres) y las dos tarjetas iguales**, sin borde violeta fijo: la que tiene el ratón
  encima se marca en violeta y se levanta. «Clase grupal» (14,50 € / 12 £ por
  persona): **lunes y miércoles a las 21:30** (hora de España e Italia), 50 min,
  empieza en cuanto son dos (hasta 4), de un nivel parecido (sin nivel fijo: José, 10 dic); enlace al test de nivel; y
  dos botones: *Vengo solo* → **primero el test de nivel**, que al final abre el
  formulario de la lista de espera con el nivel marcado (nunca el test desde dentro
  del formulario: se perdía lo escrito), **sin pagar** y **solo con email** (José, 11 dic:
  sin WhatsApp)
  y *Venimos en grupo* → TidyCal directo, cada uno su plaza. Debajo, en pequeño,
  reservar en € o £ (el grupo no tiene PayPal) y el aviso de 24 h. El formulario
  lo cambia `/mnt/project-files/negocio/formulario-grupos-dos-vias.gs` (Apps Script,
  lo ejecuta José). Los precios escritos con barra. La
  primera clase en grupo también abre la web. Se cobra al reservar (TidyCal
  con Stripe); los alumnos con precio antiguo, con un cupón. **Pósit
  amarillo**: «Tu primera clase, a mitad de precio», código NAVIDAD50, **todo
  el año** (José, 8 dic 2026: Navidad es solo el envoltorio de urgencia); la
  ramita de acebo se esconde sola el 1 de enero.
  Con **Lucía y Javi**
  contentos (los bocadillos con cara de los vídeos, sacados de
  `estudio-profesorespanol/src/personajes.tsx`: `bienvenida/lucia.svg` y
  `javi.svg`).
- **Captación (4 dic 2026, aprobado por José):** el saludo nombra los grupos
  («en un grupo pequeño o solo tú», grupo primero desde el 10 dic; desde el 9 dic 2026, **sin precios en el
  saludo**: José no quería ver solo el del grupo); cada botón de precio va a su tipo de TidyCal en € y debajo
  «Pagar en libras (£)» y, en la individual, PayPal (€ y £); tres reseñas cortas de Preply (Edward,
  Violetta, Marco) bajo los precios; redes @hablaconjose: iconos arriba junto a las banderas (solo ordenador; José, 4 dic) y logo + nombre en el pie. Vista previa
  al compartir (Open Graph) en las bienvenidas, «Sobre mí» y falsos amigos, con
  las imágenes de `compartir/` (las de cada idioma las pone
  `bienvenida_idiomas.py`). Las capturas del bloc se piden al acercarse y la
  portada salta a la bienvenida antes de cargar estilos.
- **Reservar, solo en TidyCal** (su calendario). **Preply ya no es para
  reservar**: queda como perfil con las reseñas, en «Sobre mí». José quizá añada también su
  perfil de **Superprof** (él pasará el enlace).
- Los vídeos salen de una alumna inventada (Sara; nunca datos reales), en
  los tres idiomas (`bienvenida/`: recorrido de ordenador y de móvil, una
  escena por paso y fotos de la práctica libre).
- «Sobre mí» y «Privacidad» se ven sin entrar (la bienvenida enlaza con
  ellas).
- **Google** (25 nov 2026): José dio de alta hablaconjose.com en Search
  Console (propiedad de dominio) y envió `sitemap.xml` («Correcto»).
  `robots.txt` solo deja ver la bienvenida, «Sobre mí» y la privacidad (y lo
  que necesitan para pintarse); las tres llevan `rel="canonical"` a
  hablaconjose.com. **Si se hace pública otra página, añadirla a los dos.**
  AdSense, descartado (céntimos, y anuncios de la competencia).
- **Una bienvenida por idioma** (26 nov 2026, para que Google vea las tres):
  `bienvenida.html` (español), `bienvenida-it.html` y `bienvenida-en.html`.
  **Solo se toca `bienvenida.html`**: las otras dos las saca
  `herramientas/bienvenida_idiomas.py` (las rehace `revisar.py`; tocadas a
  mano, se pierde el cambio). Cada una viene ya escrita en su idioma, con su
  título, descripción y `hreflang`; la portada manda a la del idioma elegido
  o del navegador, las banderas llevan a la otra página y, si el visitante
  ya eligió otro idioma, va a la suya.
- **«Sobre mí» por idioma** (4 dic 2026): `sobre-mi-it.html` y `sobre-mi-en.html`
  salen de `sobre-mi.html` con `herramientas/sobre_mi_idiomas.py` (como la
  bienvenida: **solo se toca la española**). Quien ya eligió idioma salta a la
  suya; el botón de idioma usa los `hreflang`. Presentación para quien llega de
  fuera (sin «clases de Preply»; texto aprobado por José).
- **`llms.txt`** (12 dic 2026, auditoría SEO/IA): resumen para las IAs (qué ofrece José, precios, horario del grupo, páginas clave). **Si cambia un precio, un horario o una red, cambiarlo también ahí.** Las páginas abiertas llevan `<h1>` y «Escuchar» y el test de nivel llevan su contenido escrito en el HTML (lo pone `abiertas.py`; el JavaScript lo sustituye al cargar).
- **Ficha para Google** (schema.org, 4 dic 2026): `herramientas/datos_google.py`
  (profesor, clases, precios, redes) en la bienvenida y «Sobre mí», tres idiomas.
  **Si cambia un precio o una red, cambiarlo ahí también.** Sin estrellas de
  reseñas a propósito (son de Preply).
- **Fotos de la bienvenida en WebP** (4 dic 2026, −47 %): `herramientas/webp.py`
  (lo llaman `graba_recorrido.py` y `revisar.py`); la página vuelve a la JPG si el
  navegador no entiende WebP. Las JPG no se borran.
- **Páginas escaparate** (27 nov 2026): páginas abiertas para quien llega
  desde Google o los vídeos, con texto nuevo (no la teoría de dentro, que
  sigue cerrada), un ejercicio corto y al final «¿Te ha servido?» con la
  bienvenida y la clase de prueba. La primera: `falsi-amici-spagnolo-it.html`
  (15 falsos amigos para italianos; aprobada por José). Para una nueva:
  enseñársela a José antes, y añadirla a la lista de abiertas de `script.js`
  (junto a «Sobre mí»), a `robots.txt`, al `sitemap.xml`, a `SUELTAS_OK` de
  `revisar.py` y a `FUERA` de `indexar.py` (el alumno ya tiene la teoría).
  Idea: empezar por el italiano (menos competencia) y que cada una vaya con
  un vídeo (los temas, desde el estudio de vídeos).
  En inglés (4 dic 2026, José: «ve con todo sin preguntar»), para quien llega
  de los vídeos: `ser-or-estar-spanish-en.html` (serie «Ser or estar?») y
  `spanish-false-friends-en.html` (vídeos 011 y 014). Llamada final: reservar
  en TidyCal o lista de espera de grupos, **sin fechas de grupo**.
- **Teoría y «Escuchar», abiertas a todos y a Google** (8 dic 2026, José: «hazlo
  cuando y como quieras»; lo que se paga son las clases, no la teoría). La lista,
  con un título pensado para búsquedas en cada idioma, está en
  `herramientas/abiertas.py`, que pone en cada página `<meta name="jn-abierta">`
  (script.js no saca la puerta: pone una franja «parte de la web de mis alumnos,
  con una persona de verdad» que lleva a la bienvenida), canonical, hreflang,
  descripción y vista previa, y el bloque «abiertas» de robots.txt y sitemap.xml.
  Para abrir otra: añadirla ahí y pasarlo (revisar.py avisa si algo se desfasa).
  Siguen cerradas Mis clases, las clases (salvo la de muestra), las lecturas y los
  ejercicios.
- La puerta enlaza con la bienvenida («¿Todavía no eres alumno?»).
- Si cambia el aspecto de la web, los vídeos se vuelven a grabar con
  `herramientas/graba_recorrido.py` (sin nada: los recorridos y las escenas;
  con `SOLO=reserva,portada,notas … XX escenas`, solo esas escenas).
- Pendiente de decidir: un contacto («escríbeme»). El número de WhatsApp no se
  puede esconder.

**Descartado o aparcado: no volver a proponerlo salvo que José lo saque**
- Descartado: «Mis fallos», aviso en «Mira tu correo», botón «Entrar con
  Google», LinkedIn, QR, las pestañas de cuaderno junto al menú, la frase
  («Poco a poco se llega lejos»…) al pie del menú, un color por materia, la
  foto de José en «Mis clases».
- Aparcado para más adelante: test de nivel, Google, app, suscripción a la
  web (que la clase sea un extra que se contrata aparte).
- Dominio propio: `hablaconjose.com` (Cloudflare, comprado el 20 nov 2026).
  **Ya está activo** (23 nov): la web se sirve desde Cloudflare Pages
  (proyecto `profesorespanol`, repo conectado, rama `main`, sin build ni
  carpeta de salida; también `www.` y `profesorespanol.pages.dev`) y la
  entrada por enlace de email funciona en el dominio nuevo y en el viejo de
  GitHub Pages. Firebase tiene autorizados `hablaconjose.com` y
  `www.hablaconjose.com`; `pages.dev` NO (solo falla el envío del enlace ahí).
  No hizo falta tocar el código: las rutas son relativas y el enlace usa la
  dirección en la que esté el alumno. **Ojo:** Cloudflare sirve las páginas
  sin «.html» (`clase-motor-it`): todo lo que lea el idioma de la dirección
  tiene que aceptar las dos formas (se arregló el 23 nov: el botón de idioma
  no cambiaba de página). Alumnos avisados por WhatsApp
  (José, nov 2026) y, desde el 1 dic, **cada página abierta en github.io
  salta a la misma en hablaconjose.com** (una línea al principio del `<head>`
  de todas las páginas; las nuevas tienen que llevarla). **Pendiente**
  (sin prisa): cuando Cloudflare muestre que entran por la nueva,
  apagar GitHub Pages y pasar el repositorio a privado (al privatizar, la
  dirección vieja deja de responder y el reenvío con ella; **no borrar el
  repositorio**: Cloudflare publica desde él, incluidos `CLAUDE.md` y
  `herramientas/`).
- **Visitas**: Cloudflare Web Analytics (sin cookies), activo desde el 20 nov
  y contado en «Privacidad». El gráfico del dominio cuenta también robots.

## Cómo se reparte el trabajo (desde diciembre 2026)
José trabaja en un **proyecto de Claude** («SideJob - Profesor de español»)
con los dos repositorios: este (la web) y `estudio-profesorespanol` (los
vídeos y las redes @hablaconjose). José le pide las cosas al **coordinador**
en el chat del proyecto, y el coordinador abre **un hilo por tarea**, en el
repositorio que toque. Ya no hay conversaciones fijas por frente («Web»,
«Redes y vídeo», «PM»): eso era hasta noviembre de 2026.
- **Cada hilo, una tarea.** Si José pide en un hilo algo de otro tema, se le
  dice y se le pasa al coordinador para que abra el hilo que toca.
- **Nunca dos hilos cambiando la web a la vez**: se pisan. Antes de publicar,
  `git fetch origin main` y juntar lo que haya.
- **La memoria está en este CLAUDE.md** (y en el del estudio para los
  vídeos), no en el chat: lo que un hilo nuevo tenga que saber, aquí.
- **Costes y servicios**: en una tabla del Drive de José, nunca en este
  repositorio (es público). Si cambia un servicio, un plan o un coste,
  decírselo a José para que la ponga al día.

## Impeccable (diseño)
José tiene instalado el plugin impeccable (una skill y cinco agentes), sin
revisiones automáticas.
- **Solo cuando José lo pida**: la skill solo arranca si él escribe
  `/impeccable`; los agentes `impeccable-*`, solo si él los nombra.
- **Nada automático**: no activar `/impeccable hooks` ni el instalador, no
  crear `PRODUCT.md` ni `DESIGN.md`, ni lanzar `/impeccable doctor` sin
  preguntarle antes.
- **Las decisiones de José mandan**: lo que ya dice este CLAUDE.md (colores,
  letras, estilo) es su sistema de diseño. Impeccable solo revisa y propone;
  nunca rediseña ni cambia nada sin su visto bueno. Si una regla de
  impeccable choca con algo que José decidió, gana José: comentárselo y que
  él decida.

## Privacidad y permisos
- El email de José y los de los alumnos son privados: no mandarlos a ningún
  servicio de fuera. Si hace falta el de José, leerlo de `const PROFESOR` en
  `script.js`.
- **Nada se pide a otros dominios al abrir una página** (12 dic 2026, RGPD/Garante): Firebase se
  sirve desde la propia web (`firebase/10.14.1/`, copia del paquete npm con la importación de
  `firebase-app.js` cambiada a relativa); sin `preconnect` a Google. Para cambiar de versión, carpeta
  nueva. `revisar.py` avisa si se cuela un recurso de fuera. La privacidad nombra TidyCal, Stripe y PayPal.
- Firebase de producción: **no se puede escribir desde aquí** (403 a
  propósito). Las reglas (`firestore.rules`) las publica José a mano en la
  consola de Firebase.
- Las reseñas de «Sobre mí» son de Preply, copiadas tal cual; la bandera es la
  del país desde el que escribe el alumno.

## Cómo está montada
- Sitio estático, **sin compilar**: lo que hay en el repo es lo que se publica
  (GitHub Pages y Cloudflare Pages, los dos desde `main`).
- `script.js` va en todas las páginas (menú, idioma, puerta de entrada, motor
  que corrige ejercicios, buscador). `ejercicios.js` es el hub de ejercicios,
  solo en `ejercicios-*.html`.
- `clases.js`: catálogo de clases. La **centena es el nivel** (1xx A1 … 6xx B2)
  y se numera de **10 en 10**; para meter una entre dos, usar el 5 (115, 135…).
  `temas.js`: los temas que enlazan clases, teoría y ejercicios.
- Firebase (enlace por email): `firebase-init.js`, `firebase-sync.js`;
  el panel del profesor es `panel-profesor.html` + `firebase-panel.js`.
- Portada: `index.html` + `inicio.js`. Mis clases: `mis-clases-*.html` +
  `mis-clases.js`.
- Fuentes e iconos propios en `fuentes/`: ninguna página pide nada fuera
  salvo Firebase. Iconos: nombres siempre literales (`ti-algo`, nunca montados
  a trozos); si falta uno, `python3 herramientas/iconos.py`.
- Más detalle: `herramientas/LEEME.md` y `fuentes/LEEME.md`.

## Antes de publicar (siempre)
```
python3 herramientas/versiones.py   # huellas ?v= de cada archivo
python3 herramientas/revisar.py     # tiene que decir SIN HALLAZGOS
python3 herramientas/versiones.py   # otra vez si revisar regeneró el índice
```
Pruebas con navegador (Chromium ya instalado; Firebase falso, no toca datos
reales). Con el sitio servido en local (`python3 -m http.server 8947`), pasar
las de lo que se ha tocado, y para cambios grandes toda la batería:
`bash herramientas/todas.sh` (unos 15 minutos). Si una prueba falla, mirar si
es la web o la prueba la que está desfasada, y decírselo a José.

Si `python3` no tiene Playwright, usar `/usr/bin/python3`; si tampoco, `pip install --break-system-packages playwright pillow fonttools brotli` (el navegador ya está: no hace falta `playwright install`).

Mirar los cambios visuales con capturas en ordenador y móvil, claro y oscuro.

## Publicar
- Trabajar en la rama de la sesión; cuando todo pase, publicar en `main`
  (es lo que José ve en la web). Antes, `git fetch origin main` por si otra
  sesión publicó algo, y juntarlo.
- **Una sola sesión cambiando la web a la vez**: dos a la vez se pisan.
- Mensajes de commit en español, explicando el porqué.
- GitHub Pages tarda un minuto en servir lo nuevo.
