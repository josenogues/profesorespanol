// Escuchas: escucha-XX.html (la lista) y escucha-XX.html?d=<id> (un diálogo).
//
// El contenido vive en escuchas.js. Primero se escucha, sin leer; luego las
// preguntas (las corrige el motor de siempre, sin nota) y, si hace falta, la
// transcripción, con cada frase para volver a oírla y su traducción escondida.
// La etiqueta del acento abre una ventanita: de dónde es y en qué se nota.
// Va ANTES de script.js, como lectura.js, para que el motor encuentre los
// ejercicios ya en la página.

(function(){
  const cont = document.getElementById('esc-cont');
  if(!cont || !window.JN_ESCUCHAS) return;

  const track = (location.pathname.match(/-(es|it|en)(?:\.html)?$/) || [])[1] || 'es';
  const T = {
    es: { eyebrow: 'Escuchar', lista: 'Diálogos cortos para entrenar el oído a tu ritmo. Escúchalos primero sin leer.',
          escucha: 'Escucha el diálogo sin leer. Puedes oírlo las veces que quieras.',
          lento: 'Más despacio', preguntas: 'Preguntas', pregSub: 'Todas sobre lo que has oído.',
          elige: 'Elige', hecho: 'Hecho', trad: 'Traducción',
          ver: 'Ver la transcripción', ocultar: 'Ocultar la transcripción', verTrad: 'Ver la traducción',
          acento: 'Acento', volver: 'Todos los diálogos', volverDict: 'Todos los dictados', dialogos: 'Diálogos', dictados: 'Dictados', dictadosSub: 'Escucha una frase y escríbela. Puedes oírla todas las veces que quieras.', dictado: 'Dictado', escribe: 'Escribe lo que oyes…', comprobar: 'Comprobar', bien: '¡Perfecto!', tildes: 'Casi: revisa las tildes.', mal: 'No es exactamente así. Escúchala otra vez.', solucion: 'Ver la frase', frases: 'frases', otraFrase: 'Escuchar esta frase', noHay: 'Este diálogo no existe.' },
    it: { eyebrow: 'Ascolto', lista: 'Brevi dialoghi per allenare l’orecchio al tuo ritmo. Ascoltali prima senza leggere.',
          escucha: 'Ascolta il dialogo senza leggere. Puoi riascoltarlo tutte le volte che vuoi.',
          lento: 'Più lento', preguntas: 'Domande', pregSub: 'Tutte su quello che hai sentito. Se non capisci una domanda, premi «Traduzione».',
          elige: 'Scegli', hecho: 'Fatto', trad: 'Traduzione',
          ver: 'Vedi la trascrizione', ocultar: 'Nascondi la trascrizione', verTrad: 'Vedi la traduzione',
          acento: 'Accento', volver: 'Tutti i dialoghi', volverDict: 'Tutti i dettati', dialogos: 'Dialoghi', dictados: 'Dettati', dictadosSub: 'Ascolta una frase e scrivila. Puoi riascoltarla tutte le volte che vuoi.', dictado: 'Dettato', escribe: 'Scrivi quello che senti…', comprobar: 'Controlla', bien: 'Perfetto!', tildes: 'Quasi: controlla gli accenti.', mal: 'Non è proprio così. Riascoltala.', solucion: 'Vedi la frase', frases: 'frasi', otraFrase: 'Ascolta questa frase', noHay: 'Questo dialogo non esiste.' },
    en: { eyebrow: 'Listening', lista: 'Short dialogues to train your ear at your own pace. Listen first without reading.',
          escucha: 'Listen to the dialogue without reading. Play it as many times as you like.',
          lento: 'Slower', preguntas: 'Questions', pregSub: 'All about what you heard. If a question is unclear, press “Translation”.',
          elige: 'Choose', hecho: 'Done', trad: 'Translation',
          ver: 'Show the transcript', ocultar: 'Hide the transcript', verTrad: 'Show the translation',
          acento: 'Accent', volver: 'All dialogues', volverDict: 'All dictations', dialogos: 'Dialogues', dictados: 'Dictations', dictadosSub: 'Listen to a sentence and write it down. Play it as many times as you like.', dictado: 'Dictation', escribe: 'Write what you hear…', comprobar: 'Check', bien: 'Perfect!', tildes: 'Almost: check the accents.', mal: 'Not quite. Listen again.', solucion: 'Show the sentence', frases: 'sentences', otraFrase: 'Listen to this line', noHay: 'This dialogue doesn’t exist.' }
  }[track];

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ACENTOS = window.JN_ACENTOS || {};
  const pagina = 'escucha-' + track + '.html';
  const NIVELES = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  // la etiqueta del acento: bandera + sitio; al tocarla, la ventanita
  function etiqueta(clave){
    const a = ACENTOS[clave];
    if(!a) return '';
    return '<button type="button" class="esc-acento" data-acento="' + esc(clave) + '" aria-expanded="false">' +
      '<img class="bandera" src="banderas/' + esc(a.bandera) + '.svg" width="21" height="14" alt=""> ' +
      esc(a.nombre[track] || a.nombre.es) + ' <i class="ti ti-info-circle" aria-hidden="true"></i></button>';
  }

  const id = new URLSearchParams(location.search).get('d');
  const dictado = new URLSearchParams(location.search).get('dictado');

  // ── la lista: dos pestañas, Diálogos y Dictados ──
  // Los diálogos, por nivel; dentro de cada nivel, primero España y luego
  // América, en el orden de JN_ACENTOS. Los dictados, en su pestaña (antes
  // iban debajo de todo y no se veían). #dictados abre esa pestaña.
  if(!id && !dictado){
    document.title = T.eyebrow + ' | Habla Español con José';
    const ordenAc = Object.keys(ACENTOS);
    const dialogos = window.JN_ESCUCHAS.map((d, i) => ({ d: d, i: i }))
      .sort((x, y) => (NIVELES.indexOf(x.d.nivel) - NIVELES.indexOf(y.d.nivel)) ||
        (ordenAc.indexOf(x.d.acento) - ordenAc.indexOf(y.d.acento)) || (x.i - y.i))
      .map(x => x.d);
    const niveles = NIVELES.filter(nv => dialogos.some(d => d.nivel === nv));
    const DICT = window.JN_DICTADOS || {};
    const nivDict = NIVELES.filter(nv => DICT[nv]);
    // sin etiqueta de nivel en cada fila: ya lo dice el apartado o el título
    const fila = (href, icono, tit, lado, lang) =>
      '<a class="esc-fila" href="' + href + '">' +
        '<span class="esc-play"><i class="ti ' + icono + '" aria-hidden="true"></i></span>' +
        '<span class="esc-fila-tit"' + (lang ? ' lang="es"' : '') + '>' + esc(tit) + '</span>' +
        '<span class="esc-fila-ac">' + lado + '</span></a>';
    const panelDial = niveles.map(nv =>
      '<h4 class="esc-nivel-h">' + esc(nv) + '</h4><div class="esc-lista">' +
      dialogos.filter(d => d.nivel === nv).map(d => {
        const ac = ACENTOS[d.acento] || {};
        return fila(pagina + '?d=' + encodeURIComponent(d.id), 'ti-player-play', d.titulo,
          '<img class="bandera" src="banderas/' + esc(ac.bandera || 'es') + '.svg" width="21" height="14" alt=""> ' +
          esc((ac.nombre || {})[track] || ''), true);
      }).join('') + '</div>').join('');
    const panelDict = '<p class="esc-intro">' + esc(T.dictadosSub) + '</p><div class="esc-lista">' +
      nivDict.map(nv => fila(pagina + '?dictado=' + encodeURIComponent(nv), 'ti-pencil',
        T.dictado + ' ' + nv, DICT[nv].length + ' ' + esc(T.frases))).join('') + '</div>';
    const pest = (k, icono, txt, n) =>
      '<button type="button" class="esc-pest" role="tab" id="esc-pest-' + k + '" aria-controls="esc-panel-' + k + '">' +
        '<i class="ti ' + icono + '" aria-hidden="true"></i> ' + esc(txt) + ' <span class="esc-pest-n">' + n + '</span></button>';
    cont.innerHTML = '<h2>' + esc(T.eyebrow) + '</h2>' +
      '<div class="esc-pestanas" role="tablist">' +
        pest('dialogos', 'ti-headphones', T.dialogos, dialogos.length) +
        (nivDict.length ? pest('dictados', 'ti-pencil', T.dictados, nivDict.length) : '') + '</div>' +
      '<div class="esc-panel" role="tabpanel" id="esc-panel-dialogos" aria-labelledby="esc-pest-dialogos">' +
        '<p class="esc-intro">' + esc(T.lista) + '</p>' + panelDial + '</div>' +
      (nivDict.length ? '<div class="esc-panel" role="tabpanel" id="esc-panel-dictados" aria-labelledby="esc-pest-dictados">' + panelDict + '</div>' : '');
    function muestra(k, apunta){
      if(!document.getElementById('esc-panel-' + k)) k = 'dialogos';
      cont.querySelectorAll('.esc-pest').forEach(b => {
        const si = b.id === 'esc-pest-' + k;
        b.setAttribute('aria-selected', si ? 'true' : 'false');
        b.tabIndex = si ? 0 : -1;
      });
      cont.querySelectorAll('.esc-panel').forEach(p => { p.hidden = p.id !== 'esc-panel-' + k; });
      if(apunta) history.replaceState(null, '', k === 'dictados' ? '#dictados' : location.pathname + location.search);
    }
    cont.querySelectorAll('.esc-pest').forEach(b => b.addEventListener('click', () => muestra(b.id.replace('esc-pest-', ''), true)));
    muestra(location.hash === '#dictados' ? 'dictados' : 'dialogos', false);
  } else if(dictado){
    const frases = (window.JN_DICTADOS || {})[dictado];
    if(!frases){
      cont.innerHTML = '<div class="placeholder-box">' + esc(T.noHay) + '<p style="margin:16px 0 0">' +
        '<a class="button button-secondary" href="' + pagina + '">' + esc(T.volver) + '</a></p></div>';
      return;
    }
    document.title = T.dictado + ' ' + dictado + ' · ' + T.eyebrow + ' | Habla Español con José';
    const miga = document.getElementById('esc-miga');
    if(miga) miga.innerHTML = '<a href="' + pagina + '">' + esc(T.eyebrow) + '</a> / <a href="' + pagina + '#dictados">' + esc(T.dictados) + '</a> / ' + esc(dictado);
    cont.innerHTML = '<h3 class="lec-h">' + esc(T.dictado) + ' ' + esc(dictado) + '</h3>' +
      '<p class="esc-intro">' + esc(T.dictadosSub) + '</p>' +
      '<ol class="esc-dict">' + frases.map((f, i) =>
        '<li class="esc-dict-item" data-ok="' + esc(f.es) + '" data-alt="' + esc((f.alt || []).join('|')) + '">' +
          '<button type="button" class="speak-btn esc-dict-oir" data-text="' + esc(f.es) + '" aria-label="Play"><i class="ti ti-volume" aria-hidden="true"></i></button>' +
          '<span class="esc-dict-n">' + (i + 1) + '</span>' +
          '<input type="text" class="exercise-input esc-dict-in" lang="es" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(T.escribe) + '">' +
          '<button type="button" class="exercise-check esc-dict-check">' + esc(T.comprobar) + '</button>' +
          '<p class="esc-dict-fb" aria-live="polite"></p>' +
        '</li>').join('') + '</ol>' +
      '<p class="lec-pie"><a class="button button-secondary" href="' + pagina + '#dictados">' +
        '<i class="ti ti-arrow-left" aria-hidden="true"></i> ' + esc(T.volverDict) + '</a></p>';
    // sin mayúsculas ni signos; las tildes, aparte
    const limpia = x => x.toLowerCase().replace(/[¿¡.,;:!?«»"“”…()-]/g, ' ').replace(/\s+/g, ' ').trim();
    const sinTildes = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    function comprueba(li){
      const val = li.querySelector('.esc-dict-in').value;
      if(!val.trim()) return;
      const ok = li.dataset.ok, fb = li.querySelector('.esc-dict-fb');
      const a = limpia(val), b = limpia(ok);
      const alts = (li.dataset.alt || '').split('|').filter(Boolean).map(limpia);
      if(a === b || alts.indexOf(a) >= 0){
        li.className = 'esc-dict-item esc-dict-bien';
        fb.innerHTML = '<i class="ti ti-check" aria-hidden="true"></i> ' + esc(T.bien);
      } else if(sinTildes(a) === sinTildes(b)){
        li.className = 'esc-dict-item esc-dict-casi';
        fb.innerHTML = esc(T.tildes) + ' <span lang="es">' + esc(ok) + '</span>';
      } else {
        li.className = 'esc-dict-item esc-dict-mal';
        fb.innerHTML = esc(T.mal) + ' <button type="button" class="lec-trad-btn esc-dict-sol">' + esc(T.solucion) + '</button>';
      }
    }
    cont.addEventListener('click', e => {
      const c = e.target.closest('.esc-dict-check');
      if(c){ e.stopPropagation(); comprueba(c.closest('li')); return; }
      const sol = e.target.closest('.esc-dict-sol');
      if(sol){ e.stopPropagation(); sol.outerHTML = '<span lang="es">' + esc(sol.closest('li').dataset.ok) + '</span>'; }
    }, true);
    cont.addEventListener('keydown', e => {
      if(e.key === 'Enter' && e.target.classList.contains('esc-dict-in')){ e.preventDefault(); e.stopPropagation(); comprueba(e.target.closest('li')); }
    }, true);
  } else {
    const d = window.JN_ESCUCHAS.find(x => x.id === id);
    if(!d){
      cont.innerHTML = '<div class="placeholder-box">' + esc(T.noHay) + '<p style="margin:16px 0 0">' +
        '<a class="button button-secondary" href="' + pagina + '">' + esc(T.volver) + '</a></p></div>';
      return;
    }
    document.title = d.titulo + ' · ' + T.eyebrow + ' | Habla Español con José';
    const miga = document.getElementById('esc-miga');
    if(miga) miga.innerHTML = '<a href="' + pagina + '">' + esc(T.eyebrow) + '</a> / ' + esc(d.titulo);

    // los acentos que salen, sin repetir (en el orden de las personas)
    const acentos = [];
    Object.values(d.personas).forEach(p => { if(acentos.indexOf(p.acento) < 0) acentos.push(p.acento); });

    const preguntas = d.preguntas.map(function(q, i){
      const exid = 'esc-' + d.id + '-' + (i + 1);
      const tr = (track !== 'es' && q.trad && q.trad[track])
        ? '<button type="button" class="lec-trad-btn" aria-expanded="false"><i class="ti ti-language" aria-hidden="true"></i> ' +
          esc(T.trad) + '</button><p class="lec-trad" hidden>' + esc(q.trad[track]) + '</p>' : '';
      return '<div class="exercise-block" data-exid="' + esc(exid) + '" data-answer="' + esc(q.ok) + '">' +
        '<div class="exercise-kicker"><span>' + esc(T.elige) + '</span><span class="exercise-done-badge"><i class="ti ti-check"></i> ' +
          esc(T.hecho) + '</span></div>' +
        '<p class="exercise-prompt" lang="es"><b>' + (i + 1) + '.</b> ' + esc(q.p) + '</p>' + tr +
        '<div class="exercise-options">' + q.opciones.map(o =>
          '<button class="option-btn" data-value="' + esc(o) + '" lang="es">' + esc(o) + '</button>').join('') + '</div>' +
        '<p class="exercise-feedback"></p></div>';
    }).join('');

    const lineas = d.lineas.map(function(l){
      const p = d.personas[l.quien] || {};
      const color = p.voz === 'lucia' ? ' esc-lucia' : p.voz === 'javi' ? ' esc-javi' : '';
      return '<li class="esc-linea">' +
        '<button type="button" class="speak-btn esc-frase-btn" data-text="' + esc(l.es) + '" aria-label="' + esc(T.otraFrase) + '">' +
          '<i class="ti ti-volume" aria-hidden="true"></i></button>' +
        '<div><span class="esc-quien' + color + '">' + esc(p.nombre || l.quien) + '</span> ' +
        '<span lang="es">' + esc(l.es) + '</span>' +
        (track !== 'es' && l[track] ? '<span class="esc-trad" hidden>' + esc(l[track]) + '</span>' : '') +
        '</div></li>';
    }).join('');

    cont.innerHTML =
      '<h3 class="lec-h" lang="es">' + esc(d.titulo) + '</h3>' +
      '<p class="esc-etiquetas"><span class="esc-nivel">' + esc(d.nivel) + '</span> ' + acentos.map(etiqueta).join(' ') + '</p>' +
      '<div class="topic-card esc-oir">' +
        '<p class="esc-consigna">' + esc(T.escucha) + '</p>' +
        '<div class="esc-player">' +
          '<button type="button" class="esc-boton" aria-label="Play"><i class="ti ti-player-play" aria-hidden="true"></i></button>' +
          '<div class="esc-barra"><div class="esc-barra-lleno"></div></div>' +
          '<span class="esc-tiempo">0:00</span>' +
          '<label class="esc-lento"><input type="checkbox"> ' + esc(T.lento) + '</label>' +
        '</div>' +
        '<audio preload="metadata" src="audio/escucha-' + esc(d.id) + '.mp3"></audio>' +
      '</div>' +
      '<div class="topic-card esc-preg"><h4><i class="ti ti-pencil" aria-hidden="true"></i> ' + esc(T.preguntas) + '</h4>' +
        '<p class="subtitle">' + esc(T.pregSub) + '</p>' + preguntas + '</div>' +
      '<div class="esc-trans-cab"><button type="button" class="button button-secondary esc-ver" aria-expanded="false">' +
        '<i class="ti ti-eye" aria-hidden="true"></i> <span>' + esc(T.ver) + '</span></button>' +
        (track !== 'es' ? ' <button type="button" class="lec-trad-btn esc-ver-trad" aria-expanded="false" hidden>' +
          '<i class="ti ti-language" aria-hidden="true"></i> ' + esc(T.verTrad) + '</button>' : '') + '</div>' +
      '<ol class="esc-trans topic-card" hidden>' + lineas + '</ol>' +
      '<p class="lec-pie"><a class="button button-secondary" href="' + pagina + '">' +
        '<i class="ti ti-arrow-left" aria-hidden="true"></i> ' + esc(T.volver) + '</a></p>';

    // ── el reproductor ──
    const audio = cont.querySelector('audio');
    const boton = cont.querySelector('.esc-boton');
    const lleno = cont.querySelector('.esc-barra-lleno');
    const barra = cont.querySelector('.esc-barra');
    const tiempo = cont.querySelector('.esc-tiempo');
    const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    const icono = () => { boton.innerHTML = audio.paused ? '<i class="ti ti-player-play" aria-hidden="true"></i>' : '<i class="ti ti-player-pause" aria-hidden="true"></i>'; };
    boton.addEventListener('click', () => { if(audio.paused) audio.play(); else audio.pause(); });
    audio.addEventListener('play', icono);
    audio.addEventListener('pause', icono);
    audio.addEventListener('ended', icono);
    audio.addEventListener('timeupdate', () => {
      if(audio.duration) lleno.style.width = (100 * audio.currentTime / audio.duration) + '%';
      tiempo.textContent = mmss(audio.currentTime) + (audio.duration ? ' / ' + mmss(audio.duration) : '');
    });
    audio.addEventListener('loadedmetadata', () => { tiempo.textContent = '0:00 / ' + mmss(audio.duration); });
    barra.addEventListener('click', e => {
      if(!audio.duration) return;
      const r = barra.getBoundingClientRect();
      audio.currentTime = audio.duration * Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    });
    cont.querySelector('.esc-lento input').addEventListener('change', e => {
      audio.playbackRate = e.target.checked ? 0.8 : 1;
      audio.preservesPitch = true;
    });
    // si suena una frase suelta, el diálogo se para (y al revés)
    document.addEventListener('click', e => { if(e.target.closest('.esc-frase-btn')) audio.pause(); }, true);
    audio.addEventListener('play', () => { const b = document.querySelector('.speak-btn.is-speaking'); if(b) b.click(); });
  }

  // ── la ventanita del acento ──
  const burbuja = document.createElement('div');
  burbuja.className = 'lec-burbuja esc-burbuja';
  burbuja.setAttribute('role', 'status');
  burbuja.hidden = true;
  document.body.appendChild(burbuja);
  let abierta = null;
  function cierra(){
    if(abierta) abierta.setAttribute('aria-expanded', 'false');
    abierta = null;
    burbuja.hidden = true;
  }
  function abre(btn){
    const a = ACENTOS[btn.dataset.acento];
    burbuja.innerHTML = '<b>' + esc(a.nombre[track] || a.nombre.es) + '</b><ul>' +
      (a.notas[track] || a.notas.es).map(n => '<li>' + esc(n) + '</li>').join('') + '</ul>';
    burbuja.hidden = false;
    const r = btn.getBoundingClientRect();
    const ancho = Math.min(340, document.documentElement.clientWidth - 24);
    burbuja.style.maxWidth = ancho + 'px';
    const izq = Math.max(12, Math.min(r.left + scrollX, scrollX + document.documentElement.clientWidth - burbuja.offsetWidth - 12));
    burbuja.style.left = izq + 'px';
    burbuja.style.top = (r.bottom + scrollY + 8) + 'px';
    btn.setAttribute('aria-expanded', 'true');
    abierta = btn;
  }
  document.addEventListener('click', function(e){
    const ac = e.target.closest('.esc-acento');
    if(ac){ if(abierta === ac) cierra(); else { cierra(); abre(ac); } return; }
    if(!e.target.closest('.esc-burbuja')) cierra();
    const tb = e.target.closest('.lec-trad-btn');
    if(tb && !tb.classList.contains('esc-ver-trad')){
      const p = tb.nextElementSibling;
      p.hidden = !p.hidden;
      tb.setAttribute('aria-expanded', String(!p.hidden));
    }
    const ver = e.target.closest('.esc-ver');
    if(ver){
      const ol = cont.querySelector('.esc-trans');
      ol.hidden = !ol.hidden;
      ver.setAttribute('aria-expanded', String(!ol.hidden));
      ver.querySelector('span').textContent = ol.hidden ? T.ver : T.ocultar;
      const vt = cont.querySelector('.esc-ver-trad');
      if(vt) vt.hidden = ol.hidden;
    }
    const vt = e.target.closest('.esc-ver-trad');
    if(vt){
      const abrir = vt.getAttribute('aria-expanded') !== 'true';
      cont.querySelectorAll('.esc-trad').forEach(s => { s.hidden = !abrir; });
      vt.setAttribute('aria-expanded', String(abrir));
    }
  });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') cierra(); });
  window.addEventListener('resize', cierra);
})();
