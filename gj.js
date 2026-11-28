const bancoActividadesGJ = [
    {
        tipo: "opcion",
        tituloConsigna:
            "AL CONJUGAR EL VERBO PROTEGER EN PRIMERA PERSONA DEL SINGULAR DEL PRESENTE DE INDICATIVO, LA FORMA CORRECTA ES:",
        pregunta: "«Yo ______ la naturaleza»",
        opciones: ["protego", "protejo", "protegió"],
        correcta: 1,
        retroalimentacionPorOpcion: [
            "¡Fíjate en cómo suena! Si escribes «protego» con G, suena suave como en gato o lago. Para mantener el sonido fuerte de proteger antes de la O, debes cambiar la G por J («protejo»).",
            "¡Exacto! Los verbos terminados en -ger y -gir cambian la G por J delante de las vocales A y O para conservar su sonido fuerte.",
            "¡Casi! No hace falta agregar una I en medio. Basta con reemplazar la G por la J directamente antes de la O («protejo») para que la palabra suene fuerte y natural."
        ]
    },
    {
        tipo: "opcion",
        tituloConsigna: "ELIJA LA PALABRA CORRECTA SEGÚN EL CONTEXTO",
        pregunta:
            "«El médico tuvo que ______ una enorme cantidad de medicamentos para curar la infección, aunque el paciente no quería ______ ningún líquido».",
        opciones: ["ingerir / injerir", "injerir / ingerir", "ingerir / ingerir"],
        correcta: 2,
        retroalimentacionPorOpcion: [
            "¡Acertaste la primera! En el segundo espacio también va «ingerir» con G, porque habla de tomar líquidos. Recuerda que «injerir» con J significa entrometerse en asuntos ajenos (de ahí viene la palabra injerencia).",
            "¡Acertaste la segunda! Para recordar la diferencia, asocia inGerir (con G) con la garganta y la gastronomía (tragar comida o medicinas), e inJerir (con J) con meter la nariz en asuntos ajenos.",
            "¡Muy bien! «Ingerir» con G significa tragar o introducir alimentos, bebidas o medicinas por la boca."
        ]
    },
    {
        tipo: "opcion",
        tituloConsigna:
            "COMPLETE LA PALABRA EQUIPA_E (CONJUNTO DE MALETAS QUE SE LLEVAN EN UN VIAJE). ¿QUÉ LETRA CORRESPONDE?",
        pregunta: "EQUIPA_E",
        esTerminoCorto: true,
        definicionDebajo: "“Conjunto de maletas que se llevan en un viaje”",
        opciones: ["G", "J"],
        correcta: 1,
        retroalimentacionPorOpcion: [
            "¡Ojo con el sonido! Si pones G y U (equipague), suena suave como en juguete o merengue. Para lograr el sonido fuerte al final de palabras en -aje (como viaje o equipaje), usa siempre la J sin necesidad de la u.",
            "¡Excelente! Todas las palabras que terminan en -aje (equipaje, viaje, paisaje, garaje) se escriben siempre con J."
        ]
    },
    {
        tipo: "escritura",
        permiteSinErrores: true,
        tituloConsigna: "LA RECETA MÉDICA",
        subconsigna:
            "Si detectas algún error ortográfico escribe la oración corregida; si está bien escrita, pulsa «Mensaje sin errores»:",
        pregunta:
            "«Para preparar la solución debes agitar bien el frasco, pero ten cuidado de no ingerir demasiada cantidad o te hará daño.»",
        fraseCorrectaMostrar:
            "«Para preparar la solución debes agitar bien el frasco, pero ten cuidado de no ingerir demasiada cantidad o te hará daño.»",
        fraseEsperada:
            "Para preparar la solución debes agitar bien el frasco, pero ten cuidado de no ingerir demasiada cantidad o te hará daño.",
        explicacion:
            "¡Mensaje 100 % correcto! Agitar va con G e ingerir (introducir alimento o medicina por la boca) también va con G (a diferencia de injerir con J, que significa entrometerse).",
        imagenResultado: "SOLUCIÓN.png",
        altImagen: "Ilustración de solución médica para agitar y no ingerir en exceso"
    },
    {
        tipo: "fichas",
        tituloConsigna: "CAMBIO DE G A J (VERBO BASE: ELEGIR)",
        subconsigna: "Conjuga en presente (primera persona singular):",
        pregunta: "«Hoy yo eli___ mi propio camino profesional».",
        opciones: ["[ GO ]", "[ JO ]"],
        correcta: 1,
        tituloCorrecto: "Ficha ganadora: ✅",
        tituloIncorrecto: "Consejo de aprendizaje 💡",
        mensajeCorrecto:
            "¡Muy bien! Los verbos terminados en -gir (elegir, dirigir, exigir) cambian la G por J delante de la O para conservar su sonido fuerte («elijo»).",
        mensajeIncorrecto:
            "¡Escucha cómo suena! Si dejas la G antes de la O (eligo), suena suave como en amigo o jugo. Para conservar el sonido fuerte de elegir, muta la G por una J antes de O o A («elijo», dirijo, exijo). Ficha ganadora: [ JO ] → elijo."
    },
    {
        tipo: "poema_arrastre_gj",
        tituloConsigna: "ACTIVIDAD: PON LA LETRA CORRECTA",
        subconsigna: "Arrastra las letras [ G ] o [ J ] hasta cada casilla numerada (también puedes tocar una letra y luego tocar la casilla):",
        pregunta: "Completa las 13 casillas ortográficas del poema.",
        respuestas: {
            1: "J",
            2: "J",
            3: "G",
            4: "G",
            5: "J",
            6: "G",
            7: "J",
            8: "J",
            9: "J",
            10: "G",
            11: "J",
            12: "G",
            13: "G"
        },
        explicacion:
            "Solución: (1) jardín, (2) lejano, (3) gigante, (4) girasol, (5) tijera, (6) ágil, (7) mensajero, (8) reloj, (9) joyero, (10) genio, (11) paisaje, (12) magia, (13) alegría."
    },
    {
        tipo: "detective_gj",
        tituloConsigna: "ACTIVIDAD: EL DETECTIVE ORTOGRÁFICO",
        subconsigna: "Haz clic sobre los bloques resaltados para inspeccionar el informe y corregir únicamente las 5 palabras con error:",
        pregunta: "Encuentra y corrige los 5 errores ortográficos escondidos en el texto.",
        totalErrores: 5,
        segmentos: [
            "Ayer por la tarde, el ",
            { texto: "jefe", error: false },
            " de ",
            { texto: "ingeniería", error: false },
            " emprendió un largo ",
            { texto: "viaje", error: false },
            " hacia la ",
            { texto: "región", error: false },
            " norte para supervisar un proyecto ",
            { texto: "urgente", error: false },
            ". Al llegar al ",
            { texto: "garaje", error: false },
            " del edificio principal, notó que la ",
            { texto: "cerrajería", error: false },
            " estaba dañada y que alguien había dejado una ",
            { texto: "caja", error: false },
            " con documentos de ",
            {
                texto: "espionage",
                error: true,
                correccion: "espionaje",
                ficha: "Ficha ganadora: ✅ [ espionage → espionaje ]. Todas las palabras terminadas en -aje se escriben siempre con J."
            },
            " cerca de un ",
            { texto: "reloj", error: false },
            " antiguo. De inmediato, un ",
            { texto: "agente", error: false },
            " muy ",
            { texto: "ágil", error: false },
            " logró ",
            {
                texto: "protejer",
                error: true,
                correccion: "proteger",
                ficha: "Ficha ganadora: ✅ [ protejer → proteger ]. Todos los verbos terminados en -ger y -gir se escriben con G (excepto tejer y crujir)."
            },
            " la evidencia antes de que un ",
            { texto: "extranjero", error: false },
            " pudiera ",
            {
                texto: "dirijir",
                error: true,
                correccion: "dirigir",
                ficha: "Ficha ganadora: ✅ [ dirijir → dirigir ]. Los verbos terminados en -gir llevan G en el infinitivo."
            },
            " el ",
            { texto: "equipaje", error: false },
            " sospechoso hacia la salida de ",
            { texto: "emergencia", error: false },
            ", evitando así una ",
            {
                texto: "trajedia",
                error: true,
                correccion: "tragedia",
                ficha: "Ficha ganadora: ✅ [ trajedia → tragedia ]. Se escribe con G (del latín tragoedia)."
            },
            " en la ",
            {
                texto: "ajencia",
                error: true,
                correccion: "agencia",
                ficha: "Ficha ganadora: ✅ [ ajencia → agencia ]. Es una de las excepciones a las palabras que empiezan por aje- (agencia, agenda, agente llevan G)."
            },
            " central."
        ],
        explicacion:
            "¡Caso resuelto! Corregiste las 5 palabras con error: espionaje (-aje), proteger (-ger), dirigir (-gir), tragedia y agencia."
    }
];

function mezclarArray(arr) {
    const copia = [...arr];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

const preguntas = mezclarArray(bancoActividadesGJ);

let usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
if (!usuario) window.location.href = "index.html";

if (!usuario.progreso) usuario.progreso = { bv: 0, csz: 0, gj: 0, h: 0 };
if (!usuario.estadoGJ) usuario.estadoGJ = { preguntaActual: 0, aciertos: 0, errores: 0 };
if (!usuario.estadisticas) {
    usuario.estadisticas = {
        bv: { aciertos: 0, errores: 0 },
        csz: { aciertos: 0, errores: 0 },
        gj: { aciertos: 0, errores: 0 },
        h: { aciertos: 0, errores: 0 }
    };
}
if (!usuario.estadisticas.gj) usuario.estadisticas.gj = { aciertos: 0, errores: 0 };

let indice = 0;
usuario.estadoGJ.preguntaActual = 0;

let respuestaSeleccionada = null;
let opcionesActuales = [];
let indiceCorrectoActual = 0;
let aciertosRonda = 0;
let respondidaActual = false;
let respuestasPoemaUsuario = {};

const tituloConsignaElemento = document.getElementById("tituloConsigna");
const subconsignaElemento = document.getElementById("subconsigna");
const preguntaElemento = document.getElementById("pregunta");
const definicionDebajoCajita = document.getElementById("definicionDebajoCajita");
const opcionesElemento = document.getElementById("opciones");
const btnAceptar = document.getElementById("btnAceptar");
const btnContinuar = document.getElementById("btnContinuar");

function normalizarOracion(texto) {
    return (texto || "")
        .replace(/[«»"“”]/g, "")
        .replace(/\s+/g, " ")
        .replace(/\s+([,.;:!?])/g, "$1")
        .trim()
        .toLowerCase();
}

function guardar(mostrarNotificacion = true) {
    localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
    localStorage.setItem("usuarioTipika", JSON.stringify(usuario));

    const correoObj = (usuario.correo || usuario.email || "").trim().toLowerCase();
    if (correoObj) {
        ["usuarios", "usuariosTipika", "listaUsuarios"].forEach((clave) => {
            try {
                const raw = localStorage.getItem(clave);
                if (!raw) return;
                const lista = JSON.parse(raw);
                if (Array.isArray(lista)) {
                    const idx = lista.findIndex(
                        (u) => u && (u.correo || u.email || "").trim().toLowerCase() === correoObj
                    );
                    if (idx !== -1) {
                        lista[idx] = { ...lista[idx], ...usuario };
                        localStorage.setItem(clave, JSON.stringify(lista));
                    }
                }
            } catch (e) {}
        });
    }

    if (window.TipikaLogros) {
        TipikaLogros.verificarLogros(usuario, { mostrarInmediato: mostrarNotificacion });
    }
}

function registrarResultadoPregunta(esCorrecta) {
    if (esCorrecta) {
        aciertosRonda++;
        usuario.estadoGJ.aciertos = (usuario.estadoGJ.aciertos || 0) + 1;
        if (window.TipikaLogros) {
            TipikaLogros.registrarRespuestaActividad(usuario, { modulo: "gj", esCorrecta: true });
        }
        usuario.estadisticas.gj.aciertos = (usuario.estadisticas.gj.aciertos || 0) + 1;
        usuario.aciertos = (usuario.aciertos || 0) + 1;
        usuario.puntos = (usuario.puntos || 0) + 10;
    } else {
        usuario.estadoGJ.errores = (usuario.estadoGJ.errores || 0) + 1;
        if (window.TipikaLogros) {
            TipikaLogros.registrarRespuestaActividad(usuario, { modulo: "gj", esCorrecta: false });
        }
        usuario.estadisticas.gj.errores = (usuario.estadisticas.gj.errores || 0) + 1;
        usuario.errores = (usuario.errores || 0) + 1;
    }

    usuario.estadoGJ.preguntaActual = indice + 1;
    usuario.progreso.gj = Math.max(
        usuario.progreso.gj || 0,
        Math.round(((indice + 1) / preguntas.length) * 100)
    );

    if (window.TipikaRacha) {
        TipikaRacha.registrarEjercicioModulo(usuario);
    }

    guardar();
    actualizarBarra();
}

function cargarPregunta() {
    respuestaSeleccionada = null;
    opcionesActuales = [];
    respondidaActual = false;
    respuestasPoemaUsuario = {};
    btnAceptar.classList.remove("oculto");
    btnAceptar.disabled = true;
    btnContinuar.classList.add("oculto");

    const panel = document.getElementById("panelResultado");
    const fraseCorrectaBox = document.getElementById("fraseCorrectaBox");
    const imagenResultadoBox = document.getElementById("imagenResultadoBox");

    panel.classList.add("oculto");
    fraseCorrectaBox.classList.add("oculto");
    fraseCorrectaBox.innerHTML = "";
    imagenResultadoBox.classList.add("oculto");
    imagenResultadoBox.innerHTML = "";

    const actual = preguntas[indice];

    tituloConsignaElemento.textContent = `${indice + 1}. ${actual.tituloConsigna || "ELIGE LA OPCIÓN CORRECTA"}`;

    if (actual.subconsigna) {
        subconsignaElemento.textContent = actual.subconsigna;
        subconsignaElemento.classList.remove("oculto");
    } else {
        subconsignaElemento.textContent = "";
        subconsignaElemento.classList.add("oculto");
    }

    preguntaElemento.textContent = actual.pregunta;
    preguntaElemento.className = actual.esTerminoCorto
        ? "cajita-enunciado-pregunta es-termino-corto"
        : "cajita-enunciado-pregunta";

    if (actual.definicionDebajo) {
        definicionDebajoCajita.textContent = actual.definicionDebajo;
        definicionDebajoCajita.classList.remove("oculto");
    } else {
        definicionDebajoCajita.textContent = "";
        definicionDebajoCajita.classList.add("oculto");
    }

    opcionesElemento.innerHTML = "";
    opcionesElemento.className = actual.tipo === "fichas" ? "contenedor-fichas" : "";

    if (actual.tipo === "poema_arrastre_gj") {
        renderizarPoemaArrastreGJ(actual);
    } else if (actual.tipo === "detective_gj") {
        btnAceptar.classList.add("oculto");
        renderizarDetectiveGJ(actual);
    } else if (actual.tipo === "escritura") {
        const contenedorInput = document.createElement("div");
        contenedorInput.className = "zona-escritura-respuesta";

        const label = document.createElement("label");
        label.className = "label-escritura-respuesta";
        label.setAttribute("for", "inputFraseCorregida");
        label.textContent = "Escribe aquí la frase correcta:";

        const textarea = document.createElement("textarea");
        textarea.id = "inputFraseCorregida";
        textarea.className = "input-frase-corregida";
        textarea.placeholder = actual.permiteSinErrores
            ? "Escribe la oración aquí o pulsa «Mensaje sin errores»..."
            : "Escribe la oración completa con las palabras corregidas...";
        textarea.rows = 3;

        textarea.addEventListener("input", () => {
            btnAceptar.disabled = textarea.value.trim().length === 0;
        });

        contenedorInput.appendChild(label);
        contenedorInput.appendChild(textarea);

        if (actual.permiteSinErrores) {
            const extraWrap = document.createElement("div");
            extraWrap.className = "acciones-escritura-extra";

            const btnSinErrores = document.createElement("button");
            btnSinErrores.type = "button";
            btnSinErrores.id = "btnMensajeSinErrores";
            btnSinErrores.className = "btn-mensaje-sin-errores";
            btnSinErrores.textContent = "Mensaje sin errores";

            btnSinErrores.addEventListener("click", () => {
                evaluarRespuesta(true);
            });

            extraWrap.appendChild(btnSinErrores);
            contenedorInput.appendChild(extraWrap);
        }

        opcionesElemento.appendChild(contenedorInput);
    } else {
        const opcionesPreparadas = actual.opciones.map((texto, i) => ({
            texto,
            indiceOriginal: i,
            esCorrecta: i === actual.correcta
        }));

        if (actual.tipo !== "fichas") {
            for (let i = opcionesPreparadas.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [opcionesPreparadas[i], opcionesPreparadas[j]] = [
                    opcionesPreparadas[j],
                    opcionesPreparadas[i]
                ];
            }
        }

        opcionesActuales = opcionesPreparadas;
        indiceCorrectoActual = opcionesPreparadas.findIndex((op) => op.esCorrecta);

        opcionesPreparadas.forEach((opcion, posicion) => {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.textContent = opcion.texto;
            boton.className = actual.tipo === "fichas" ? "opcion ficha-silaba" : "opcion";

            boton.addEventListener("click", () => {
                document.querySelectorAll(".opcion").forEach((o) => {
                    o.classList.remove("seleccionada");
                });

                boton.classList.add("seleccionada");
                respuestaSeleccionada = posicion;
                btnAceptar.disabled = false;
            });

            opcionesElemento.appendChild(boton);
        });
    }

    actualizarBarra();
}

function renderizarPoemaArrastreGJ(actual) {
    let letraSeleccionadaToque = null;

    const banco = document.createElement("div");
    banco.className = "banco-letras-arrastre";

    ["G", "J"].forEach((letra) => {
        const ficha = document.createElement("div");
        ficha.className = "ficha-arrastre-gj";
        ficha.textContent = letra;
        ficha.draggable = true;

        ficha.addEventListener("dragstart", (e) => {
            e.dataTransfer.setData("text/plain", letra);
        });

        ficha.addEventListener("click", () => {
            banco.querySelectorAll(".ficha-arrastre-gj").forEach((f) => f.classList.remove("seleccionada-toque"));
            ficha.classList.add("seleccionada-toque");
            letraSeleccionadaToque = letra;
        });

        banco.appendChild(ficha);
    });

    const poemaBox = document.createElement("div");
    poemaBox.className = "contenedor-poema-gj";
    poemaBox.innerHTML = `
        <p>En un <span class="casilla-drop-gj" data-num="1">(1)</span>ardín muy le<span class="casilla-drop-gj" data-num="2">(2)</span>ano, vivía un <span class="casilla-drop-gj" data-num="3">(3)</span>igante muy sano. Cuidaba un gran <span class="casilla-drop-gj" data-num="4">(4)</span>irasol, bajo los rayos del sol.</p>
        <p>Con su vieja ti<span class="casilla-drop-gj" data-num="5">(5)</span>era de plata, cortaba la hierba más grata. Llegaba un á<span class="casilla-drop-gj" data-num="6">(6)</span>il mensa<span class="casilla-drop-gj" data-num="7">(7)</span>ero, trayendo un relo<span class="casilla-drop-gj" data-num="8">(8)</span> de <span class="casilla-drop-gj" data-num="9">(9)</span>oyero.</p>
        <p>El buen <span class="casilla-drop-gj" data-num="10">(10)</span>enio del bosque encantado, miraba el paisa<span class="casilla-drop-gj" data-num="11">(11)</span>e dorado. Qué hermosa es la ma<span class="casilla-drop-gj" data-num="12">(12)</span>ia del día, llena de luz y ale<span class="casilla-drop-gj" data-num="13">(13)</span>ría.</p>
    `;

    function asignarLetraCasilla(casilla, letra) {
        if (respondidaActual) return;
        const num = casilla.dataset.num;
        respuestasPoemaUsuario[num] = letra;
        casilla.textContent = letra;
        casilla.classList.add("llena");

        const totalLlenas = Object.keys(respuestasPoemaUsuario).length;
        btnAceptar.disabled = totalLlenas < 13;
    }

    poemaBox.querySelectorAll(".casilla-drop-gj").forEach((casilla) => {
        casilla.addEventListener("dragover", (e) => {
            e.preventDefault();
            casilla.classList.add("over");
        });

        casilla.addEventListener("dragleave", () => {
            casilla.classList.remove("over");
        });

        casilla.addEventListener("drop", (e) => {
            e.preventDefault();
            casilla.classList.remove("over");
            const letra = e.dataTransfer.getData("text/plain");
            if (letra === "G" || letra === "J") {
                asignarLetraCasilla(casilla, letra);
            }
        });

        casilla.addEventListener("click", () => {
            if (letraSeleccionadaToque) {
                asignarLetraCasilla(casilla, letraSeleccionadaToque);
            }
        });
    });

    opcionesElemento.appendChild(banco);
    opcionesElemento.appendChild(poemaBox);
}

function renderizarDetectiveGJ(actual) {
    const textoBox = document.createElement("div");
    textoBox.className = "contenedor-detective-gj";

    const feedbackBox = document.createElement("div");
    feedbackBox.className = "feedback-inmediato-bv oculto";
    feedbackBox.style.marginTop = "14px";

    const contadorBox = document.createElement("div");
    contadorBox.className = "contador-detective";
    contadorBox.textContent = `Errores encontrados: 0 de ${actual.totalErrores}`;

    let corregidos = 0;

    actual.segmentos.forEach((seg) => {
        if (typeof seg === "string") {
            textoBox.appendChild(document.createTextNode(seg));
        } else {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "bloque-palabra-detective";
            btn.textContent = `[ ${seg.texto} ]`;

            btn.addEventListener("click", () => {
                if (!seg.error) {
                    btn.classList.add("revisada-ok");
                    feedbackBox.textContent = `«${seg.texto}»: Esta palabra está bien escrita.`;
                    feedbackBox.className = "feedback-inmediato-bv warn";
                    return;
                }

                if (btn.classList.contains("corregida-ganadora")) return;

                btn.classList.add("corregida-ganadora");
                btn.textContent = `[ ${seg.correccion} ] ✅`;
                corregidos++;
                contadorBox.textContent = `Errores encontrados: ${corregidos} de ${actual.totalErrores}`;

                feedbackBox.textContent = seg.ficha;
                feedbackBox.className = "feedback-inmediato-bv ok";

                if (corregidos >= actual.totalErrores && !respondidaActual) {
                    respondidaActual = true;
                    const panel = document.getElementById("panelResultado");
                    const titulo = document.getElementById("tituloResultado");
                    const explicacion = document.getElementById("explicacion");

                    panel.classList.remove("oculto");
                    panel.className = "panel correcto";
                    titulo.textContent = "¡Detective ejemplar! ✅";
                    explicacion.textContent = actual.explicacion;

                    registrarResultadoPregunta(true);
                    btnContinuar.classList.remove("oculto");
                }
            });

            textoBox.appendChild(btn);
        }
    });

    opcionesElemento.appendChild(textoBox);
    opcionesElemento.appendChild(contadorBox);
    opcionesElemento.appendChild(feedbackBox);
}

function evaluarRespuesta(esSinErroresDirecto = false) {
    if (respondidaActual) return;
    respondidaActual = true;

    const actual = preguntas[indice];
    const panel = document.getElementById("panelResultado");
    const titulo = document.getElementById("tituloResultado");
    const explicacion = document.getElementById("explicacion");
    const fraseCorrectaBox = document.getElementById("fraseCorrectaBox");
    const imagenResultadoBox = document.getElementById("imagenResultadoBox");

    let esCorrecta = false;
    let textoRetroalimentacion = "";

    if (actual.tipo === "poema_arrastre_gj") {
        let aciertosCasillas = 0;
        document.querySelectorAll(".casilla-drop-gj").forEach((casilla) => {
            const num = casilla.dataset.num;
            const esperada = actual.respuestas[num];
            const puesta = respuestasPoemaUsuario[num];
            if (puesta === esperada) {
                aciertosCasillas++;
                casilla.classList.add("correcta");
            } else {
                casilla.classList.add("incorrecta");
                casilla.textContent = esperada;
            }
        });
        esCorrecta = aciertosCasillas === 13;
        titulo.textContent = esCorrecta
            ? "¡Poema completado a la perfección! ✅"
            : `Acertaste ${aciertosCasillas} de 13 casillas 💡`;
        textoRetroalimentacion = actual.explicacion;
    } else if (actual.tipo === "escritura") {
        const textarea = document.getElementById("inputFraseCorregida");
        const btnSinErrores = document.getElementById("btnMensajeSinErrores");
        const respuestaUsuario = textarea ? textarea.value : "";

        if (esSinErroresDirecto) {
            esCorrecta = true;
        } else {
            esCorrecta =
                normalizarOracion(respuestaUsuario) === normalizarOracion(actual.fraseEsperada);
        }

        if (textarea) {
            textarea.disabled = true;
            if (!esSinErroresDirecto) {
                textarea.classList.add(esCorrecta ? "estado-correcto" : "estado-incorrecto");
            }
        }

        if (btnSinErrores) {
            btnSinErrores.disabled = true;
            btnSinErrores.classList.add("correcta");
        }

        titulo.textContent = esCorrecta ? "Respuesta correcta: ✅" : "Consejo 💡";
        textoRetroalimentacion = actual.explicacion;

        if (actual.fraseCorrectaMostrar) {
            fraseCorrectaBox.innerHTML = `<strong>Frase correcta:</strong> ${actual.fraseCorrectaMostrar}`;
            fraseCorrectaBox.classList.remove("oculto");
        }

        if (actual.imagenResultado) {
            imagenResultadoBox.innerHTML = `<img src="${actual.imagenResultado}" alt="${actual.altImagen || "Ilustración ortográfica"}">`;
            imagenResultadoBox.classList.remove("oculto");
        }
    } else {
        const opciones = document.querySelectorAll(".opcion");
        opciones.forEach((o) => (o.disabled = true));

        if (opciones[indiceCorrectoActual]) {
            opciones[indiceCorrectoActual].classList.add("correcta");
        }

        esCorrecta = respuestaSeleccionada === indiceCorrectoActual;
        const opcionElegidaObj = opcionesActuales[respuestaSeleccionada];

        if (!esCorrecta && opciones[respuestaSeleccionada]) {
            opciones[respuestaSeleccionada].classList.add("incorrecta");
        }

        if (actual.retroalimentacionPorOpcion && opcionElegidaObj) {
            titulo.textContent = esCorrecta ? "Respuesta correcta: ✅" : "Consejo 💡";
            textoRetroalimentacion =
                actual.retroalimentacionPorOpcion[opcionElegidaObj.indiceOriginal];
        } else if (esCorrecta) {
            titulo.textContent = actual.tituloCorrecto || "Respuesta correcta: ✅";
            textoRetroalimentacion = actual.mensajeCorrecto || "";
        } else {
            titulo.textContent = actual.tituloIncorrecto || "Consejo 💡";
            textoRetroalimentacion = actual.mensajeIncorrecto || "";
        }
    }

    panel.classList.remove("oculto");
    panel.className = esCorrecta ? "panel correcto" : "panel error";
    explicacion.textContent = textoRetroalimentacion;

    registrarResultadoPregunta(esCorrecta);

    btnAceptar.disabled = true;
    btnContinuar.classList.remove("oculto");
}

btnAceptar.addEventListener("click", () => {
    evaluarRespuesta(false);
});

btnContinuar.addEventListener("click", () => {
    indice++;

    if (indice >= preguntas.length) {
        usuario.progreso.gj = 100;
        usuario.estadoGJ.preguntaActual = 0;

        if (window.TipikaLogros) {
            TipikaLogros.registrarModuloFinalizado(
                usuario,
                "gj",
                aciertosRonda >= preguntas.length
            );
        }

        if (window.TipikaRacha) {
            TipikaRacha.registrarModuloCompletado(usuario, { silenciarLogros: true });
        }

        guardar(false);
        alert("¡Has completado el módulo G/J!");
        window.location.href = "inicio.html";
        return;
    }

    cargarPregunta();
});

function actualizarBarra() {
    const respondidas = usuario.estadoGJ.preguntaActual;
    const porcentaje = Math.round((respondidas / preguntas.length) * 100);

    document.getElementById("contador").textContent =
        `Pregunta ${indice + 1} de ${preguntas.length}`;
    document.getElementById("porcentaje").textContent = `${porcentaje}%`;
    document.getElementById("barraInterna").style.width = `${porcentaje}%`;
}

// ==========================================================================
// CONTROL DE LOS 2 PASOS EXPLICATIVOS PREVIOS (USO G -> USO J -> ACTIVIDAD)
// ==========================================================================
const vistaIntroModulo = document.getElementById("vistaIntroModulo");
const vistaActividadModulo = document.getElementById("vistaActividadModulo");
const cardLetraG = document.getElementById("cardLetraG");
const cardLetraJ = document.getElementById("cardLetraJ");
const indicadorPasoIntro = document.getElementById("indicadorPasoIntro");
const btnAnteriorLetra = document.getElementById("btnAnteriorLetra");
const btnSiguienteLetra = document.getElementById("btnSiguienteLetra");
const btnIniciarActividadModulo = document.getElementById("btnIniciarActividadModulo");

function detenerVideoIntro() {
    const iframe = document.getElementById("iframeVideoModulo");
    if (iframe) {
        const srcActual = iframe.src;
        iframe.src = srcActual;
    }
}

function mostrarPasoIntro(paso) {
    detenerVideoIntro();
    if (paso === 1) {
        cardLetraG.classList.remove("oculto");
        cardLetraJ.classList.add("oculto");
        btnAnteriorLetra.classList.add("oculto");
        btnSiguienteLetra.classList.remove("oculto");
        btnIniciarActividadModulo.classList.add("oculto");
        if (indicadorPasoIntro) indicadorPasoIntro.textContent = "Letra 1 de 2";
    } else {
        cardLetraG.classList.add("oculto");
        cardLetraJ.classList.remove("oculto");
        btnAnteriorLetra.classList.remove("oculto");
        btnSiguienteLetra.classList.add("oculto");
        btnIniciarActividadModulo.classList.remove("oculto");
        if (indicadorPasoIntro) indicadorPasoIntro.textContent = "Letra 2 de 2";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
}

if (btnSiguienteLetra) btnSiguienteLetra.addEventListener("click", () => mostrarPasoIntro(2));
if (btnAnteriorLetra) btnAnteriorLetra.addEventListener("click", () => mostrarPasoIntro(1));

function iniciarActividadModulo() {
    detenerVideoIntro();
    if (vistaIntroModulo) vistaIntroModulo.classList.add("oculto");
    if (vistaActividadModulo) vistaActividadModulo.classList.remove("oculto");
    cargarPregunta();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

if (btnIniciarActividadModulo && vistaIntroModulo && vistaActividadModulo) {
    btnIniciarActividadModulo.addEventListener("click", iniciarActividadModulo);
} else {
    cargarPregunta();
}