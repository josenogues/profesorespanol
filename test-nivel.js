// Test de nivel: test-nivel-XX.html (abierta, sin entrar).
//
// Idea de José (10 dic 2026), para la lista de espera de los grupos: «¿no tienes
// claro qué nivel tienes? Haz un test y descúbrelo tú mismo». Nada del otro
// mundo: 15 preguntas (test-nivel-datos.js), 3 por nivel de la A1 a la C1,
// mezcla de elegir, rellenar, lectura y escucha. Una por pantalla, sin decir
// si está bien hasta el final, con «No lo sé» para no adivinar.
//
// El nivel: se recorren los niveles en orden; uno se «tiene» con 2 de 3. El
// test para tras dos niveles seguidos sin llegar (quien empieza no tiene que
// pasar por el C1) y el resultado es el nivel más alto que se tiene.
// Al final: el nivel, qué significa, las respuestas y la lista de espera.
// Sin guardar nada ni mandar nada a ningún sitio.

(function(){
  const cont = document.getElementById('tn-cont');
  if(!cont || !window.JN_TEST) return;

  // la lista de espera de los grupos (formulario de Google de José). Cuando
  // el formulario tenga la pregunta de nivel, aquí el enlace prellenado:
  // FORM_NIVEL = '…viewform?usp=pp_url&entry.NNNN=' y se le pega el nivel.
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScMesWsvBgf3rbGbb4C5htCAoUF4z0ZUkFaQhk6k729hMpU9A/viewform';
  const FORM_NIVEL = FORM + '?usp=pp_url&entry.624940605=';
  // las opciones de nivel del formulario, tal cual (José las dejó así el 10 dic 2026)
  const OPCION_FORM = { A1: 'Beginner (A1–A2)', A2: 'Beginner (A1–A2)', B1: 'Intermediate (B1)',
                        B2: 'Advanced (B2–C1)', C1: 'Advanced (B2–C1)' };

  const track = (location.pathname.match(/-(es|it|en)(?:\.html)?$/) || [])[1] || 'es';
  const T = {
    es: {
      titulo: '¿Qué nivel de español tengo?',
      intro: 'Un test rápido: 15 preguntas, unos 5 minutos. Hay gramática, una lectura corta y audios con Lucía y Javi. Sin registrarte y sin nota: solo una idea de tu nivel, del A1 al C1.',
      consejo: 'Si no sabes una respuesta, pulsa «No lo sé»: es mejor que adivinar.',
      empezar: 'Empezar', siguiente: 'Siguiente', nolose: 'No lo sé', de: 'de',
      elige: 'Elige la opción correcta.', escribe: 'Escribe la palabra que falta: el verbo entre paréntesis, en la forma correcta.',
      lectura: 'Lee el texto y responde.', escucha: 'Escucha y responde. Puedes oírlo otra vez.',
      trad: 'Traducción', escribeAqui: 'Escribe aquí…', play: 'Escuchar',
      tuNivel: 'Tu nivel aproximado', orientativo: '15 preguntas no son un examen: es una idea. En la primera clase lo afinamos juntos.',
      porNivel: 'Tus respuestas por nivel', noHecho: 'sin hacer',
      grupoTit: '¿Lo practicas en grupo?',
      grupoTxt: 'Clases en grupo pequeño (hasta 4 personas), todos del mismo nivel. Apúntate a la lista de espera con tu nivel, sin pagar nada, y te aviso cuando haya un grupo para ti.',
      espera: 'Apúntate a la lista de espera', clases: 'Cómo son las clases',
      verResp: 'Ver mis respuestas', ocultarResp: 'Ocultar mis respuestas', repetir: 'Repetir el test',
      tuya: 'Tu respuesta', buena: 'Solución', nada: '(no lo sabías)',
      niveles: {
        A1: 'Estás empezando: entiendes y usas frases muy sencillas para presentarte y hablar de lo más cotidiano.',
        A2: 'Te manejas en situaciones sencillas: hablas de tu rutina, de lo que te gusta y de lo que hiciste.',
        B1: 'Te defiendes: cuentas lo que te ha pasado, das tu opinión y sigues una conversación del día a día.',
        B2: 'Hablas con soltura de muchos temas, argumentas y entiendes casi todo si se habla con claridad.',
        C1: 'Tu español es muy sólido: captas matices y expresiones, y te expresas con precisión.'
      }
    },
    en: {
      titulo: 'What’s my level of Spanish?',
      intro: 'A quick test: 15 questions, about 5 minutes. There’s grammar, a short reading and audio with Lucía and Javi. No sign-up and no score: just an idea of your level, from A1 to C1.',
      consejo: 'If you don’t know an answer, press “I don’t know”: it’s better than guessing.',
      empezar: 'Start', siguiente: 'Next', nolose: 'I don’t know', de: 'of',
      elige: 'Choose the right option.', escribe: 'Write the missing word: the verb in brackets, in the right form.',
      lectura: 'Read the text and answer.', escucha: 'Listen and answer. You can play it again.',
      trad: 'Translation', escribeAqui: 'Type here…', play: 'Play',
      tuNivel: 'Your approximate level', orientativo: '15 questions aren’t an exam: it’s an idea. We fine-tune it together in the first lesson.',
      porNivel: 'Your answers by level', noHecho: 'not reached',
      grupoTit: 'Practise in a group?',
      grupoTxt: 'Small-group lessons (up to 4 people), everyone at the same level. Join the waiting list with your level, without paying anything, and I’ll let you know when there’s a group for you.',
      espera: 'Join the waiting list', clases: 'How the lessons work',
      verResp: 'Show my answers', ocultarResp: 'Hide my answers', repetir: 'Take the test again',
      tuya: 'Your answer', buena: 'Answer', nada: '(you didn’t know)',
      niveles: {
        A1: 'You’re starting out: you understand and use very simple phrases to introduce yourself and talk about everyday things.',
        A2: 'You can get by in simple situations: you talk about your routine, what you like and what you did.',
        B1: 'You can hold your own: you talk about what happened to you, give your opinion and follow everyday conversations.',
        B2: 'You speak fluently about many topics, can argue a point and understand almost everything when people speak clearly.',
        C1: 'Your Spanish is very solid: you pick up nuances and expressions and express yourself precisely.'
      }
    },
    it: {
      titulo: 'Che livello di spagnolo ho?',
      intro: 'Un test veloce: 15 domande, circa 5 minuti. C’è grammatica, una lettura breve e degli audio con Lucía e Javi. Senza registrarti e senza voto: solo un’idea del tuo livello, dall’A1 al C1.',
      consejo: 'Se non sai una risposta, premi «Non lo so»: è meglio che tirare a indovinare.',
      empezar: 'Inizia', siguiente: 'Avanti', nolose: 'Non lo so', de: 'di',
      elige: 'Scegli l’opzione giusta.', escribe: 'Scrivi la parola che manca: il verbo tra parentesi, nella forma giusta.',
      lectura: 'Leggi il testo e rispondi.', escucha: 'Ascolta e rispondi. Puoi riascoltarlo.',
      trad: 'Traduzione', escribeAqui: 'Scrivi qui…', play: 'Ascolta',
      tuNivel: 'Il tuo livello indicativo', orientativo: '15 domande non sono un esame: è un’idea. Lo precisiamo insieme nella prima lezione.',
      porNivel: 'Le tue risposte per livello', noHecho: 'non raggiunto',
      grupoTit: 'Ti eserciti in gruppo?',
      grupoTxt: 'Lezioni in piccoli gruppi (fino a 4 persone), tutti dello stesso livello. Iscriviti alla lista d’attesa con il tuo livello, senza pagare nulla, e ti avviso quando c’è un gruppo per te.',
      espera: 'Iscriviti alla lista d’attesa', clases: 'Come sono le lezioni',
      verResp: 'Vedi le mie risposte', ocultarResp: 'Nascondi le mie risposte', repetir: 'Rifai il test',
      tuya: 'La tua risposta', buena: 'Soluzione', nada: '(non lo sapevi)',
      niveles: {
        A1: 'Stai iniziando: capisci e usi frasi molto semplici per presentarti e parlare della vita di tutti i giorni.',
        A2: 'Te la cavi in situazioni semplici: parli della tua routine, di quello che ti piace e di quello che hai fatto.',
        B1: 'Te la cavi bene: racconti cosa ti è successo, dai la tua opinione e segui una conversazione quotidiana.',
        B2: 'Parli con scioltezza di molti argomenti, sai argomentare e capisci quasi tutto se si parla chiaramente.',
        C1: 'Il tuo spagnolo è molto solido: cogli sfumature ed espressioni e ti esprimi con precisione.'
      }
    }
  }[track];

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const NIVELES = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const Q = window.JN_TEST;
  const bienvenida = track === 'es' ? 'bienvenida.html' : 'bienvenida-' + track + '.html';
  // sin mayúsculas, signos ni tildes (es un test de nivel, no de ortografía)
  const limpia = x => String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[¿¡.,;:!?«»"“”…()]/g, ' ').replace(/\s+/g, ' ').trim();
  const acierta = (q, r) => r != null && (q.tipo === 'escribe'
    ? [q.ok].concat(q.alt || []).some(x => limpia(x) === limpia(r))
    : r === q.ok);

  let resp = [];   // la respuesta de cada pregunta (null = «No lo sé»)
  let i = 0;
  const audio = new Audio();

  function hueco(p, dentro){
    return esc(p).replace('___', '<span class="tn-hueco">' + dentro + '</span>');
  }

  function inicio(){
    resp = []; i = 0;
    cont.innerHTML = '<h2>' + esc(T.titulo) + '</h2>' +
      '<div class="topic-card tn-intro">' +
        '<p>' + esc(T.intro) + '</p>' +
        '<p class="tn-consejo"><i class="ti ti-info-circle" aria-hidden="true"></i> ' + esc(T.consejo) + '</p>' +
        '<p class="tn-niveles" aria-hidden="true">' + NIVELES.map(n => '<span>' + n + '</span>').join('') + '</p>' +
        '<button type="button" class="button button-primary tn-empezar"><i class="ti ti-player-play" aria-hidden="true"></i> ' + esc(T.empezar) + '</button>' +
      '</div>';
    cont.querySelector('.tn-empezar').addEventListener('click', () => { pregunta(); cont.scrollIntoView({ block: 'start' }); });
  }

  function pregunta(){
    audio.pause();
    const q = Q[i];
    let cuerpo = '';
    if(q.tipo === 'lectura') cuerpo += '<blockquote class="tn-texto" lang="es">' + esc(q.texto) + '</blockquote>';
    if(q.tipo === 'escucha') cuerpo += '<div class="tn-oir"><button type="button" class="esc-boton tn-play" aria-label="' + esc(T.play) + '">' +
      '<i class="ti ti-player-play" aria-hidden="true"></i></button><div class="esc-barra"><div class="esc-barra-lleno"></div></div></div>';
    const tr = (track !== 'es' && q.trad && q.trad[track])
      ? '<button type="button" class="lec-trad-btn" aria-expanded="false"><i class="ti ti-language" aria-hidden="true"></i> ' +
        esc(T.trad) + '</button><p class="lec-trad" hidden>' + esc(q.trad[track]) + '</p>' : '';
    if(q.tipo === 'escribe'){
      cuerpo += '<p class="tn-frase" lang="es">' + hueco(q.p, '<input type="text" class="exercise-input tn-in" lang="es" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + esc(T.escribeAqui) + '">') +
        ' <span class="tn-pista">(' + esc(q.pista) + ')</span></p>';
    } else {
      cuerpo += '<p class="tn-frase" lang="es">' + (q.tipo === 'elige' ? hueco(q.p, '&nbsp;') : esc(q.p)) + '</p>' + tr +
        '<div class="tn-opciones">' + q.opciones.map(o =>
          '<button type="button" class="tn-op" data-v="' + esc(o) + '" aria-pressed="false" lang="es">' + esc(o) + '</button>').join('') + '</div>';
    }
    cont.innerHTML = '<h2>' + esc(T.titulo) + '</h2>' +
      '<div class="tn-progreso" role="progressbar" aria-valuemin="1" aria-valuemax="' + Q.length + '" aria-valuenow="' + (i + 1) + '">' +
        '<span>' + (i + 1) + ' ' + esc(T.de) + ' ' + Q.length + '</span><span class="tn-nivel">' + q.nivel + '</span>' +
        '<div class="tn-barra"><div style="width:' + (100 * i / Q.length) + '%"></div></div></div>' +
      '<div class="topic-card tn-preg">' +
        '<p class="tn-consigna">' + esc(T[q.tipo]) + '</p>' + cuerpo +
        '<div class="tn-acciones">' +
          '<button type="button" class="tn-nolose">' + esc(T.nolose) + '</button>' +
          '<button type="button" class="button button-primary tn-sig" disabled>' + esc(T.siguiente) + ' <i class="ti ti-arrow-right" aria-hidden="true"></i></button>' +
        '</div></div>';
    const sig = cont.querySelector('.tn-sig');
    let elegida = null;
    cont.querySelectorAll('.tn-op').forEach(b => b.addEventListener('click', () => {
      cont.querySelectorAll('.tn-op').forEach(x => { x.classList.remove('tn-elegida'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('tn-elegida'); b.setAttribute('aria-pressed', 'true');
      elegida = b.dataset.v; sig.disabled = false;
    }));
    const inp = cont.querySelector('.tn-in');
    if(inp){
      inp.addEventListener('input', () => { sig.disabled = !inp.value.trim(); });
      inp.addEventListener('keydown', e => { if(e.key === 'Enter' && inp.value.trim()){ e.preventDefault(); sig.click(); } });
      setTimeout(() => inp.focus({ preventScroll: true }), 0);
    }
    const tb = cont.querySelector('.lec-trad-btn');
    if(tb) tb.addEventListener('click', () => {
      const p = tb.nextElementSibling; p.hidden = !p.hidden; tb.setAttribute('aria-expanded', String(!p.hidden));
    });
    const play = cont.querySelector('.tn-play');
    if(play){
      const lleno = cont.querySelector('.esc-barra-lleno');
      audio.src = 'audio/test-' + q.id + '.mp3';
      const icono = () => { play.innerHTML = '<i class="ti ' + (audio.paused ? 'ti-player-play' : 'ti-player-pause') + '" aria-hidden="true"></i>'; };
      audio.onplay = audio.onpause = audio.onended = icono;
      audio.ontimeupdate = () => { if(audio.duration) lleno.style.width = (100 * audio.currentTime / audio.duration) + '%'; };
      play.addEventListener('click', () => { if(audio.paused) audio.play(); else audio.pause(); });
    }
    sig.addEventListener('click', () => avanza(inp ? inp.value.trim() : elegida));
    cont.querySelector('.tn-nolose').addEventListener('click', () => avanza(null));
  }

  // puntos por nivel con lo respondido
  function puntos(){
    const p = {};
    NIVELES.forEach(n => { p[n] = { bien: 0, hechas: 0 }; });
    resp.forEach((r, k) => { const q = Q[k]; p[q.nivel].hechas++; if(acierta(q, r)) p[q.nivel].bien++; });
    return p;
  }

  function avanza(r){
    resp[i] = r;
    i++;
    const q = Q[i - 1];
    const finNivel = i === Q.length || Q[i].nivel !== q.nivel;
    if(finNivel){
      // dos niveles seguidos sin llegar a 2 de 3: no hace falta seguir
      const p = puntos(), k = NIVELES.indexOf(q.nivel);
      if(k > 0 && p[q.nivel].bien < 2 && p[NIVELES[k - 1]].bien < 2) return resultado();
    }
    if(i >= Q.length) return resultado();
    pregunta();
  }

  function resultado(){
    audio.pause();
    const p = puntos();
    let nivel = null, fallos = 0;
    for(const n of NIVELES){
      if(!p[n].hechas) break;
      if(p[n].bien >= 2){ nivel = n; fallos = 0; }
      else if(++fallos === 2) break;
    }
    nivel = nivel || 'A1';
    const enlace = OPCION_FORM[nivel] ? FORM_NIVEL + encodeURIComponent(OPCION_FORM[nivel]) : FORM;
    const barras = NIVELES.map(n => {
      const x = p[n];
      const pts = x.hechas ? [0, 1, 2].map(j => '<i class="' + (j < x.bien ? 'tn-si' : '') + '"></i>').join('') : '';
      return '<li' + (n === nivel ? ' class="tn-suyo"' : '') + '><b>' + n + '</b><span class="tn-puntos">' +
        (x.hechas ? pts + ' <small>' + x.bien + '/3</small>' : '<small>' + esc(T.noHecho) + '</small>') + '</span></li>';
    }).join('');
    const repaso = resp.map((r, k) => {
      const q = Q[k], bien = acierta(q, r);
      const frase = q.tipo === 'elige' || q.tipo === 'escribe' ? hueco(q.p, '…') : esc(q.p);
      return '<li class="' + (bien ? 'tn-bien' : 'tn-mal') + '"><span class="tn-r-niv">' + q.nivel + '</span>' +
        '<div><p lang="es">' + frase + '</p>' +
        (bien ? '<p><i class="ti ti-check" aria-hidden="true"></i> <span lang="es">' + esc(q.ok) + '</span></p>'
              : '<p><i class="ti ti-x" aria-hidden="true"></i> ' + esc(T.tuya) + ': ' + (r == null ? esc(T.nada) : '<span lang="es">' + esc(r) + '</span>') + '</p>' +
                '<p>' + esc(T.buena) + ': <b lang="es">' + esc(q.ok) + '</b></p>') +
        (q.tipo === 'escucha' ? '<p class="tn-r-trans" lang="es">«' + esc(q.lineas.map(l => l.es).join(' — ')) + '»</p>' : '') +
        '</div></li>';
    }).join('');
    cont.innerHTML = '<h2>' + esc(T.titulo) + '</h2>' +
      '<div class="topic-card tn-res">' +
        '<p class="tn-res-eti">' + esc(T.tuNivel) + '</p>' +
        '<p class="tn-res-nivel">' + nivel + '</p>' +
        '<p class="tn-res-txt">' + esc(T.niveles[nivel]) + '</p>' +
        '<p class="tn-res-nota">' + esc(T.orientativo) + '</p>' +
        '<h4>' + esc(T.porNivel) + '</h4><ul class="tn-tabla">' + barras + '</ul>' +
        '<p class="tn-res-botones"><button type="button" class="button button-secondary tn-ver" aria-expanded="false"><i class="ti ti-eye" aria-hidden="true"></i> <span>' + esc(T.verResp) + '</span></button>' +
        ' <button type="button" class="button button-secondary tn-otra"><i class="ti ti-refresh" aria-hidden="true"></i> ' + esc(T.repetir) + '</button></p>' +
        '<ol class="tn-repaso" hidden>' + repaso + '</ol>' +
      '</div>' +
      '<div class="tn-grupo">' +
        '<h3>' + esc(T.grupoTit) + '</h3>' +
        '<p>' + esc(T.grupoTxt) + '</p>' +
        '<p class="tn-grupo-botones"><a class="button tn-espera" href="' + esc(enlace) + '" target="_blank" rel="noopener noreferrer"><i class="ti ti-bell" aria-hidden="true"></i> ' + esc(T.espera) + '</a>' +
        ' <a class="tn-clases" href="' + bienvenida + '#grupos">' + esc(T.clases) + ' →</a></p>' +
      '</div>';
    const ver = cont.querySelector('.tn-ver');
    ver.addEventListener('click', () => {
      const ol = cont.querySelector('.tn-repaso');
      ol.hidden = !ol.hidden;
      ver.setAttribute('aria-expanded', String(!ol.hidden));
      ver.querySelector('span').textContent = ol.hidden ? T.verResp : T.ocultarResp;
    });
    cont.querySelector('.tn-otra').addEventListener('click', () => { inicio(); cont.scrollIntoView({ block: 'start' }); });
    cont.scrollIntoView({ block: 'start' });
  }

  inicio();
})();
