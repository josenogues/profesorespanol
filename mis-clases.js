// «Mis clases»: la lista de clases que José le ha asignado a este alumno.
//
// El catálogo (qué clases existen) está en clases.js, que es código. Lo que
// viene de Firebase es solo la asignación: qué clases tiene ESTE alumno y
// con qué fecha. Así una clase se corrige una vez y mejora para todos.

(function(){
  const cont = document.getElementById('mc-cont');
  if(!cont) return;

  // el idioma en que le hablamos, que no es siempre el que eligió: ver
  // window.jnIdioma en script.js (un alumno nuevo no ha elegido nada)
  const track = window.jnIdioma();
  const LOCALE = { es: 'es-ES', it: 'it-IT', en: 'en-GB' }[track] || 'es-ES';

  const T = {
    es: {
      titulo: 'Tus clases',
      clases: 'clases', clase: 'clase',
      temas: 'temas tocados', tema: 'tema tocado',
      meses: 'meses juntos', mes: 'mes juntos', sinFecha: 'por confirmar',
      ejercicios: 'ejercicios hechos', ejercicio: 'ejercicio hecho',
      proxima: 'La próxima:', porDefinir: 'por definir',
      buscar: 'Busca una clase…',
      buscarNota: 'Por tema, tiempo verbal, fecha o cualquier frase que recuerdes de la clase.',
      prueba: 'Prueba:', borrar: 'Borrar', buscaEsto: t => 'Buscar «' + t + '»',
      recorrido: 'Tu camino', mas: n => '+ otros ' + n,
      nada: 'Ninguna de tus clases habla de eso.',
      sinClases: 'Todavía no hay nada aquí',
      sinClasesP: 'En cuanto deis una clase, José la pondrá aquí: lo que visteis, ' +
                  'las reglas para repasarlo y los deberes de ese día.',
      irEj: 'Mientras tanto, practica',
      cargando: 'Cargando tus clases...',
      sinAcceso: 'Entra con tu email para ver tus clases.',
      error: 'No se han podido cargar tus clases. Revisa tu conexión y vuelve a intentarlo.',
      teoria: 'Teoría', practicar: 'Practicar', deberes: 'Deberes',
      hoy: 'hoy', anteriores: 'Clases anteriores', sinF: 'sin fecha',
      apuntes: 'Mis apuntes', conApuntes: 'Tienes apuntes en esta clase',
      repTit: 'Repaso', lecTit: 'Lectura', lecBoton: 'Leer el texto',
      repHecho: 'Solo ejercicios. La teoría está en la clase donde la vimos.', repBoton: 'Hacer los ejercicios', repTeoria: 'Ver esa clase',
      hoyTit: 'Cinco minutos de tus clases',
      hoySub: 'Seis ejercicios sacados solo de lo que hemos visto tú y yo en clase.', hoyIr: 'Empezar',
      bajarTodo: 'Descargar todos mis apuntes'
    },
    it: {
      titulo: 'Le tue lezioni',
      clases: 'lezioni', clase: 'lezione',
      temas: 'argomenti visti', tema: 'argomento visto',
      meses: 'mesi insieme', mes: 'mese insieme', sinFecha: 'da confermare',
      ejercicios: 'esercizi fatti', ejercicio: 'esercizio fatto',
      proxima: 'La prossima:', porDefinir: 'da definire',
      buscar: 'Cerca una lezione…',
      buscarNota: 'Per argomento, tempo verbale, data o qualsiasi frase che ricordi della lezione.',
      prueba: 'Prova:', borrar: 'Cancella', buscaEsto: t => 'Cerca «' + t + '»',
      recorrido: 'Il tuo percorso', mas: n => '+ altri ' + n,
      nada: 'Nessuna delle tue lezioni parla di questo.',
      sinClases: 'Qui non c’è ancora niente',
      sinClasesP: 'Appena farete una lezione, José la metterà qui: quello che avete visto, ' +
                  'le regole per ripassare e i compiti di quel giorno.',
      irEj: 'Intanto, esercitati',
      cargando: 'Carico le tue lezioni...',
      sinAcceso: 'Entra con la tua email per vedere le tue lezioni.',
      error: 'Non è stato possibile caricare le tue lezioni. Controlla la connessione e riprova.',
      teoria: 'Teoria', practicar: 'Esercitati', deberes: 'Compiti',
      hoy: 'oggi', anteriores: 'Lezioni precedenti', sinF: 'senza data',
      apuntes: 'I miei appunti', conApuntes: 'Hai appunti in questa lezione',
      repTit: 'Ripasso', lecTit: 'Lettura', lecBoton: 'Leggi il testo',
      repHecho: 'Solo esercizi. La teoria è nella lezione dove l’abbiamo vista.', repBoton: 'Fai gli esercizi', repTeoria: 'Vedi quella lezione',
      hoyTit: 'Cinque minuti delle tue lezioni',
      hoySub: 'Sei esercizi presi solo da quello che abbiamo visto io e te a lezione.', hoyIr: 'Inizia',
      bajarTodo: 'Scarica tutti i miei appunti'
    },
    en: {
      titulo: 'Your classes',
      clases: 'classes', clase: 'class',
      temas: 'topics covered', tema: 'topic covered',
      meses: 'months together', mes: 'month together', sinFecha: 'to be confirmed',
      ejercicios: 'exercises done', ejercicio: 'exercise done',
      proxima: 'Next up:', porDefinir: 'to be decided',
      buscar: 'Find a class…',
      buscarNota: 'By topic, tense, date or anything you remember from the class.',
      prueba: 'Try:', borrar: 'Clear', buscaEsto: t => 'Search for «' + t + '»',
      recorrido: 'Your journey', mas: n => '+ ' + n + ' more',
      nada: 'None of your classes is about that.',
      sinClases: 'Nothing here yet',
      sinClasesP: 'As soon as you have a class, José will put it here: what you covered, ' +
                  'the rules to go over it again and that day’s homework.',
      irEj: 'In the meantime, practise',
      cargando: 'Loading your classes...',
      sinAcceso: 'Sign in with your email to see your classes.',
      error: 'Your classes could not be loaded. Check your connection and try again.',
      teoria: 'Theory', practicar: 'Practise', deberes: 'Homework',
      hoy: 'today', anteriores: 'Earlier classes', sinF: 'no date',
      apuntes: 'My notes', conApuntes: 'You have notes in this class',
      repTit: 'Review', lecTit: 'Reading', lecBoton: 'Read the text',
      repHecho: 'Exercises only. The theory is in the class where we saw it.', repBoton: 'Do the exercises', repTeoria: 'See that class',
      hoyTit: 'Five minutes of your classes',
      hoySub: 'Six exercises taken only from what you and I have covered in class.', hoyIr: 'Start',
      bajarTodo: 'Download all my notes'
    }
  }[track] || {};

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // lo de arriba (el buscador) y la columna de la derecha solo tienen
  // sentido con clases: con un aviso, se vacían
  const bus = document.getElementById('mc-bus');
  const lado = document.getElementById('mc-lado');
  function pinta(html, arriba, derecha){
    cont.innerHTML = html;
    if(bus) bus.innerHTML = arriba || '';
    if(lado){ lado.innerHTML = derecha || ''; lado.hidden = !derecha; }
  }

  function aviso(txt){
    pinta('<div class="placeholder-box">' + esc(txt) + '</div>');
  }

  // «2026-10-12» → el día en grande y el mes corto debajo, como en una agenda
  function fechaAgenda(iso){
    const d = iso ? new Date(iso + 'T12:00:00') : null;
    if(!d || isNaN(d)) return null;
    return '<b>' + d.getDate() + '</b><span>' +
      esc(d.toLocaleDateString(LOCALE, { month: 'short' }).replace('.', '')) + '</span>';
  }

  // «2026-10-12» → «12 de octubre». Si la fecha no vale, devuelve null.
  function fechaLarga(iso){
    if(!iso) return null;
    const d = new Date(iso + 'T12:00:00');
    if(isNaN(d)) return null;
    return d.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long' });
  }

  // «2026-10-12» → «12 oct», para los botones del repaso y la lectura
  function fechaCorta(iso){
    const d = iso ? new Date(iso + 'T12:00:00') : null;
    if(!d || isNaN(d)) return null;
    return d.toLocaleDateString(LOCALE, { day: 'numeric', month: 'short' }).replace('.', '');
  }

  // adónde lleva el botón de un repaso o de una lectura
  function hrefHija(tipo, id){
    return tipo === 'rep'
      ? 'ejercicios-' + track + '.html?repaso=' + encodeURIComponent(id)
      : 'lectura-' + track + '.html?clase=' + encodeURIComponent(id);
  }

  // en la hora del alumno, no en la de Londres (toISOString va en UTC)
  function hoyISO(){
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function mesesDesde(iso){
    const d = new Date(iso + 'T12:00:00');
    if(isNaN(d)) return null;
    const h = new Date();
    return Math.max(1, (h.getFullYear() - d.getFullYear()) * 12 + (h.getMonth() - d.getMonth()));
  }

  // Los números de «tu camino», uno por línea en la columna de la derecha
  function tarjeta(n, etiqueta, apagada, id){
    return '<div class="cl-num' + (apagada ? ' sin' : '') + '"' +
           (id ? ' id="' + id + '"' : '') + '>' +
           '<span class="n">' + esc(n) + '</span>' +
           '<span class="t"><span class="l">' + esc(etiqueta) + '</span></span></div>';
  }


  // El contador de ejercicios puede subir después de pintar: cuando el alumno
  // acierta uno en otra pestaña, o cuando la nube trae un número más alto que
  // el del navegador. Así la tarjeta no se queda con un número viejo.
  function refrescaEjercicios(){
    const caja = document.getElementById('cl-ejercicios');
    if(!caja) return;
    const n = window.jnGetExerciseCount ? window.jnGetExerciseCount() : 0;
    caja.querySelector('.n').textContent = n;
    caja.querySelector('.l').textContent = n === 1 ? T.ejercicio : T.ejercicios;
  }
  document.addEventListener('jn-counter-updated', refrescaEjercicios);

  // la clave de los apuntes de cada clase vive en apuntes.js, que la usa
  // también el cuaderno para su lista de «Todos mis apuntes»
  const claveApuntes = window.jnClaveApuntes;

  // ── Lo que mira el buscador ───────────────────────────────────────────
  // Los títulos no siempre le recuerdan al alumno qué vimos, así que se busca
  // también por los temas (en su idioma y en español), el nivel, la fecha
  // escrita de varias maneras y el texto entero de la clase o de la lectura.
  const quita = s => String(s == null ? '' : s).replace(/<[^>]+>/g, ' ');
  function textoTema(id){
    const t = window.jnTemaPorId && window.jnTemaPorId(id);
    if(!t) return '';
    const n = t.nombre || {}, r = t.regla || {};
    return [n[track], n.es, quita(r[track] || r.es), (t.etiquetas || []).join(' ')].join(' ');
  }
  function textoDe(c){
    const pista = (c.pistas && c.pistas.indexOf(track) < 0) ? c.pistas[0] : track;
    return { pista: pista, pagina: c.pagina };
  }
  // «2026-10-12» → «2026-10-12 12 ottobre 2026 12/10/2026 10/2026»
  function fechaBusca(iso){
    const d = iso ? new Date(iso + 'T12:00:00') : null;
    if(!d || isNaN(d)) return '';
    const dd = String(d.getDate()).padStart(2, '0'), mm = String(d.getMonth() + 1).padStart(2, '0');
    return [iso, d.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' }),
            d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(),
            dd + '/' + mm + '/' + d.getFullYear(), mm + '/' + d.getFullYear()].join(' ');
  }

  function render(asignadas, apuntes){
    apuntes = apuntes || {};
    const hayApuntes = function(clave){
      const n = apuntes[clave];
      return !!(n && typeof n.t === 'string' && n.t.trim());
    };
    // cada asignación: {id, fecha, nota}. La nota es de José y aquí no se usa.
    const filas = asignadas.map(a => {
      // una clase rápida se guarda entera dentro de la asignación; una del
      // catálogo solo por id, y el contenido vive en clases.js
      const clave = claveApuntes(a);
      if(a.rapida){
        const r = a.rapida;
        const auto = [];
        // un repaso no guarda sus temas: los lee de la clase que repasa, así
        // que si José corrige los temas de esa clase, los repasos ya puestos
        // se corrigen solos
        // una lectura funciona igual que un repaso: va atada a una clase
        // del catálogo con lecturaDe en vez de repasoDe
        const tipo = r.repasoDe ? 'rep' : (r.lecturaDe ? 'lec' : null);
        const base = tipo && window.jnClasePorId(r.repasoDe || r.lecturaDe);
        const temas = base ? (base.temas || []) : (r.temas || []);
        temas.forEach(id => {
          const t = window.jnTemaPorId && window.jnTemaPorId(id);
          (t ? t.etiquetas : []).forEach(e => { if(auto.indexOf(e) < 0) auto.push(e); });
        });
        // el título guardado está en español, que es el idioma del panel;
        // aquí se vuelve a construir en el del alumno
        const nomBase = base ? ((base.titulo && (base.titulo[track] || base.titulo.es)) || '') : '';
        const tit = base
          ? (tipo === 'rep' ? T.repTit : T.lecTit) + ': ' + nomBase
          : (r.titulo || (fechaLarga(a.fecha) || T.sinF));
        // lo que se busca: el nombre y la regla de cada tema, y los deberes
        const meta = [tit, nomBase, base && base.nivel, r.deberes];
        temas.forEach(id => meta.push(textoTema(id)));
        return {
          meta: meta,
          // el texto de dentro: el de la lectura, o el de la clase que repasa
          texto: base ? (tipo === 'lec' ? { lec: base.id } : textoDe(base)) : null,
          titulo: tit,
          // en la fila ya lo dice la etiqueta: «Repaso: …» sería repetirlo
          tituloFila: base ? nomBase : tit,
          tipo: base ? tipo : null,
          baseId: base ? base.id : null,
          hrefHija: base ? hrefHija(tipo, base.id) : null,
          href: null,
          rapida: r,
          clave: clave,
          conApuntes: hayApuntes(clave),
          etiquetas: auto.concat(r.extra || []),
          fecha: a.fecha || ''
        };
      }
      const c = window.jnClasePorId(a.id);
      if(!c) return null;                       // clase retirada del catálogo
      // una clase que solo existe en una pista (las de angloparlantes) se le
      // sigue enseñando al alumno aunque cambie el idioma de la web: José se
      // la asignó, y es peor que le desaparezca de la lista
      const pista = (c.pistas && c.pistas.indexOf(track) < 0) ? c.pistas[0] : track;
      const tc = (c.titulo && (c.titulo[track] || c.titulo.es)) || a.id;
      return {
        meta: [tc, c.titulo && c.titulo.es, c.nivel].concat((c.temas || []).map(textoTema)),
        texto: { pista: pista, pagina: c.pagina },
        titulo: tc,
        tituloFila: tc,
        id: c.id,
        href: c.pagina + '-' + pista + '.html',
        clave: clave,
        conApuntes: hayApuntes(clave),
        etiquetas: c.etiquetas || [],
        fecha: a.fecha || ''
      };
    }).filter(Boolean);

    if(!filas.length){
      pinta('<div class="placeholder-box">' +
        '<i class="ti ti-chalkboard-teacher" style="font-size:42px;color:var(--c-clases);display:block;margin-bottom:14px"></i>' +
        '<h3 style="font-size:20px;margin-bottom:10px;color:var(--text)">' + esc(T.sinClases) + '</h3>' +
        '<p style="max-width:520px;margin:0 auto 22px;font-weight:400">' + esc(T.sinClasesP) + '</p>' +
        '<a href="ejercicios-' + track + '.html" class="button button-primary">' +
        '<i class="ti ti-pencil"></i> ' + esc(T.irEj) + '</a></div>');
      return;
    }

    // las fechadas primero, de la más reciente a la más antigua; las que no
    // tienen fecha, al final: no sabemos cuándo fueron y no deben colarse arriba
    const hoy = hoyISO();
    const conF = filas.filter(f => f.fecha).sort((a, b) => b.fecha.localeCompare(a.fecha));
    const sinF = filas.filter(f => !f.fecha);
    const orden = conF.concat(sinF);

    // El repaso y la lectura de una clase no van en fila propia: salen como
    // botones a la derecha de la clase que repasan, para que se vea de un
    // vistazo qué va con qué. Si esa clase se dio varias veces, van con la
    // última que se dio antes que ellos. Si la clase no está en la lista (se
    // dio antes de la web, por ejemplo), siguen saliendo en fila propia.
    const padres = orden.filter(f => f.id);
    orden.forEach(f => {
      if(!f.baseId) return;
      const cand = padres.filter(p => p.id === f.baseId);
      if(!cand.length) return;
      const p = cand.find(p => p.fecha && f.fecha && p.fecha <= f.fecha) || cand[cand.length - 1];
      (p.hijas = p.hijas || []).unshift(f);
      f.dentro = true;
    });
    const vista = orden.filter(f => !f.dentro);

    const futuras = conF.filter(f => f.fecha > hoy).sort((a, b) => a.fecha.localeCompare(b.fecha));
    const proxima = futuras[0] || null;

    const temas = new Set();
    filas.forEach(f => f.etiquetas.forEach(t => temas.add(t)));
    // debajo del buscador, unas cuantas etiquetas para tocar: las que más
    // se repiten en sus clases, que es de lo que más hemos hablado
    // (a igualdad, las de la clase más reciente)
    const cuantas = {}, primera = {};
    orden.forEach((f, i) => f.etiquetas.forEach(t => {
      cuantas[t] = (cuantas[t] || 0) + 1;
      if(!(t in primera)) primera[t] = i;
    }));
    const sugeridas = Object.keys(cuantas)
      .sort((a, b) => cuantas[b] - cuantas[a] || primera[a] - primera[b]).slice(0, 6);

    // «Cinco minutos de tus clases»: lo que ya se ha dado (ver jnVisto en clases.js)
    const visto = window.jnVisto(asignadas, hoy);
    const tarjetaHoy = visto.length
      ? '<a class="cl-hoy" id="cl-hoy" href="ejercicios-' + track + '.html?hoy=' +
        esc(visto.join(',')) + '">' +
        '<span class="cl-hoy-cab"><i class="ti ti-clock" aria-hidden="true"></i><b>' + esc(T.hoyTit) + '</b></span>' +
        '<span class="cl-hoy-sub">' + esc(T.hoySub) + '</span>' +
        '<span class="cl-hoy-ir">' + esc(T.hoyIr) +
        ' <i class="ti ti-arrow-right" aria-hidden="true"></i></span></a>'
      : '';

    const masAntigua = conF.length ? conF[conF.length - 1].fecha : null;
    const meses = masAntigua ? mesesDesde(masAntigua) : null;

    // los repasos y las lecturas no son clases: no cuentan como tales
    const nClases = filas.filter(f => !f.tipo).length;
    let nums = tarjeta(nClases, nClases === 1 ? T.clase : T.clases) +
               tarjeta(temas.size, temas.size === 1 ? T.tema : T.temas);
    nums += meses ? tarjeta(meses, meses === 1 ? T.mes : T.meses)
                  : tarjeta('—', T.sinFecha, true);
    // los ejercicios acertados, junto a las clases y los meses: es el número
    // que el alumno puede subir él solo, y aquí lo tiene a la vista cada vez
    // que entra a mirar sus clases
    const hechos = window.jnGetExerciseCount ? window.jnGetExerciseCount() : 0;
    nums += tarjeta(hechos, hechos === 1 ? T.ejercicio : T.ejercicios, false, 'cl-ejercicios');

    const prox = proxima
      ? '<p class="cl-prox"><i class="ti ti-calendar-event" aria-hidden="true"></i> <b>' +
        esc(T.proxima) + '</b> ' + esc(proxima.titulo) +
        ' &nbsp;<span class="cl-cuando">' + esc(fechaLarga(proxima.fecha)) + '</span></p>'
      : '<p class="cl-prox sin"><i class="ti ti-calendar-event" aria-hidden="true"></i> <b>' +
        esc(T.proxima) + '</b> ' + esc(T.porDefinir) + '</p>';

    const lista = vista.map(f => {
      // se ven las tres primeras (el resto lo esconde la hoja de estilos) y
      // se cuenta lo que queda; el buscador sigue mirando todas
      // cada etiqueta busca las demás clases que la llevan
      const chips = f.etiquetas.map(t => '<span class="cl-chip" role="button" tabindex="-1" data-etiqueta="' +
        esc(t) + '" title="' + esc(T.buscaEsto(t)) + '">' + esc(t) + '</span>').join('') +
        (f.etiquetas.length > 3 ? '<span class="cl-mas">' + esc(T.mas(f.etiquetas.length - 3)) + '</span>' : '');
      // lo que no es texto de dentro: va en la fila y se busca al instante
      const yHijas = [f].concat(f.hijas || []);
      const busca = yHijas.map(h => [h.titulo, fechaBusca(h.fecha)].concat(h.meta || [], h.etiquetas)
        .filter(Boolean).join(' ')).join(' ');
      // y lo de dentro, que llega después: de qué página o lectura sale
      const dentro = yHijas.filter(h => h.texto).map(h =>
        (h.texto.lec ? 'lec:' + h.texto.lec : h.texto.pista + ':' + h.texto.pagina)).join(' ');
      const agenda = fechaAgenda(f.fecha);
      const pendiente = f.fecha && f.fecha > hoy;
      const hijas = (f.hijas || []).map(h => {
        const cuando = fechaCorta(h.fecha) || T.sinF;
        const nom = h.tipo === 'rep' ? T.repTit : T.lecTit;
        return '<a class="cl-hija' + (h.fecha && h.fecha > hoy ? ' pend' : '') + '" href="' + esc(h.hrefHija) +
          '" aria-label="' + esc(nom + ', ' + cuando) + '">' +
          '<i class="ti ' + (h.tipo === 'rep' ? 'ti-pencil' : 'ti-book') + '" aria-hidden="true"></i>' +
          '<b>' + esc(nom) + '</b><small>' + esc(cuando) + '</small></a>';
      }).join('');
      // la etiqueta, solo en un repaso o una lectura que va en fila propia
      const tipo = f.tipo
        ? '<span class="cl-tipo" title="' + esc(f.tipo === 'rep' ? T.repTit : T.lecTit) + '">' +
          '<i class="ti ' + (f.tipo === 'rep' ? 'ti-pencil' : 'ti-book') + '" aria-hidden="true"></i>' +
          '<span>' + esc(f.tipo === 'rep' ? T.repTit : T.lecTit) + '</span></span>'
        : '';
      const clases = 'cl-row' + (pendiente ? ' cl-prox-row' : '') + (f.rapida ? ' cl-abre' : '') +
        (hijas ? ' cl-con-hijas' : '') + (tipo ? ' cl-suelta' : '');
      const marca = f.conApuntes
        ? '<i class="ti ti-note cl-apu-marca" title="' + esc(T.conApuntes) + '" aria-label="' +
          esc(T.conApuntes) + '"></i>'
        : '';
      const cab = (agenda ? '<span class="cl-fecha">' + agenda + '</span>'
                          : '<span class="cl-fecha sin">' + esc(f.fecha || T.sinF) + '</span>') +
                  '<span class="cl-tit">' + (hijas
                    // con botones dentro la fila no puede ser un enlace (no
                    // se meten enlaces dentro de otro): el enlace es el título,
                    // estirado por la hoja de estilos a toda la fila
                    ? '<a class="cl-enlace" href="' + esc(f.href) + '">' + esc(f.tituloFila) + '</a>'
                    : esc(f.tituloFila)) + marca + '</span>' +
                  '<span class="cl-temas">' + chips + '</span>' +
                  '<span class="cl-donde" hidden></span>';
      if(hijas){
        return '<div class="' + clases + '" data-busca="' + esc(busca) + '" data-dentro="' + esc(dentro) + '">' + cab +
               '<span class="cl-hijas">' + hijas + '</span>' +
               '<i class="ti ti-chevron-right cl-flecha" aria-hidden="true"></i></div>';
      }
      if(!f.rapida){
        return '<a class="' + clases + '" href="' + esc(f.href) + '" data-busca="' + esc(busca) + '" data-dentro="' + esc(dentro) + '">' +
               cab + '<i class="ti ti-chevron-right cl-flecha" aria-hidden="true"></i></a>';
      }
      return '<div class="' + clases + '" data-busca="' + esc(busca) + '" data-dentro="' + esc(dentro) + '" tabindex="0" role="button">' +
             cab + tipo + '<i class="ti ti-chevron-down cl-flecha" aria-hidden="true"></i>' +
             '<div class="cl-detalle">' + detalleRapida(f.rapida, f.clave) + '</div></div>';
    }).join('\n');

    pinta(
      '<div class="cl-lista" id="cl-lista">' + lista + '</div>' +
      (filas.some(f => f.conApuntes)
        ? '<p style="margin:16px 0 0"><button type="button" id="cl-bajar" ' +
          'class="button button-secondary"><i class="ti ti-download"></i> ' +
          esc(T.bajarTodo) + '</button></p>'
        : '') +
      '<p class="panel-empty" id="cl-vacio" style="display:none;margin-top:14px">' + esc(T.nada) + '</p>',
      '<div class="cl-buscar"><i class="ti ti-search" aria-hidden="true"></i>' +
      '<input type="search" id="cl-filtro" placeholder="' + esc(T.buscar) + '" aria-label="' + esc(T.buscar) +
      '" autocomplete="off" enterkeyhint="search">' +
      '<button type="button" class="cl-borrar" id="cl-borrar" hidden aria-label="' + esc(T.borrar) + '">' +
      '<i class="ti ti-x" aria-hidden="true"></i></button></div>' +
      '<p class="mc-nota">' + esc(T.buscarNota) + '</p>' +
      (sugeridas.length
        ? '<p class="cl-prueba"><span>' + esc(T.prueba) + '</span>' + sugeridas.map(t =>
            '<button type="button" class="cl-chip" data-etiqueta="' + esc(t) + '">' + esc(t) + '</button>').join('') + '</p>'
        : ''),
      tarjetaHoy + prox +
      '<h4>' + esc(T.recorrido) + '</h4><div class="cl-nums">' + nums + '</div>'
    );
    const bajar = document.getElementById('cl-bajar');
    if(bajar) bajar.addEventListener('click', function(){
      // un archivo con todo, en el mismo orden en que ve las clases
      const trozos = orden.filter(f => f.conApuntes).map(function(f){
        const n = apuntes[f.clave];
        const cuando = f.fecha ? (fechaLarga(f.fecha) || f.fecha) : T.sinF;
        return f.titulo + '\n' + cuando + '\n\n' + n.t;
      });
      if(!trozos.length || !window.jnApuntesDescarga) return;
      window.jnApuntesDescarga('mis-apuntes-' + hoyISO(),
        trozos.join('\n\n' + '─'.repeat(40) + '\n\n') + '\n');
    });

    filtro();
    document.querySelectorAll('[data-apu]').forEach(function(hueco){
      window.jnApuntesCaja(hueco.dataset.apu, hueco);
    });
    document.querySelectorAll('.cl-abre').forEach(function(el){
      el.addEventListener('click', function(ev){
        // escribir en los apuntes no debe plegar la clase
        if(ev.target.closest('.cl-apuntes')) return;
        el.classList.toggle('abierta');
      });
      el.addEventListener('keydown', function(ev){
        if(ev.target.closest('.cl-apuntes')) return;
        if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); el.classList.toggle('abierta'); }
      });
    });
  }

  // El contenido de una clase rápida: la regla de cada tema, con sus enlaces.
  // La regla vive en temas.js, así que si se mejora, mejora en todas.
  function detalleRapida(r, clave){
    // Un repaso es otra cosa: sin teoría y sin reglas, solo los temas que
    // entran y un botón que abre la tanda ya mezclada. La teoría está en la
    // clase donde se dio, y ahí se manda.
    // Una lectura que va en fila propia, lo mismo con su botón.
    if(r.repasoDe || r.lecturaDe){
      const c = window.jnClasePorId && window.jnClasePorId(r.repasoDe || r.lecturaDe);
      const tipo = r.repasoDe ? 'rep' : 'lec';
      if(c){
        const nombres = (c.temas || []).map(id => {
          const t = window.jnTemaPorId && window.jnTemaPorId(id);
          return esc((t && t.nombre && (t.nombre[track] || t.nombre.es)) || id);
        }).join(' · ');
        const hay = !c.pistas || c.pistas.indexOf(track) >= 0;
        const aEsa = hay
          ? '<a href="' + esc(c.pagina) + '-' + track + '.html">' +
            '<i class="ti ti-book-2" aria-hidden="true"></i> ' + esc(T.repTeoria) + '</a>'
          : '';
        const apuR = window.jnApuntesCaja
          ? '<div class="cl-apuntes"><b>' + esc(T.apuntes) + '</b>' +
            '<div class="cl-apu-caja" data-apu="' + esc(clave) + '"></div></div>'
          : '';
        return '<div class="cl-repaso">' +
          '<p class="cl-rep-temas">' + nombres + '</p>' +
          (tipo === 'rep' ? '<p class="cl-rep-nota">' + esc(T.repHecho) + '</p>' : '') +
          '<div class="cl-links">' +
          '<a class="cl-rep-boton" href="' + esc(hrefHija(tipo, c.id)) + '">' +
          '<i class="ti ' + (tipo === 'rep' ? 'ti-pencil' : 'ti-book') + '" aria-hidden="true"></i> ' +
          esc(tipo === 'rep' ? T.repBoton : T.lecBoton) + '</a>' + aEsa +
          '</div></div>' + apuR;
      }
    }
    const bloques = (r.temas || []).map(id => {
      const t = window.jnTemaPorId && window.jnTemaPorId(id);
      if(!t) return '';
      const nom = (t.nombre && (t.nombre[track] || t.nombre.es)) || id;
      const reg = (t.regla && (t.regla[track] || t.regla.es)) || '';
      // falsos amigos solo tiene página en italiano e inglés
      const hayPagina = !t.pistas || t.pistas.indexOf(track) >= 0;
      const links =
        (hayPagina ? '<a href="' + esc(t.pagina) + '-' + track + '.html">' +
                     '<i class="ti ti-book-2" aria-hidden="true"></i> ' + esc(T.teoria) + '</a>' : '') +
        // los temas finos (por/para, gustar...) no son un tema del hub de
        // ejercicios, viven dentro de uno: el enlace tiene que ir al suyo o
        // llega a la página y no selecciona nada
        '<a href="ejercicios-' + track + '.html?tema=' + esc(t.ejercicios || t.id) +
        // un tema fino es un sub-grupo dentro de otro: &g lo acota a él solo,
        // en vez de abrir el bloque entero
        (t.ejercicios && t.g && hayPagina ? '&g=' + esc(t.g) : '') + '">' +
        '<i class="ti ti-pencil" aria-hidden="true"></i> ' + esc(T.practicar) + '</a>';
      return '<div class="cl-bloque"><b>' + esc(nom) + '</b><p>' + reg + '</p>' +
             '<div class="cl-links">' + links + '</div></div>';
    }).join('');
    const deb = r.deberes
      ? '<div class="cl-deberes"><b>' + esc(T.deberes) + '</b><p>' + esc(r.deberes) + '</p></div>'
      : '';
    // el recuadro se rellena después de pintar: aquí solo queda el hueco
    const apu = window.jnApuntesCaja
      ? '<div class="cl-apuntes"><b>' + esc(T.apuntes) + '</b>' +
        '<div class="cl-apu-caja" data-apu="' + esc(clave) + '"></div></div>'
      : '';
    return bloques + deb + apu;
  }

  // ── El buscador ────────────────────────────────────────────────────────
  // Cada palabra que se escribe tiene que estar en la clase (en cualquier
  // orden: «congiuntivo ottobre»). Sin tildes ni mayúsculas. Lo de la fila
  // (títulos, temas, etiquetas, fechas) se busca al instante; el texto de
  // dentro de las clases y de las lecturas se pide la primera vez que el
  // alumno toca el buscador, y cuando llega se vuelve a buscar. Si lo que
  // busca solo está dentro, debajo del título sale el trozo donde aparece.
  const TEXTOS = {
    es: 'clases-texto-es.js?v=3ec066e680',
    it: 'clases-texto-it.js?v=a6c1c80893',
    en: 'clases-texto-en.js?v=9375957101'
  };
  const LECTURAS = 'lecturas.js?v=2f4ee272c3';
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const pedidos = {};
  function carga(src){
    if(!pedidos[src]){
      pedidos[src] = new Promise((ok, mal) => {
        const sc = document.createElement('script');
        sc.src = src; sc.onload = ok; sc.onerror = mal;
        document.head.appendChild(sc);
      });
      pedidos[src].catch(() => { delete pedidos[src]; });
    }
    return pedidos[src];
  }
  // «lec:si-tuviera» o «it:clase-motor» → el texto, o '' si aún no ha llegado
  const textoCache = {};
  function texto(clave){
    if(textoCache[clave] != null) return textoCache[clave];
    const i = clave.indexOf(':'), tipo = clave.slice(0, i), id = clave.slice(i + 1);
    let t = null;
    if(tipo === 'lec'){
      const l = (window.JN_LECTURAS || []).find(x => x.clase === id);
      if(l) t = [l.titulo].concat(l.parrafos || []).join(' ')
        .replace(/\[\[([^|\]]*)\|[^\]]*\]\]/g, '$1').replace(/<[^>]+>/g, '');
      else if(window.JN_LECTURAS) t = '';
    } else {
      const todas = window.JN_TEXTO_CLASES && window.JN_TEXTO_CLASES[tipo];
      if(todas) t = todas[id] || '';
    }
    if(t == null) return '';
    // se normaliza letra a letra para que las posiciones casen con el
    // original y el trozo que se enseña salga con sus tildes
    return (textoCache[clave] = { t: t, n: t.split('').map(c => norm(c)[0] || c).join('') });
  }

  // tocar una etiqueta (la de una fila o una de las de debajo del
  // buscador) busca esa etiqueta, en vez de abrir la clase
  document.addEventListener('click', function(ev){
    const chip = ev.target.closest('[data-etiqueta]');
    const inp = document.getElementById('cl-filtro');
    if(!chip || !inp) return;
    ev.preventDefault(); ev.stopPropagation();
    inp.value = chip.dataset.etiqueta;
    inp.dispatchEvent(new Event('input'));
    const bus = document.getElementById('mc-bus');
    if(bus && bus.getBoundingClientRect().top < 0) bus.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, true);

  function filtro(){
    const inp = document.getElementById('cl-filtro');
    const lista = document.getElementById('cl-lista');
    const vacio = document.getElementById('cl-vacio');
    const borrar = document.getElementById('cl-borrar');
    if(!inp) return;
    const filas = Array.from(lista.querySelectorAll('.cl-row'));
    filas.forEach(r => { r._busca = norm(r.dataset.busca); });

    let pedido = false;
    function pideTextos(){
      if(pedido) return;
      pedido = true;
      const claves = filas.map(r => r.dataset.dentro).join(' ');
      const src = Object.keys(TEXTOS).filter(p => claves.indexOf(p + ':') >= 0).map(p => TEXTOS[p]);
      if(claves.indexOf('lec:') >= 0) src.push(LECTURAS);
      src.forEach(u => carga(u).then(busca, () => { pedido = false; }));
    }

    function trozo(t, n, pal){
      const i = n.indexOf(pal);
      const ini = Math.max(0, i - 50), fin = Math.min(t.length, i + pal.length + 70);
      // sin cortar palabras por la mitad
      let a = ini ? t.indexOf(' ', ini) + 1 : 0;
      if(a <= 0 || a > i) a = ini;
      let b = t.lastIndexOf(' ', fin);
      if(b < i + pal.length || fin === t.length) b = fin;
      return (a ? '…' : '') + esc(t.slice(a, i)) + '<b>' + esc(t.slice(i, i + pal.length)) + '</b>' +
             (b < t.length ? esc(t.slice(i + pal.length, b).replace(/[.,;:]+$/, '')) + '…'
                           : esc(t.slice(i + pal.length)));
    }

    function busca(){
      const q = norm(inp.value.trim());
      const pals = q.split(/\s+/).filter(Boolean);
      if(borrar) borrar.hidden = !inp.value;
      let n = 0;
      filas.forEach(function(r){
        const donde = r.querySelector('.cl-donde');
        let ok = true, falta = [];
        pals.forEach(p => { if(r._busca.indexOf(p) < 0) falta.push(p); });
        let muestra = '';
        if(falta.length){
          const textos = r.dataset.dentro.split(' ').filter(Boolean).map(texto).filter(Boolean);
          // todas las que faltan tienen que estar dentro (en el mismo texto o no)
          ok = falta.every(p => textos.some(x => x.n.indexOf(p) >= 0));
          if(ok){
            // el trozo, del primer texto que tenga la frase entera si la hay
            const frase = pals.join(' ');
            const conFrase = pals.length > 1 && textos.find(x => x.n.indexOf(frase) >= 0);
            const x = conFrase || textos.find(x => x.n.indexOf(falta[0]) >= 0);
            muestra = trozo(x.t, x.n, conFrase ? frase : falta[0]);
          }
        }
        r.style.display = ok ? '' : 'none';
        if(donde){ donde.innerHTML = muestra; donde.hidden = !muestra; }
        if(ok) n++;
      });
      vacio.style.display = n ? 'none' : '';
    }

    inp.addEventListener('focus', pideTextos);
    inp.addEventListener('input', function(){ pideTextos(); busca(); });
    if(borrar) borrar.addEventListener('click', function(){ inp.value = ''; busca(); inp.focus(); });

    busca();
  }

  // firebase-sync.js es un módulo y carga después de este script, así que se
  // espera a que aparezca. Si no llega, se avisa en vez de dejar «Cargando».
  function arranca(){
    const email = (window.jnEmailFicha && window.jnEmailFicha()) ||
                  localStorage.getItem('jn_student_email');
    if(!email){ aviso(T.sinAcceso); return; }
    const t0 = Date.now();
    (function poll(){
      if(window.jnCloudGetStudentDoc){
        window.jnCloudGetStudentDoc(email)
          .then(doc => render((doc && Array.isArray(doc.clases)) ? doc.clases : [],
                              doc && doc.apuntes))
          .catch(() => aviso(T.error));
        return;
      }
      if(Date.now() - t0 > 8000){ aviso(T.error); return; }
      setTimeout(poll, 120);
    })();
  }

  aviso(T.cargando);
  arranca();
  // si el alumno acaba de meter su email, se pinta sin recargar
  document.addEventListener('jn-access-granted', arranca);
})();
