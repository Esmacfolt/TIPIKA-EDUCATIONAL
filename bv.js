const bancoActividadesBV = [
    {
        tipo: "opcion",
        tituloConsigna: "SELECCIONE LA PALABRA CORRECTA PARA COMPLETAR LA ORACIÓN",
        pregunta:
            "«El alcalde pidió a los ciudadanos salir a ______ de manera consciente en las elecciones locales».",
        opciones: ["botar", "votar"],
        correcta: 1,
        mensajeCorrecto:
            "¡Excelente! Proviene del latín votāre (emitir un voto o sufragio). Has identificado correctamente el contexto democrático de la oración.",
        mensajeIncorrecto:
            "Recuerda que «botar» (con B de basura o balón) se usa cuando vas a arrojar, tirar o hacer rebotar algo físico."
    },
    {
        tipo: "opcion",
        tituloConsigna: "OBSERVE LA PALABRA INCOMPLETA",
        subconsigna: "¿Con qué letra se escribe correctamente?",
        pregunta: "___aca",
        esTerminoCorto: true,
        definicionDebajo: "“Animal mamífero rumiante que produce leche”",
        opciones: [
            "Con B (baca), porque proviene del latín baca.",
            "Con V (vaca), porque deriva del latín vaca y designa al animal hembra del toro."
        ],
        correcta: 1,
        mensajeCorrecto:
            "¡Muy bien! Proviene del latín vacca y se refiere al animal hembra del toro que produce leche.",
        mensajeIncorrecto:
            "Aunque «baca» con B sí existe en el diccionario y el corrector no te la marcará como error, en realidad se refiere al portaequipajes que se instala en el techo de un automóvil."
    },
    {
        tipo: "opcion",
        tituloConsigna: "LEA EL FRAGMENTO Y ELIJA LA SECUENCIA CORRECTA DE PALABRAS",
        pregunta:
            "«Ayer ______ (1) que salir temprano porque ______ (2) mucha lluvia y el camino ______ (3) resbaladizo».",
        opciones: [
            "(1) tube — (2) había — (3) estaba",
            "(1) tuve — (2) havia — (3) estava",
            "(1) tuve — (2) había — (3) estaba"
        ],
        correcta: 2,
        retroalimentacionPorOpcion: [
            "¡Casi! Aciertas en «había» y «estaba», pero «tube» con B es el cilindro hueco (un tubo). Para el verbo tener en pasado, usa siempre V («tuve»).",
            "¡Acertaste en «tuve»! Solo recuerda esta regla de oro para las otras dos: todos los verbos en pasado que terminan en -aba o -ía (como estaba y había) se escriben siempre con B.",
            "¡Exacto! «Tuve» lleva V por ser pasado irregular de tener, mientras que «había» y «estaba» van con B por ser pasados en -ía y -aba."
        ]
    },
    {
        tipo: "escritura",
        tituloConsigna: "EL MENSAJE DEL TRABAJO",
        subconsigna: "Escribe la oración corrigiendo las palabras con error ortográfico:",
        pregunta:
            "«Hola equipo, recuerden que hoy tenemos que votar la basura antes de cerrar el local y luego bienes a firmar la planilla de salida.»",
        fraseCorrectaMostrar:
            "«Hola equipo, recuerden que hoy tenemos que botar la basura antes de cerrar el local y luego vienes a firmar la planilla de salida.»",
        fraseEsperada:
            "Hola equipo, recuerden que hoy tenemos que botar la basura antes de cerrar el local y luego vienes a firmar la planilla de salida.",
        explicacion:
            "(1) votar → botar: Votar (con V) es emitir un voto en elecciones; botar (con B) es arrojar o tirar desperdicios. (2) bienes → vienes: Bienes (con B) son propiedades o patrimonio; vienes (con V) es la conjugación del verbo venir.",
        imagenResultado: "VOTAR BOTAR.png",
        altImagen: "Diferencia visual entre votar en una urna y botar la basura"
    },
    {
        tipo: "fichas",
        tituloConsigna: "IRREGULARIDAD V EN PASADO (VERBO BASE: ANDAR)",
        subconsigna: "Conjuga en pasado (tercera persona singular):",
        pregunta: "«Ayer él andu___ diez kilómetros por la montaña».",
        opciones: ["[ BO ]", "[ VO ]"],
        correcta: 1,
        tituloCorrecto: "Ficha ganadora: ✅",
        mensajeCorrecto:
            "¡Exacto! Los pasados irregulares de andar, estar y tener adoptan siempre la secuencia -uv- con V («anduvo», estuvo, tuvo).",
        mensajeIncorrecto:
            "¡Casi! Aunque muchos pasados en español van con B (los que terminan en -aba, como andaba), los verbos andar, estar y tener forman un trío especial en pasado simple que siempre lleva V después de la U («anduvo», estuvo, tuvo). Ficha ganadora: [ VO ] → anduvo."
    },
    {
        tipo: "fichas",
        tituloConsigna: "ACTIVIDAD VISUAL: «EMPAREJA EL SIGNIFICADO»",
        subconsigna: "Observa la imagen y selecciona la ficha que completa la palabra correcta:",
        imagenEnunciado: "BELLO VELLO.png",
        altImagenEnunciado: "Diferencia entre bello con B y vello con V",
        pregunta: "«La piel del durazno está cubierta por un suave ___ELLO natural.»",
        opciones: ["[ V ]", "[ B ]"],
        correcta: 0,
        tituloCorrecto: "Ficha ganadora: ✅",
        mensajeCorrecto:
            "¡Exacto! Vello (con V, del latín villus) designa el pelo corto y suave del cuerpo humano o la pelusa de algunas frutas como el durazno.",
        mensajeIncorrecto:
            "¡Casi! Aunque bello con B sí existe, se refiere a algo hermoso o estético (como una rosa o un diamante). Para hablar de pelusa o pelo suave en la piel, usa siempre V (vello)."
    },
    {
        tipo: "fichas",
        tituloConsigna: "ACTIVIDAD VISUAL: «EMPAREJA EL SIGNIFICADO»",
        subconsigna: "Observa la imagen y selecciona la ficha que completa la palabra correcta:",
        imagenEnunciado: "REBELARSE REVELARSE.png",
        altImagenEnunciado: "Diferencia entre rebelarse con B y revelarse con V",
        pregunta: "«Los ciudadanos decidieron RE___ELARSE pacíficamente para exigir sus derechos.»",
        opciones: ["[ B ]", "[ V ]"],
        correcta: 0,
        tituloCorrecto: "Ficha ganadora: ✅",
        mensajeCorrecto:
            "¡Exacto! Rebelarse (con B, del latín rebellare) significa oponerse o levantar la voz ante una injusticia o autoridad.",
        mensajeIncorrecto:
            "¡Ojo con el sentido! Revelar con V significa descubrir un secreto oculto o hacer visible la imagen en una fotografía. Cuando hablas de protesta o resistencia, lleva B (rebelarse)."
    },
    {
        tipo: "emparejar_imagenes_bv",
        tituloConsigna: "ACTIVIDAD DE SELECCIÓN: LETRA B",
        subconsigna: "Enlaza las tarjetas con su dibujo y descubre las 2 palabras escritas correctamente con B:",
        pregunta: "«Observa las 3 imágenes, selecciona una tarjeta y luego haz clic en el dibujo correspondiente.»",
        objetivoCorrectas: 2,
        items: [
            {
                id: "bienes",
                imagen: "BIENES.png",
                tarjeta: "[ BIENES ]",
                esCorrecta: true,
                mensaje: "Tarjeta ganadora: ✅ ¡Exacto! Bienes (con B, de bien) se refiere a propiedades, casas, dinero o patrimonios."
            },
            {
                id: "burbuja",
                imagen: "BURBUJA.png",
                tarjeta: "[ BURBUJA ]",
                esCorrecta: true,
                mensaje: "Tarjeta ganadora: ✅ ¡Muy bien! Burbuja se escribe siempre con B (comienza con la sílaba bu-, regla fija del uso de la B)."
            },
            {
                id: "votar_trampa",
                imagen: "VOTAR.png",
                tarjeta: "[ VOTAR ]",
                esCorrecta: false,
                mensaje: "Consejo de aprendizaje 💡: ¡Casi! En el dibujo alguien está tirando basura, y esa acción se escribe con B (botar). Votar con V es únicamente para elecciones."
            }
        ],
        resumenFinal: "¡Excelente trabajo! Identificaste las dos palabras correctas con B (bienes y burbuja) y detectaste que tirar basura se escribe botar con B."
    },
    {
        tipo: "emparejar_imagenes_bv",
        tituloConsigna: "ACTIVIDAD DE SELECCIÓN: LETRA V",
        subconsigna: "Enlaza las tarjetas con su dibujo y descubre las 2 palabras escritas correctamente con V:",
        pregunta: "«Observa las 3 imágenes, selecciona una tarjeta y luego haz clic en el dibujo correspondiente.»",
        objetivoCorrectas: 2,
        items: [
            {
                id: "vaca",
                imagen: "VACA.png",
                tarjeta: "[ VACA ]",
                esCorrecta: true,
                mensaje: "Tarjeta ganadora: ✅ ¡Exacto! Vaca (con V, del latín vacca) designa al animal mamífero rumiante que produce leche. (Si se escribiera con B, «baca», significaría el portaequipajes del techo de un automóvil)."
            },
            {
                id: "lluvia",
                imagen: "LLUVIA.png",
                tarjeta: "[ LLUVIA ]",
                esCorrecta: true,
                mensaje: "Tarjeta ganadora: ✅ ¡Muy bien! Se escribe siempre V después de las sílabas iniciales lla-, lle-, llo-, llu- (llave, llevar, llovizna, lluvia)."
            },
            {
                id: "vienes_trampa",
                imagen: "VIENES.PNG",
                tarjeta: "[ VIENES ]",
                esCorrecta: false,
                mensaje: "Consejo 💡: ¡Caíste en la trampa! En el dibujo hay un tesoro (riquezas o propiedades), y eso se escribe con B (bienes, del latín bene). Vienes con V es la conjugación del verbo venir (tú vienes)."
            }
        ],
        resumenFinal: "¡Muy bien! Enlazaste correctamente vaca y lluvia con V y reconociste que el tesoro corresponde a bienes con B."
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

const preguntas = mezclarArray(bancoActividadesBV);

let usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
if (!usuario) window.location.href = "index.html";

if (!usuario.progreso) usuario.progreso = { bv: 0, csz: 0, gj: 0, h: 0 };
if (!usuario.estadoBV) usuario.estadoBV = { preguntaActual: 0, aciertos: 0, errores: 0 };
if (!usuario.estadisticas) {
    usuario.estadisticas = {
        bv: { aciertos: 0, errores: 0 },
        csz: { aciertos: 0, errores: 0 },
        gj: { aciertos: 0, errores: 0 },
        h: { aciertos: 0, errores: 0 }
    };
}
if (!usuario.estadisticas.bv) usuario.estadisticas.bv = { aciertos: 0, errores: 0 };

let indice = 0;
usuario.estadoBV.preguntaActual = 0;

let respuestaSeleccionada = null;
let opcionesActuales = [];
let indiceCorrectoActual = 0;
let aciertosRonda = 0;
let erroresEmparejamiento = 0;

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
        usuario.estadoBV.aciertos = (usuario.estadoBV.aciertos || 0) + 1;
        if (window.TipikaLogros) {
            TipikaLogros.registrarRespuestaActividad(usuario, { modulo: "bv", esCorrecta: true });
        }
        usuario.estadisticas.bv.aciertos = (usuario.estadisticas.bv.aciertos || 0) + 1;
        usuario.aciertos = (usuario.aciertos || 0) + 1;
        usuario.puntos = (usuario.puntos || 0) + 10;
    } else {
        usuario.estadoBV.errores = (usuario.estadoBV.errores || 0) + 1;
        if (window.TipikaLogros) {
            TipikaLogros.registrarRespuestaActividad(usuario, { modulo: "bv", esCorrecta: false });
        }
        usuario.estadisticas.bv.errores = (usuario.estadisticas.bv.errores || 0) + 1;
        usuario.errores = (usuario.errores || 0) + 1;
    }

    usuario.estadoBV.preguntaActual = indice + 1;
    usuario.progreso.bv = Math.max(
        usuario.progreso.bv || 0,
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
    erroresEmparejamiento = 0;
    btnAceptar.classList.remove("oculto");
    btnAceptar.disabled = true;
    btnContinuar.classList.add("oculto");

    const panel = document.getElementById("panelResultado");
    const fraseCorrectaBox = document.getElementById("fraseCorrectaBox");
    const imagenResultadoBox = document.getElementById("imagenResultadoBox");
    const wrapperEnunciado = document.getElementById("enunciadoCajitaWrapper");

    const prevImgEnunciado = document.getElementById("imagenEnunciadoBox");
    if (prevImgEnunciado) prevImgEnunciado.remove();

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

    if (actual.imagenEnunciado && wrapperEnunciado) {
        const imgBox = document.createElement("div");
        imgBox.id = "imagenEnunciadoBox";
        imgBox.className = "imagen-enunciado-box";
        imgBox.innerHTML = `<img src="${actual.imagenEnunciado}" alt="${actual.altImagenEnunciado || "Ilustración"}">`;
        wrapperEnunciado.insertBefore(imgBox, preguntaElemento);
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

    if (actual.tipo === "emparejar_imagenes_bv") {
        btnAceptar.classList.add("oculto");
        renderizarEmparejarImagenesBV(actual);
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

function renderizarEmparejarImagenesBV(actual) {
    const contenedor = document.createElement("div");
    contenedor.className = "contenedor-emparejar-bv";

    const feedbackBox = document.createElement("div");
    feedbackBox.className = "feedback-inmediato-bv oculto";

    const imagenesMezcladas = mezclarArray(actual.items);
    const tarjetasMezcladas = mezclarArray(actual.items);

    let tarjetaActiva = null;
    let aciertosEncontrados = 0;
    let actividadTerminada = false;

    const gridImgs = document.createElement("div");
    gridImgs.className = "grid-imagenes-bv";

    const bancoTarjetas = document.createElement("div");
    bancoTarjetas.className = "banco-tarjetas-bv";

    const botonesTarjetasMap = {};

    tarjetasMezcladas.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-tarjeta-bv";
        btn.textContent = item.tarjeta;

        btn.addEventListener("click", () => {
            if (actividadTerminada || btn.disabled) return;
            document.querySelectorAll(".btn-tarjeta-bv").forEach((b) => b.classList.remove("activa"));
            btn.classList.add("activa");
            tarjetaActiva = item;

            document.querySelectorAll(".card-img-bv:not(.estado-correcta):not(.estado-trampa)").forEach((c) => {
                c.classList.add("lista-para-enlazar");
            });
        });

        botonesTarjetasMap[item.id] = btn;
        bancoTarjetas.appendChild(btn);
    });

    imagenesMezcladas.forEach((itemImg) => {
        const card = document.createElement("div");
        card.className = "card-img-bv";
        card.innerHTML = `
            <img src="${itemImg.imagen}" alt="${itemImg.tarjeta}">
            <div class="slot-tarjeta-bv">Haz clic para enlazar</div>
        `;

        card.addEventListener("click", () => {
            if (actividadTerminada || card.classList.contains("estado-correcta") || card.classList.contains("estado-trampa")) {
                return;
            }
            if (!tarjetaActiva) {
                feedbackBox.textContent = "Primero selecciona una tarjeta de palabra abajo y luego toca su imagen.";
                feedbackBox.className = "feedback-inmediato-bv warn";
                return;
            }

            if (tarjetaActiva.id !== itemImg.id) {
                erroresEmparejamiento++;
                feedbackBox.textContent = "Esa tarjeta no corresponde a este dibujo. ¡Intenta enlazarla con su imagen!";
                feedbackBox.className = "feedback-inmediato-bv warn";
                return;
            }

            const slot = card.querySelector(".slot-tarjeta-bv");
            slot.textContent = itemImg.tarjeta;
            const btnUsado = botonesTarjetasMap[itemImg.id];
            if (btnUsado) {
                btnUsado.disabled = true;
                btnUsado.classList.remove("activa");
                btnUsado.classList.add("usada");
            }
            tarjetaActiva = null;
            document.querySelectorAll(".card-img-bv").forEach((c) => c.classList.remove("lista-para-enlazar"));

            if (itemImg.esCorrecta) {
                card.classList.add("estado-correcta");
                aciertosEncontrados++;
                feedbackBox.textContent = itemImg.mensaje;
                feedbackBox.className = "feedback-inmediato-bv ok";
            } else {
                card.classList.add("estado-trampa");
                erroresEmparejamiento++;
                feedbackBox.textContent = itemImg.mensaje;
                feedbackBox.className = "feedback-inmediato-bv warn";
            }

            if (aciertosEncontrados >= actual.objetivoCorrectas) {
                actividadTerminada = true;
                Object.values(botonesTarjetasMap).forEach((b) => (b.disabled = true));
                const panel = document.getElementById("panelResultado");
                const titulo = document.getElementById("tituloResultado");
                const explicacion = document.getElementById("explicacion");

                const sinErrores = erroresEmparejamiento === 0;
                panel.classList.remove("oculto");
                panel.className = sinErrores ? "panel correcto" : "panel error";
                titulo.textContent = sinErrores ? "¡Selección perfecta! ✅" : "¡Actividad completada! 💡";
                explicacion.textContent = actual.resumenFinal;

                registrarResultadoPregunta(sinErrores);
                btnContinuar.classList.remove("oculto");
            }
        });

        gridImgs.appendChild(card);
    });

    contenedor.appendChild(gridImgs);
    contenedor.appendChild(bancoTarjetas);
    contenedor.appendChild(feedbackBox);
    opcionesElemento.appendChild(contenedor);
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
        usuario.progreso.bv = 100;
        usuario.estadoBV.preguntaActual = 0;

        if (window.TipikaLogros) {
            TipikaLogros.registrarModuloFinalizado(
                usuario,
                "bv",
                aciertosRonda >= preguntas.length
            );
        }

        if (window.TipikaRacha) {
            TipikaRacha.registrarModuloCompletado(usuario, { silenciarLogros: true });
        }

        guardar(false);
        alert("¡Has completado el módulo B/V!");
        window.location.href = "inicio.html";
        return;
    }

    cargarPregunta();
});

function actualizarBarra() {
    const respondidas = usuario.estadoBV.preguntaActual;
    const porcentaje = Math.round((respondidas / preguntas.length) * 100);

    document.getElementById("contador").textContent =
        `Pregunta ${indice + 1} de ${preguntas.length}`;
    document.getElementById("porcentaje").textContent = `${porcentaje}%`;
    document.getElementById("barraInterna").style.width = `${porcentaje}%`;
}

// ==========================================================================
// CONTROL DE LOS 2 PASOS EXPLICATIVOS PREVIOS (LETRA B -> LETRA V -> ACTIVIDAD)
// ==========================================================================
const vistaIntroModulo = document.getElementById("vistaIntroModulo");
const vistaActividadModulo = document.getElementById("vistaActividadModulo");
const cardLetraB = document.getElementById("cardLetraB");
const cardLetraV = document.getElementById("cardLetraV");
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
        cardLetraB.classList.remove("oculto");
        cardLetraV.classList.add("oculto");
        btnAnteriorLetra.classList.add("oculto");
        btnSiguienteLetra.classList.remove("oculto");
        btnIniciarActividadModulo.classList.add("oculto");
        if (indicadorPasoIntro) indicadorPasoIntro.textContent = "Letra 1 de 2";
    } else {
        cardLetraB.classList.add("oculto");
        cardLetraV.classList.remove("oculto");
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
