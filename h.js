const bancoActividadesH = [
    {
        tipo: "opcion",
        tituloConsigna: "COMPLETE LA ORACIÓN CON LA SECUENCIA EXACTA",
        pregunta:
            "«¡______, qué sorpresa! No sabía que él ______ terminado ya todo lo que había ______ ayer».",
        opciones: ["Ha / ah / echo", "Ah / ha / hecho", "Ah / a / hecho"],
        correcta: 1,
        retroalimentacionPorOpcion: [
            "¡Invertiste las dos primeras y faltó una H al final! Recuerda: la expresión de sorpresa lleva la H al final («¡Ah!»), el verbo haber la lleva al principio («ha terminado»), y todo lo que viene de hacer lleva H inicial («hecho»).",
            "¡Excelente! «Ah» expresa sorpresa, «ha» acompaña al verbo terminado (de haber) y «hecho» lleva H por venir del verbo hacer.",
            "¡Acertaste en «Ah» y «hecho»! Para el segundo espacio, fíjate que después sigue un verbo terminado en -ado (terminado); siempre que veas esa combinación, usa «ha» con H (del verbo haber)."
        ]
    },
    {
        tipo: "opcion",
        tituloConsigna:
            "SI LA PALABRA HUESO LLEVA H INICIAL POR EMPEZAR CON EL DIPTONGO HUE-, ¿CÓMO SE ESCRIBE CORRECTAMENTE SU DERIVADO QUE SIGNIFICA «RELATIVO A LOS HUESOS»?",
        pregunta: "hueso → _______",
        esTerminoCorto: true,
        definicionDebajo: "“Relativo a los huesos”",
        opciones: ["Hóseo", "Óseo", "Hueseo"],
        correcta: 1,
        retroalimentacionPorOpcion: [
            "¡Casi! La H en hueso existe únicamente para proteger el diptongo hue- al inicio de la palabra.",
            "¡Excelente! Al desaparecer el diptongo hue- y recuperarse la vocal O original del latín, la palabra pierde la H inicial (óseo, osamenta, osificar).",
            "¡Buen intento aplicando la familia de palabras! Sin embargo, el adjetivo cultismo derivado del latín os (hueso) cambia la raíz hue- por o-, formando la palabra «óseo» (sin H)."
        ]
    },
    {
        tipo: "opcion",
        tituloConsigna: "COMPLETE LA PALABRA _IELO (AGUA CONGELADA EN ESTADO SÓLIDO). ¿LLEVA H INICIAL?",
        pregunta: "_IELO",
        esTerminoCorto: true,
        definicionDebajo: "“Agua congelada en estado sólido”",
        opciones: ["ielo", "hielo"],
        correcta: 1,
        retroalimentacionPorOpcion: [
            "¡Casi! Cuando una palabra comienza con el sonido «ie» (dos vocales juntas formando un diptongo, como en hierba o hiena), el español siempre coloca una H adelante para marcar que esa i suena como consonante suave y no quede suelta.",
            "¡Exacto! Es una regla fija del español: todas las palabras que empiezan por los diptongos hie- y hue- llevan H inicial (hielo, hierba, hierro, huevo)."
        ]
    },
    {
        tipo: "escritura",
        tituloConsigna: "SALUDO DESDE LA COSTA",
        subconsigna: "Escribe la oración corrigiendo la palabra con error ortográfico:",
        pregunta:
            "«¡Ola! Ya llegué a la playa, pero echo de menos mi toalla porque la dejé hecha un nudo dentro de la maleta.»",
        fraseCorrectaMostrar:
            "«¡Hola! Ya llegué a la playa, pero hecho de menos mi toalla porque la dejé hecha un nudo dentro de la maleta.»",
        fraseEsperada:
            "¡Hola! Ya llegué a la playa, pero hecho de menos mi toalla porque la dejé hecha un nudo dentro de la maleta.",
        frasesAlternativasValidas: [
            "¡Hola! Ya llegué a la playa, pero echo de menos mi toalla porque la dejé hecha un nudo dentro de la maleta.",
            "Hola! Ya llegué a la playa, pero echo de menos mi toalla porque la dejé hecha un nudo dentro de la maleta.",
            "Hola! Ya llegué a la playa, pero hecho de menos mi toalla porque la dejé hecha un nudo dentro de la maleta."
        ],
        explicacion:
            "Ola → Hola. Ola (sin H) es la onda del mar; hola (con H) es el saludo. Por su parte, echo (del verbo echar, sin H) y hecha (del verbo hacer, con H) están empleadas correctamente.",
        imagenResultado: "OLA HOLA.png",
        altImagen: "Diferencia visual entre ola del mar sin H y hola de saludo con H"
    },
    {
        tipo: "fichas",
        tituloConsigna: "APARICIÓN DE LA H EN DIPTONGO (VERBO BASE: OLER)",
        subconsigna: "Conjuga en presente (tercera persona singular):",
        pregunta: "«Esta comida ___uele realmente delicioso».",
        opciones: ["[ H ]", "[ Sin letra ]"],
        correcta: 0,
        tituloCorrecto: "Ficha ganadora: ✅",
        tituloIncorrecto: "Consejo de aprendizaje 💡",
        mensajeCorrecto:
            "¡Exacto! Aunque el verbo original oler no lleva H, al conjugarse forma el diptongo inicial hue-, el cual exige H obligatoria («huele»).",
        mensajeIncorrecto:
            "¡Es muy lógico guiarse por oler (sin H)! Sin embargo, cada vez que una palabra en español empieza con el sonido «ue» (huele, huevo, hueso), necesita una H adelante como escudo protector para marcar el diptongo («huele»). Ficha ganadora: [ H ] → huele."
    },
    {
        tipo: "sopa_h",
        tituloConsigna: "ACTIVIDAD: SOPA DE LETRAS (RETO 1)",
        subconsigna: "Arrastra desde la primera hasta la última letra de cada palabra con H en el tablero:",
        pregunta: "Encuentra las 6 palabras con H escondidas (horizontal o vertical).",
        palabras: ["HIELO", "HUEVO", "HORMIGA", "HORA", "HOSPITAL", "HOJA"],
        explicacion:
            "¡Excelente rastreo! Todas estas palabras llevan H inicial obligatoria: hielo y huevo (diptongos hie-/hue-), hormiga, hora, hospital y hoja."
    },
    {
        tipo: "sopa_h",
        tituloConsigna: "ACTIVIDAD: SOPA DE LETRAS (RETO 2)",
        subconsigna: "Arrastra desde la primera hasta la última letra de cada palabra con H en el tablero:",
        pregunta: "Encuentra las 6 palabras con H escondidas (horizontal o vertical).",
        palabras: ["HADA", "HARINA", "HELADO", "HIENA", "HIERBA", "HUESO"],
        explicacion:
            "¡Muy bien! Hada, harina, helado, hiena, hierba y hueso conservan la H inicial por norma ortográfica."
    },
    {
        tipo: "adivina_palabra_h",
        tituloConsigna: "ACTIVIDAD 2: «ADIVINA LA PALABRA OCULTA»",
        subconsigna: "Observa el dibujo y completa la palabra pulsando las letras.",
        emojiDibujo: "⏰",
        pregunta: "«Unidad de tiempo equivalente a sesenta minutos».",
        palabraObjetivo: "HORA",
        explicacion:
            "¡Exacto! «Hora» (del latín hora) se escribe con H inicial y equivale a sesenta minutos."
    },
    {
        tipo: "adivina_palabra_h",
        tituloConsigna: "ACTIVIDAD 2: «ADIVINA LA PALABRA OCULTA»",
        subconsigna: "Observa el dibujo y completa la palabra pulsando las letras.",
        emojiDibujo: "🐜",
        pregunta: "«Insecto pequeño y trabajador que vive en colonias bajo tierra».",
        palabraObjetivo: "HORMIGA",
        explicacion:
            "¡Muy bien! «Hormiga» (del latín formīca, donde la f- inicial latina evolucionó a h- muda) lleva H inicial."
    },
    {
        tipo: "adivina_palabra_h",
        tituloConsigna: "ACTIVIDAD 2: «ADIVINA LA PALABRA OCULTA»",
        subconsigna: "Observa el dibujo y completa la palabra pulsando las letras.",
        emojiDibujo: "🏥",
        pregunta: "«Lugar donde se atiende y cura a los enfermos».",
        palabraObjetivo: "HOSPITAL",
        explicacion:
            "¡Excelente! «Hospital» (y toda su familia: hospitalario, hospitalizar, huésped) se escribe con H inicial."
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

const preguntas = mezclarArray(bancoActividadesH);

let usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
if (!usuario) window.location.href = "index.html";

if (!usuario.progreso) usuario.progreso = { bv: 0, csz: 0, gj: 0, h: 0 };
if (!usuario.estadoH) usuario.estadoH = { preguntaActual: 0, aciertos: 0, errores: 0 };
if (!usuario.estadisticas) {
    usuario.estadisticas = {
        bv: { aciertos: 0, errores: 0 },
        csz: { aciertos: 0, errores: 0 },
        gj: { aciertos: 0, errores: 0 },
        h: { aciertos: 0, errores: 0 }
    };
}
if (!usuario.estadisticas.h) usuario.estadisticas.h = { aciertos: 0, errores: 0 };

let indice = 0;
usuario.estadoH.preguntaActual = 0;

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
        usuario.estadoH.aciertos = (usuario.estadoH.aciertos || 0) + 1;
        if (window.TipikaLogros) {
            TipikaLogros.registrarRespuestaActividad(usuario, { modulo: "h", esCorrecta: true });
        }
        usuario.estadisticas.h.aciertos = (usuario.estadisticas.h.aciertos || 0) + 1;
        usuario.aciertos = (usuario.aciertos || 0) + 1;
        usuario.puntos = (usuario.puntos || 0) + 10;
    } else {
        usuario.estadoH.errores = (usuario.estadoH.errores || 0) + 1;
        if (window.TipikaLogros) {
            TipikaLogros.registrarRespuestaActividad(usuario, { modulo: "h", esCorrecta: false });
        }
        usuario.estadisticas.h.errores = (usuario.estadisticas.h.errores || 0) + 1;
        usuario.errores = (usuario.errores || 0) + 1;
    }

    usuario.estadoH.preguntaActual = indice + 1;
    usuario.progreso.h = Math.max(
        usuario.progreso.h || 0,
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

    if (actual.emojiDibujo && wrapperEnunciado) {
        const emojiBox = document.createElement("div");
        emojiBox.id = "emojiEnunciadoBox";
        emojiBox.className = "emoji-gigante-box";
        emojiBox.textContent = actual.emojiDibujo;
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

    if (actual.tipo === "sopa_h") {
        btnAceptar.classList.add("oculto");
        renderizarSopaH(actual);
    } else if (actual.tipo === "adivina_palabra_h") {
        btnAceptar.classList.add("oculto");
        renderizarAdivinaPalabraH(actual);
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
        textarea.placeholder = "Escribe la oración completa con la palabra corregida...";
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

function generarTableroSopa(palabras, tam = 10) {
    const matriz = Array.from({ length: tam }, () => Array(tam).fill(""));
    const dirs = [[0, 1], [1, 0]];

    palabras.forEach((pal) => {
        let colocada = false;
        for (let intento = 0; intento < 120 && !colocada; intento++) {
            const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
            const r0 = Math.floor(Math.random() * tam);
            const c0 = Math.floor(Math.random() * tam);
            const rFin = r0 + dr * (pal.length - 1);
            const cFin = c0 + dc * (pal.length - 1);
            if (rFin >= tam || cFin >= tam) continue;

            let cabe = true;
            for (let k = 0; k < pal.length; k++) {
                const ch = matriz[r0 + dr * k][c0 + dc * k];
                if (ch !== "" && ch !== pal[k]) {
                    cabe = false;
                    break;
                }
            }
            if (cabe) {
                for (let k = 0; k < pal.length; k++) {
                    matriz[r0 + dr * k][c0 + dc * k] = pal[k];
                }
                colocada = true;
            }
        }
    });

    const abc = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
    for (let r = 0; r < tam; r++) {
        for (let c = 0; c < tam; c++) {
            if (!matriz[r][c]) {
                matriz[r][c] = abc[Math.floor(Math.random() * abc.length)];
            }
        }
    }
    return matriz;
}

function renderizarSopaH(actual) {
    const tam = 10;
    const matriz = generarTableroSopa(actual.palabras, tam);
    const encontradas = new Set();

    const wrap = document.createElement("div");
    wrap.className = "contenedor-sopa-h";

    const chipsBox = document.createElement("div");
    chipsBox.className = "lista-palabras-sopa";
    const chipsMap = {};

    actual.palabras.forEach((pal) => {
        const chip = document.createElement("span");
        chip.className = "chip-palabra-sopa";
        chip.textContent = pal;
        chipsMap[pal] = chip;
        chipsBox.appendChild(chip);
    });

    const grid = document.createElement("div");
    grid.className = "grid-sopa-letras";

    const celdas = [];
    for (let r = 0; r < tam; r++) {
        celdas[r] = [];
        for (let c = 0; c < tam; c++) {
            const div = document.createElement("div");
            div.className = "celda-sopa";
            div.textContent = matriz[r][c];
            div.dataset.r = r;
            div.dataset.c = c;
            celdas[r][c] = div;
            grid.appendChild(div);
        }
    }

    let inicio = null;
    let rutaActual = [];

    function limpiarSeleccion() {
        rutaActual.forEach(({ r, c }) => celdas[r][c].classList.remove("seleccionando"));
        rutaActual = [];
    }

    function calcularRuta(r1, c1, r2, c2) {
        const dr = Math.sign(r2 - r1);
        const dc = Math.sign(c2 - c1);
        const distR = Math.abs(r2 - r1);
        const distC = Math.abs(c2 - c1);
        if (distR !== 0 && distC !== 0 && distR !== distC) return [];
        const pasos = Math.max(distR, distC);
        const ruta = [];
        for (let i = 0; i <= pasos; i++) {
            ruta.push({ r: r1 + dr * i, c: c1 + dc * i });
        }
        return ruta;
    }

    function finalizarTrazo() {
        if (!inicio || rutaActual.length === 0) {
            inicio = null;
            limpiarSeleccion();
            return;
        }
        const palabraFormada = rutaActual.map(({ r, c }) => matriz[r][c]).join("");
        const palabraInvertida = palabraFormada.split("").reverse().join("");
        const match = actual.palabras.find(
            (p) => !encontradas.has(p) && (p === palabraFormada || p === palabraInvertida)
        );

        if (match) {
            encontradas.add(match);
            rutaActual.forEach(({ r, c }) => celdas[r][c].classList.add("hallada"));
            if (chipsMap[match]) chipsMap[match].classList.add("encontrada");

            if (encontradas.size === actual.palabras.length) {
                const panel = document.getElementById("panelResultado");
                const titulo = document.getElementById("tituloResultado");
                const explicacion = document.getElementById("explicacion");

                panel.classList.remove("oculto");
                panel.className = "panel correcto";
                titulo.textContent = "¡Sopa de letras completada! ✅";
                explicacion.textContent = actual.explicacion;

                registrarResultadoPregunta(true);
                btnContinuar.classList.remove("oculto");
            }
        }

        inicio = null;
        limpiarSeleccion();
    }

    grid.addEventListener("pointerdown", (e) => {
        const cell = e.target.closest(".celda-sopa");
        if (!cell) return;
        inicio = { r: Number(cell.dataset.r), c: Number(cell.dataset.c) };
        limpiarSeleccion();
        rutaActual = [inicio];
        celdas[inicio.r][inicio.c].classList.add("seleccionando");
    });

    grid.addEventListener("pointermove", (e) => {
        if (!inicio) return;
        const elem = document.elementFromPoint(e.clientX, e.clientY);
        const cell = elem && elem.closest(".celda-sopa");
        if (!cell) return;
        const r2 = Number(cell.dataset.r);
        const c2 = Number(cell.dataset.c);
        const nuevaRuta = calcularRuta(inicio.r, inicio.c, r2, c2);
        if (nuevaRuta.length > 0) {
            limpiarSeleccion();
            rutaActual = nuevaRuta;
            rutaActual.forEach(({ r, c }) => celdas[r][c].classList.add("seleccionando"));
        }
    });

    window.addEventListener("pointerup", finalizarTrazo);

    wrap.appendChild(chipsBox);
    wrap.appendChild(grid);
    opcionesElemento.appendChild(wrap);
}

function renderizarAdivinaPalabraH(actual) {
    const objetivo = actual.palabraObjetivo.toUpperCase();
    const letrasUsuario = Array(objetivo.length).fill("");
    letrasUsuario[0] = "H";
    let completada = false;

    const contenedor = document.createElement("div");

    const casillasRow = document.createElement("div");
    casillasRow.className = "casillas-palabra-oculta";

    function dibujarCasillas() {
        casillasRow.innerHTML = "";
        letrasUsuario.forEach((letra, idx) => {
            const box = document.createElement("div");
            box.className = idx === 0 ? "casilla-letra-h fija" : "casilla-letra-h";
            box.textContent = letra || "_";
            casillasRow.appendChild(box);
        });
    }

    dibujarCasillas();

    const teclado = document.createElement("div");
    teclado.className = "teclado-letras-h";

    const abecedario = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");
    abecedario.forEach((letra) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tecla-h";
        btn.textContent = letra;

        btn.addEventListener("click", () => {
            if (completada) return;
            const hueco = letrasUsuario.indexOf("");
            if (hueco === -1) return;

            letrasUsuario[hueco] = letra;
            dibujarCasillas();

            if (!letrasUsuario.includes("")) {
                const formada = letrasUsuario.join("");
                const panel = document.getElementById("panelResultado");
                const titulo = document.getElementById("tituloResultado");
                const explicacion = document.getElementById("explicacion");

                if (formada === objetivo) {
                    completada = true;
                    panel.classList.remove("oculto");
                    panel.className = "panel correcto";
                    titulo.textContent = `¡Palabra descubierta: ${objetivo}! ✅`;
                    explicacion.textContent = actual.explicacion;

                    registrarResultadoPregunta(true);
                    btnContinuar.classList.remove("oculto");
                } else {
                    panel.classList.remove("oculto");
                    panel.className = "panel error";
                    titulo.textContent = "Intenta de nuevo 💡";
                    explicacion.textContent = `Escribiste «${formada}». Usa el botón Borrar para corregir las letras.`;
                }
            }
        });

        teclado.appendChild(btn);
    });

    const btnBorrar = document.createElement("button");
    btnBorrar.type = "button";
    btnBorrar.className = "tecla-h borrar-h";
    btnBorrar.textContent = "⌫ Borrar";
    btnBorrar.addEventListener("click", () => {
        if (completada) return;
        for (let i = letrasUsuario.length - 1; i >= 1; i--) {
            if (letrasUsuario[i] !== "") {
                letrasUsuario[i] = "";
                break;
            }
        }
        document.getElementById("panelResultado").classList.add("oculto");
        dibujarCasillas();
    });

    teclado.appendChild(btnBorrar);
    contenedor.appendChild(casillasRow);
    contenedor.appendChild(teclado);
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
        const normUsuario = normalizarOracion(respuestaUsuario);
        const candidatas = [
            actual.fraseEsperada,
            ...(Array.isArray(actual.frasesAlternativasValidas)
                ? actual.frasesAlternativasValidas
                : [])
        ].map(normalizarOracion);

        esCorrecta = candidatas.includes(normUsuario);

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
});

btnContinuar.addEventListener("click", () => {
    indice++;

    if (indice >= preguntas.length) {
        usuario.progreso.h = 100;
        usuario.estadoH.preguntaActual = 0;

        if (window.TipikaLogros) {
            TipikaLogros.registrarModuloFinalizado(
                usuario,
                "h",
                aciertosRonda >= preguntas.length
            );
        }

        if (window.TipikaRacha) {
            TipikaRacha.registrarModuloCompletado(usuario, { silenciarLogros: true });
        }

        guardar(false);
        alert("¡Has completado el módulo H!");
        window.location.href = "inicio.html";
        return;
    }

    cargarPregunta();
});

function actualizarBarra() {
    const respondidas = usuario.estadoH.preguntaActual;
    const porcentaje = Math.round((respondidas / preguntas.length) * 100);

    document.getElementById("contador").textContent =
        `Pregunta ${indice + 1} de ${preguntas.length}`;
    document.getElementById("porcentaje").textContent = `${porcentaje}%`;
    document.getElementById("barraInterna").style.width = `${porcentaje}%`;
}

// ==========================================================================
// CONTROL DE LOS 2 PASOS EXPLICATIVOS PREVIOS (REGLA 1 -> REGLA 2 -> ACTIVIDAD)
// ==========================================================================
const vistaIntroModulo = document.getElementById("vistaIntroModulo");
const vistaActividadModulo = document.getElementById("vistaActividadModulo");
const cardReglaH1 = document.getElementById("cardReglaH1");
const cardReglaH2 = document.getElementById("cardReglaH2");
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
        cardReglaH1.classList.remove("oculto");
        cardReglaH2.classList.add("oculto");
        btnAnteriorLetra.classList.add("oculto");
        btnSiguienteLetra.classList.remove("oculto");
        btnIniciarActividadModulo.classList.add("oculto");
        if (indicadorPasoIntro) indicadorPasoIntro.textContent = "Regla 1 de 2";
    } else {
        cardReglaH1.classList.add("oculto");
        cardReglaH2.classList.remove("oculto");
        btnAnteriorLetra.classList.remove("oculto");
        btnSiguienteLetra.classList.add("oculto");
        btnIniciarActividadModulo.classList.remove("oculto");
        if (indicadorPasoIntro) indicadorPasoIntro.textContent = "Regla 2 de 2";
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