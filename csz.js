const bancoActividadesCSZ = [
    {
        tipo: "opcion",
        tituloConsigna: "EN LA ORACIÓN ¿CUÁL ES LA OPCIÓN ADECUADA?",
        pregunta:
            "«Me ______ muy orgulloso de haber alcanzado el cien por ______ de los objetivos del semestre».",
        opciones: ["ciento / siento", "siento / ciento", "siento / siento"],
        correcta: 1,
        retroalimentacionPorOpcion: [
            "¡Las invertiste! Recuerda: S de sentimiento (siento) y C de cien (ciento).",
            "¡Perfecto! «Siento» con S viene de sentir (emociones) y «ciento» con C equivale a cien (cantidad).",
            "¡Acertaste en la emoción («siento»)! Para el segundo espacio, como hablas de números (100%), usa la C de cien («ciento»)."
        ]
    },
    {
        tipo: "opcion",
        tituloConsigna: "SELECCIONE LA OPCIÓN QUE COMPLETA ADECUADAMENTE LA FRASE",
        pregunta:
            "«En la antigüedad, los nobles solían ______ ciervos en los bosques reales, mientras que hoy preferimos ______ acuerdos de paz».",
        opciones: ["casar / cazar", "cazar / casar"],
        correcta: 1,
        retroalimentacionPorOpcion: [
            "¡Las pusiste al revés! Para recordar la diferencia, asocia la Z de cazar con el zarpazo de un animal, y la S de casar con sellar una unión o matrimonio.",
            "¡Muy bien! «Cazar» con Z es perseguir animales y «casar» con S es unir, contraer matrimonio o hacer coincidir acuerdos."
        ]
    },
    {
        tipo: "opcion",
        tituloConsigna: "¿CUÁL ES LA LETRA CORRECTA PARA COMPLETAR LA PALABRA _APATO Y SU PLURAL DERIVADO _APATILLA?",
        pregunta: "_APATO / _APATILLA",
        esTerminoCorto: true,
        opciones: [
            "Con S (sapato / sapatilla)",
            "Con C (capato / capatilla)",
            "Con Z (zapato / zapatilla)"
        ],
        correcta: 2,
        retroalimentacionPorOpcion: [
            "Aunque en nuestro acento suene igual por el seseo, en español se escribe con Z («zapato»). Recuerda este truco: si la palabra original lleva Z, sus derivados la conservan (como zapato → zapatilla).",
            "¡Ojo con el sonido! La letra C delante de la vocal A suena fuerte como una K (ca-pa-to, como en casa). Para lograr el sonido suave delante de la A, siempre debes usar la Z («zapato»).",
            "¡Excelente! «Zapato» se escribe con Z y toda su familia de palabras (zapatilla, zapatero, zapatería) conserva esa misma letra."
        ]
    },
    {
        tipo: "escritura",
        tituloConsigna: "EL PLAN DE FIN DE SEMANA",
        subconsigna: "Escribe la oración corrigiendo las palabras con error ortográfico:",
        pregunta:
            "«Mañana vamos al campo a casar patos silvestres, pero primero debo cocer el botón de mi chaqueta porque se cayó.»",
        fraseCorrectaMostrar:
            "«Mañana vamos al campo a cazar patos silvestres, pero primero debo coser el botón de mi chaqueta porque se cayó.»",
        fraseEsperada:
            "Mañana vamos al campo a cazar patos silvestres, pero primero debo coser el botón de mi chaqueta porque se cayó.",
        explicacion:
            "(1) casar → cazar: Casar (con S) es contraer matrimonio; cazar (con Z) es perseguir animales. (2) cocer → coser: Cocer (con C) es cocinar alimentos con calor; coser (con S) es unir telas o botones con hilo y aguja.",
        imagenResultado: "COSER COCER.png",
        altImagen: "Diferencia visual entre coser con aguja e hilo y cocer alimentos en una olla"
    },
    {
        tipo: "fichas",
        tituloConsigna: "CAMBIO DE Z A C (VERBO BASE: EMPEZAR)",
        subconsigna: "Conjuga en pasado (primera persona singular):",
        pregunta: "«Ayer yo empe___ a estudiar para el examen final».",
        opciones: ["[ ZÉ ]", "[ CÉ ]"],
        correcta: 1,
        tituloCorrecto: "Ficha ganadora: ✅",
        mensajeCorrecto:
            "¡Excelente! En español la letra Z nunca se escribe delante de las vocales E o I, por lo que muta obligatoriamente a C («empecé»).",
        mensajeIncorrecto:
            "¡Buena lógica al mantener la Z de empezar! Sin embargo, en español la Z nunca va delante de la E ni de la I. Siempre que un verbo termine en -zar (empezar, cruzar, abrazar), cambia esa Z por una C cuando le siga una E («empecé», crucé, abracé). Ficha ganadora: [ CÉ ] → empecé."
    },
    {
        tipo: "conectar_csz",
        tituloConsigna: "ACTIVIDAD: CONECTA EL SIGNIFICADO",
        subconsigna: "Lee cada palabra y selecciona el dibujo (emoji) que le corresponde:",
        pregunta: "Une las 5 palabras homófonas con su significado ilustrado.",
        pares: [
            { id: "sima", palabra: "Sima", emoji: "🕳️", descripcion: "Abismo o cavidad muy profunda en la tierra" },
            { id: "cima", palabra: "Cima", emoji: "🏔️", descripcion: "Punto más alto de una montaña o cumbre" },
            { id: "taza", palabra: "Taza", emoji: "☕", descripcion: "Recipiente con asa para beber café o té" },
            { id: "tasa", palabra: "Tasa", emoji: "📈", descripcion: "Medida, porcentaje o tarifa económica" },
            { id: "azar", palabra: "Azar", emoji: "🎲", descripcion: "Casualidad o suerte en un juego" }
        ],
        explicacion:
            "¡Excelente! Sima (abismo) va con S y cima (cumbre) con C; taza (recipiente) va con Z y tasa (tarifa/porcentaje) con S; azar (casualidad) lleva Z."
    },
    {
        tipo: "opcion",
        tituloConsigna: "ACTIVIDAD: CUÁL ES LA PALABRA CORRECTA",
        subconsigna: "Mira la imagen y elige la palabra correcta:",
        emojiPregunta: "👟",
        pregunta: "¿Cómo se escribe el objeto de la imagen?",
        opciones: ["Sapato", "Zapato", "Capato"],
        correcta: 1,
        retroalimentacionPorOpcion: [
            "¡Cuidado con el seseo! Aunque suene igual, en español se escribe con Z inicial: «zapato».",
            "¡Correcto! «Zapato» se escribe con Z delante de la vocal A.",
            "¡Ojo! La C delante de la A suena fuerte como K («capato»). Para el sonido suave usa Z: «zapato»."
        ]
    },
    {
        tipo: "opcion",
        tituloConsigna: "ACTIVIDAD: CUÁL ES LA PALABRA CORRECTA",
        subconsigna: "Mira la imagen y elige la palabra correcta:",
        emojiPregunta: "🦓",
        pregunta: "¿Cómo se escribe el animal de la imagen?",
        opciones: ["Sebra", "Cebra", "Zebra"],
        correcta: 1,
        retroalimentacionPorOpcion: [
            "¡Casi! El nombre de este animal africano se escribe con C inicial: «cebra».",
            "¡Excelente! «Cebra» se escribe con C delante de la vocal E.",
            "En inglés es zebra, pero en español se escribe con C: «cebra»."
        ]
    },
    {
        tipo: "opcion",
        tituloConsigna: "ACTIVIDAD: CUÁL ES LA PALABRA CORRECTA",
        subconsigna: "Mira la imagen y elige la palabra correcta:",
        emojiPregunta: "🏠",
        pregunta: "¿Cómo se escribe el lugar de la imagen?",
        opciones: ["Caza", "Casa", "Cada"],
        correcta: 1,
        retroalimentacionPorOpcion: [
            "«Caza» con Z viene de cazar animales. La vivienda o hogar se escribe con S: «casa».",
            "¡Muy bien! «Casa» (vivienda) se escribe con S.",
            "«Cada» es un determinante (cada día). La vivienda se escribe con S: «casa»."
        ]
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

const preguntas = mezclarArray(bancoActividadesCSZ);

let usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
if (!usuario) window.location.href = "index.html";

if (!usuario.progreso) usuario.progreso = { bv: 0, csz: 0, gj: 0, h: 0 };
if (!usuario.estadoCSZ) usuario.estadoCSZ = { preguntaActual: 0, aciertos: 0, errores: 0 };
if (!usuario.estadisticas) {
    usuario.estadisticas = {
        bv: { aciertos: 0, errores: 0 },
        csz: { aciertos: 0, errores: 0 },
        gj: { aciertos: 0, errores: 0 },
        h: { aciertos: 0, errores: 0 }
    };
}
if (!usuario.estadisticas.csz) usuario.estadisticas.csz = { aciertos: 0, errores: 0 };

let indice = 0;
usuario.estadoCSZ.preguntaActual = 0;

let respuestaSeleccionada = null;
let opcionesActuales = [];
let indiceCorrectoActual = 0;
let aciertosRonda = 0;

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
        usuario.estadoCSZ.aciertos = (usuario.estadoCSZ.aciertos || 0) + 1;
        if (window.TipikaLogros) {
            TipikaLogros.registrarRespuestaActividad(usuario, { modulo: "csz", esCorrecta: true });
        }
        usuario.estadisticas.csz.aciertos = (usuario.estadisticas.csz.aciertos || 0) + 1;
        usuario.aciertos = (usuario.aciertos || 0) + 1;
        usuario.puntos = (usuario.puntos || 0) + 10;
    } else {
        usuario.estadoCSZ.errores = (usuario.estadoCSZ.errores || 0) + 1;
        if (window.TipikaLogros) {
            TipikaLogros.registrarRespuestaActividad(usuario, { modulo: "csz", esCorrecta: false });
        }
        usuario.estadisticas.csz.errores = (usuario.estadisticas.csz.errores || 0) + 1;
        usuario.errores = (usuario.errores || 0) + 1;
    }

    usuario.estadoCSZ.preguntaActual = indice + 1;
    usuario.progreso.csz = Math.max(
        usuario.progreso.csz || 0,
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
    btnAceptar.classList.remove("oculto");
    btnAceptar.disabled = true;
    btnContinuar.classList.add("oculto");

    const panel = document.getElementById("panelResultado");
    const fraseCorrectaBox = document.getElementById("fraseCorrectaBox");
    const imagenResultadoBox = document.getElementById("imagenResultadoBox");
    const wrapperEnunciado = document.getElementById("enunciadoCajitaWrapper");

    const prevEmoji = document.getElementById("emojiEnunciadoBox");
    if (prevEmoji) prevEmoji.remove();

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

    if (actual.emojiPregunta && wrapperEnunciado) {
        const emojiBox = document.createElement("div");
        emojiBox.id = "emojiEnunciadoBox";
        emojiBox.className = "emoji-gigante-box";
        emojiBox.textContent = actual.emojiPregunta;
        wrapperEnunciado.insertBefore(emojiBox, preguntaElemento);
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

    if (actual.tipo === "conectar_csz") {
        btnAceptar.classList.add("oculto");
        renderizarConectarCSZ(actual);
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
        textarea.placeholder = "Escribe la oración completa con las palabras corregidas...";
        textarea.rows = 3;

        textarea.addEventListener("input", () => {
            btnAceptar.disabled = textarea.value.trim().length === 0;
        });

        contenedorInput.appendChild(label);
        contenedorInput.appendChild(textarea);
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

function renderizarConectarCSZ(actual) {
    const grid = document.createElement("div");
    grid.className = "grid-conectar-csz";

    const colPalabras = document.createElement("div");
    colPalabras.className = "columna-conectar";

    const colDibujos = document.createElement("div");
    colDibujos.className = "columna-conectar";

    let palabraSeleccionada = null;
    let dibujoSeleccionado = null;
    let emparejados = 0;
    let fallos = 0;

    function verificarPareja() {
        if (!palabraSeleccionada || !dibujoSeleccionado) return;

        const pBtn = palabraSeleccionada.btn;
        const dBtn = dibujoSeleccionado.btn;

        if (palabraSeleccionada.id === dibujoSeleccionado.id) {
            pBtn.classList.remove("seleccionada");
            dBtn.classList.remove("seleccionada");
            pBtn.classList.add("emparejada");
            dBtn.classList.add("emparejada");
            pBtn.disabled = true;
            dBtn.disabled = true;
            emparejados++;

            if (emparejados === actual.pares.length) {
                const panel = document.getElementById("panelResultado");
                const titulo = document.getElementById("tituloResultado");
                const explicacion = document.getElementById("explicacion");

                const perfecto = fallos === 0;
                panel.classList.remove("oculto");
                panel.className = perfecto ? "panel correcto" : "panel error";
                titulo.textContent = perfecto ? "¡Conexión perfecta! ✅" : "¡Significados conectados! 💡";
                explicacion.textContent = actual.explicacion;

                registrarResultadoPregunta(perfecto);
                btnContinuar.classList.remove("oculto");
            }
        } else {
            fallos++;
            pBtn.classList.add("error-temp");
            dBtn.classList.add("error-temp");
            setTimeout(() => {
                pBtn.classList.remove("error-temp", "seleccionada");
                dBtn.classList.remove("error-temp", "seleccionada");
            }, 450);
        }

        palabraSeleccionada = null;
        dibujoSeleccionado = null;
    }

    mezclarArray(actual.pares).forEach((par) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "item-conectar-palabra";
        btn.textContent = par.palabra;

        btn.addEventListener("click", () => {
            if (btn.disabled) return;
            colPalabras.querySelectorAll(".item-conectar-palabra").forEach((b) => b.classList.remove("seleccionada"));
            btn.classList.add("seleccionada");
            palabraSeleccionada = { id: par.id, btn };
            verificarPareja();
        });

        colPalabras.appendChild(btn);
    });

    mezclarArray(actual.pares).forEach((par) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "item-conectar-dibujo";
        btn.innerHTML = `<span class="emoji-mini">${par.emoji}</span><span class="desc-mini">${par.descripcion}</span>`;

        btn.addEventListener("click", () => {
            if (btn.disabled) return;
            colDibujos.querySelectorAll(".item-conectar-dibujo").forEach((b) => b.classList.remove("seleccionada"));
            btn.classList.add("seleccionada");
            dibujoSeleccionado = { id: par.id, btn };
            verificarPareja();
        });

        colDibujos.appendChild(btn);
    });

    grid.appendChild(colPalabras);
    grid.appendChild(colDibujos);
    opcionesElemento.appendChild(grid);
}

btnAceptar.addEventListener("click", () => {
    const actual = preguntas[indice];
    const panel = document.getElementById("panelResultado");
    const titulo = document.getElementById("tituloResultado");
    const explicacion = document.getElementById("explicacion");
    const fraseCorrectaBox = document.getElementById("fraseCorrectaBox");
    const imagenResultadoBox = document.getElementById("imagenResultadoBox");

    let esCorrecta = false;
    let textoRetroalimentacion = "";

    if (actual.tipo === "escritura") {
        const textarea = document.getElementById("inputFraseCorregida");
        const respuestaUsuario = textarea ? textarea.value : "";
        esCorrecta =
            normalizarOracion(respuestaUsuario) === normalizarOracion(actual.fraseEsperada);

        if (textarea) {
            textarea.disabled = true;
            textarea.classList.add(esCorrecta ? "estado-correcto" : "estado-incorrecto");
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
            titulo.textContent = "Consejo 💡";
            textoRetroalimentacion = actual.mensajeIncorrecto || "";
        }
    }

    panel.classList.remove("oculto");
    panel.className = esCorrecta ? "panel correcto" : "panel error";
    explicacion.textContent = textoRetroalimentacion;

    registrarResultadoPregunta(esCorrecta);

    btnAceptar.disabled = true;
    btnContinuar.classList.remove("oculto");
});

btnContinuar.addEventListener("click", () => {
    indice++;

    if (indice >= preguntas.length) {
        usuario.progreso.csz = 100;
        usuario.estadoCSZ.preguntaActual = 0;

        if (window.TipikaLogros) {
            TipikaLogros.registrarModuloFinalizado(
                usuario,
                "csz",
                aciertosRonda >= preguntas.length
            );
        }

        if (window.TipikaRacha) {
            TipikaRacha.registrarModuloCompletado(usuario, { silenciarLogros: true });
        }

        guardar(false);
        alert("¡Has completado el módulo C/S/Z!");
        window.location.href = "inicio.html";
        return;
    }

    cargarPregunta();
});

function actualizarBarra() {
    const respondidas = usuario.estadoCSZ.preguntaActual;
    const porcentaje = Math.round((respondidas / preguntas.length) * 100);

    document.getElementById("contador").textContent =
        `Pregunta ${indice + 1} de ${preguntas.length}`;
    document.getElementById("porcentaje").textContent = `${porcentaje}%`;
    document.getElementById("barraInterna").style.width = `${porcentaje}%`;
}

// ==========================================================================
// CONTROL DE LOS 3 PASOS EXPLICATIVOS PREVIOS (USO C -> USO S -> USO Z -> ACTIVIDAD)
// ==========================================================================
const vistaIntroModulo = document.getElementById("vistaIntroModulo");
const vistaActividadModulo = document.getElementById("vistaActividadModulo");
const cardLetraC = document.getElementById("cardLetraC");
const cardLetraS = document.getElementById("cardLetraS");
const cardLetraZ = document.getElementById("cardLetraZ");
const indicadorPasoIntro = document.getElementById("indicadorPasoIntro");
const btnAnteriorLetra = document.getElementById("btnAnteriorLetra");
const btnSiguienteLetra = document.getElementById("btnSiguienteLetra");
const btnIniciarActividadModulo = document.getElementById("btnIniciarActividadModulo");

let pasoIntroActual = 1;

function detenerVideoIntro() {
    const iframe = document.getElementById("iframeVideoModulo");
    if (iframe) {
        const srcActual = iframe.src;
        iframe.src = srcActual;
    }
}

function mostrarPasoIntro(paso) {
    detenerVideoIntro();
    pasoIntroActual = paso;

    cardLetraC.classList.toggle("oculto", paso !== 1);
    cardLetraS.classList.toggle("oculto", paso !== 2);
    cardLetraZ.classList.toggle("oculto", paso !== 3);

    if (paso === 1) {
        btnAnteriorLetra.classList.add("oculto");
        btnSiguienteLetra.classList.remove("oculto");
        btnSiguienteLetra.innerHTML = "<span>Siguiente: Uso de la S →</span>";
        btnIniciarActividadModulo.classList.add("oculto");
        if (indicadorPasoIntro) indicadorPasoIntro.textContent = "Regla 1 de 3";
    } else if (paso === 2) {
        btnAnteriorLetra.classList.remove("oculto");
        btnAnteriorLetra.innerHTML = "<span>← Anterior: Uso de la C</span>";
        btnSiguienteLetra.classList.remove("oculto");
        btnSiguienteLetra.innerHTML = "<span>Siguiente: Uso de la Z →</span>";
        btnIniciarActividadModulo.classList.add("oculto");
        if (indicadorPasoIntro) indicadorPasoIntro.textContent = "Regla 2 de 3";
    } else {
        btnAnteriorLetra.classList.remove("oculto");
        btnAnteriorLetra.innerHTML = "<span>← Anterior: Uso de la S</span>";
        btnSiguienteLetra.classList.add("oculto");
        btnIniciarActividadModulo.classList.remove("oculto");
        if (indicadorPasoIntro) indicadorPasoIntro.textContent = "Regla 3 de 3";
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

if (btnSiguienteLetra) {
    btnSiguienteLetra.addEventListener("click", () => {
        if (pasoIntroActual < 3) mostrarPasoIntro(pasoIntroActual + 1);
    });
}

if (btnAnteriorLetra) {
    btnAnteriorLetra.addEventListener("click", () => {
        if (pasoIntroActual > 1) mostrarPasoIntro(pasoIntroActual - 1);
    });
}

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