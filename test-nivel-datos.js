// Test de nivel (test-nivel-XX.html): las 15 preguntas, 3 por nivel, de la A1 a la C1.
// JSON puro tras «window.JN_TEST =»: el estudio (audios_web.py --solo-test) lo lee
// para grabar las escuchas con Lucía y Javi (audio/test-<id>.mp3).
// tipo: elige (opción) · escribe (hueco; pista = el verbo) · lectura (texto + opción)
//       · escucha (audio + opción). «trad» = traducción escondida de la pregunta
//       (solo en lectura y escucha: en gramática regalaría la respuesta).
window.JN_TEST = [
{"nivel": "A1", "tipo": "elige", "p": "Me llamo Ana y ___ de Italia.",
 "opciones": ["estoy", "soy", "tengo", "vivo"], "ok": "soy"},
{"nivel": "A1", "tipo": "escribe", "p": "Yo ___ dos hermanos y una hermana.", "pista": "tener", "ok": "tengo"},
{"nivel": "A1", "tipo": "escucha", "id": "a1",
 "lineas": [{"voz": "lucia", "es": "Hola, me llamo Lucía. Soy de Sevilla, pero vivo en Madrid. Trabajo en un hotel."}],
 "p": "¿Dónde vive Lucía?", "trad": {"en": "Where does Lucía live?", "it": "Dove vive Lucía?"},
 "opciones": ["En Sevilla.", "En Madrid.", "En un hotel."], "ok": "En Madrid."},

{"nivel": "A2", "tipo": "elige", "p": "Ayer ___ al cine con unos amigos.",
 "opciones": ["voy", "iba", "fui", "he ido"], "ok": "fui"},
{"nivel": "A2", "tipo": "escribe", "p": "A mis padres les ___ viajar.", "pista": "encantar", "ok": "encanta"},
{"nivel": "A2", "tipo": "lectura",
 "texto": "¡Hola, Marta! Por fin estoy en Valencia. El piso es pequeño, pero tiene mucha luz. Los primeros días llovió mucho y no salí de casa. Hoy, por fin, hace sol: esta tarde voy a ir a la playa con Pablo, un compañero de trabajo. ¡Y mañana empiezo un curso de cocina! Un beso, Elena.",
 "p": "¿Qué hizo Elena los primeros días?", "trad": {"en": "What did Elena do the first few days?", "it": "Che cosa ha fatto Elena i primi giorni?"},
 "opciones": ["Fue a la playa con Pablo.", "Se quedó en casa.", "Empezó un curso de cocina."], "ok": "Se quedó en casa."},

{"nivel": "B1", "tipo": "elige", "p": "Cuando ___ a casa, llámame.",
 "opciones": ["llegas", "llegues", "llegarás", "llegaste"], "ok": "llegues"},
{"nivel": "B1", "tipo": "escucha", "id": "b1",
 "lineas": [{"voz": "javi", "es": "Oye, ¿al final vienes a la cena del sábado?"},
            {"voz": "lucia", "es": "Me encantaría, pero tengo que trabajar hasta las diez. Si me esperáis, llego para el postre."}],
 "p": "¿Qué va a hacer Lucía el sábado?", "trad": {"en": "What is Lucía going to do on Saturday?", "it": "Che cosa farà Lucía sabato?"},
 "opciones": ["No va a ir a la cena.", "Va a llegar tarde a la cena.", "Va a preparar el postre."], "ok": "Va a llegar tarde a la cena."},
{"nivel": "B1", "tipo": "escribe", "p": "Llevo tres años ___ español y todavía me cuesta el subjuntivo.", "pista": "estudiar", "ok": "estudiando"},

{"nivel": "B2", "tipo": "elige", "p": "Si me ___ avisado antes, habría ido contigo.",
 "opciones": ["habías", "hubieras", "habrías", "hayas"], "ok": "hubieras"},
{"nivel": "B2", "tipo": "lectura",
 "texto": "Cuando empecé a teletrabajar, pensé que tendría mucho más tiempo libre. Nada más lejos de la realidad: como el ordenador está siempre a mano, acabo contestando correos a las once de la noche. El tráfico no lo echo de menos, eso desde luego; lo que sí echo de menos son las charlas con los compañeros a la hora del café.",
 "p": "En el texto, «nada más lejos de la realidad» quiere decir que…", "trad": {"en": "In the text, “nada más lejos de la realidad” means that…", "it": "Nel testo, «nada más lejos de la realidad» vuol dire che…"},
 "opciones": ["tiene más tiempo libre, como pensaba.", "le ha pasado justo lo contrario.", "vive lejos de la oficina."], "ok": "le ha pasado justo lo contrario."},
{"nivel": "B2", "tipo": "escribe", "p": "Mi madre me pidió que la ___ al llegar al aeropuerto.", "pista": "llamar", "ok": "llamara", "alt": ["llamase"]},

{"nivel": "C1", "tipo": "elige", "p": "Marta siempre llega tarde, pero hoy por fin ha venido a la cena. Bueno, ___.",
 "opciones": ["a quien madruga, Dios le ayuda", "más vale tarde que nunca", "en boca cerrada no entran moscas"], "ok": "más vale tarde que nunca"},
{"nivel": "C1", "tipo": "escucha", "id": "c1",
 "lineas": [{"voz": "javi", "es": "El piso no está mal, la verdad. Pero entre que es un quinto sin ascensor y que el casero no da señales de vida cuando se rompe algo… no sé, me lo estoy pensando."}],
 "p": "¿Qué piensa Javi del piso?", "trad": {"en": "What does Javi think about the flat?", "it": "Che cosa pensa Javi dell'appartamento?"},
 "opciones": ["Le encanta y lo va a alquilar.", "No está seguro de alquilarlo.", "Ya lo ha alquilado, pero se arrepiente."], "ok": "No está seguro de alquilarlo."},
{"nivel": "C1", "tipo": "lectura",
 "texto": "Pese a que el ayuntamiento la presentó a bombo y platillo, la nueva línea de autobús ha pasado sin pena ni gloria: tres meses después, apenas la usan unos pocos vecinos, y la mayoría ni siquiera sabe por dónde pasa.",
 "p": "¿Qué ha pasado con la nueva línea de autobús?", "trad": {"en": "What has happened with the new bus line?", "it": "Che cosa è successo con la nuova linea dell'autobus?"},
 "opciones": ["Ha tenido mucho éxito entre los vecinos.", "Casi nadie la usa.", "Todavía no ha empezado a funcionar."], "ok": "Casi nadie la usa."}
];
