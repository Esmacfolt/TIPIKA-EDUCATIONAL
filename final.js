const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuario) {
    window.location.href = "index.html";
}

if (!usuario.progreso) {
    usuario.progreso = { bv: 0, csz: 0, gj: 0, h: 0, final: 0 };
}

// Guardia de seguridad: solo accesible si B/V, C/S/Z, H y G/J están al 100%
const requisitosCumplidos =
    (usuario.progreso.bv || 0) >= 100 &&
    (usuario.progreso.csz || 0) >= 100 &&
    (usuario.progreso.h || 0) >= 100 &&
    (usuario.progreso.gj || 0) >= 100;

if (!requisitosCumplidos) {
    alert("Debes completar al 100% los módulos B/V, C/S/Z, H y G/J para habilitar la Evaluación Final.");
    window.location.href = "inicio.html";
}

if (!usuario.estadoFinal) {
    usuario.estadoFinal = {
        bloqueActual: 0,
        aciertos: 0,
        errores: 0
    };
}

if (!usuario.estadisticas) {
    usuario.estadisticas = {
        bv: { aciertos: 0, errores: 0 },
        csz: { aciertos: 0, errores: 0 },
        gj: { aciertos: 0, errores: 0 },
        h: { aciertos: 0, errores: 0 },
        final: { aciertos: 0, errores: 0 }
    };
}

if (!usuario.estadisticas.final) {
    usuario.estadisticas.final = { aciertos: 0, errores: 0 };
}

// ==========================================================================
// DATOS DE LOS 3 BLOQUES DE «LA CRÓNICA DEL GUARDABOSQUES» (ESPACIOS 1 AL 27)
// ==========================================================================
const bloquesCronica = [
    {
        badge: "Bloque 1 — Saludos y deberes (Espacios 1 al 9)",
        rangoTexto: "Bloque 1 de 3 · Espacios 1 al 9",
        texto:
            "«¡{{1}}, qué semana tan intensa! Ayer {{2}} que levantarme antes del amanecer porque {{3}} a cumplir con mi deber ciudadano e ir a {{4}} en las elecciones de mi comunidad; después, pasé por la oficina del parque para {{5}} la basura acumulada antes de que tú {{6}} a firmar la planilla. Una vez listo mi {{7}}, {{8}} oficialmente mi jornada de inspección en la montaña, ya que hoy yo mismo {{9}} dirigir las rutas de conservación.»",
        espacios: [
            {
                num: 1,
                opciones: ["Ah", "Ha"],
                correcta: "Ah",
                regla: "interjección de sorpresa (H al final)."
            },
            {
                num: 2,
                opciones: ["tuve", "tube"],
                correcta: "tuve",
                regla: "pasado irregular de tener, con V."
            },
            {
                num: 3,
                opciones: ["iba", "iva"],
                correcta: "iba",
                regla: "pasado en -aba/-iba de ir, con B."
            },
            {
                num: 4,
                opciones: ["votar", "botar"],
                correcta: "votar",
                regla: "emitir voto electoral, con V."
            },
            {
                num: 5,
                opciones: ["botar", "votar"],
                correcta: "botar",
                regla: "arrojar desperdicios, con B."
            },
            {
                num: 6,
                opciones: ["vienes", "bienes"],
                correcta: "vienes",
                regla: "del verbo venir, con V (bienes con B son propiedades)."
            },
            {
                num: 7,
                opciones: ["equipaje", "equipague"],
                correcta: "equipaje",
                regla: "terminación -aje, siempre con J."
            },
            {
                num: 8,
                opciones: ["empecé", "empezé"],
                correcta: "empecé",
                regla: "mutación de Z a C delante de E."
            },
            {
                num: 9,
                opciones: ["elijo", "eligo"],
                correcta: "elijo",
                regla: "mutación de G a J delante de O para conservar el sonido fuerte."
            }
        ]
    },
    {
        badge: "Bloque 2 — La travesía en la montaña (Espacios 10 al 20)",
        rangoTexto: "Bloque 2 de 3 · Espacios 10 al 20",
        texto:
            "«Como durante la madrugada {{10}} caído una tormenta helada, el sendero {{11}} cubierto por una fina capa de {{12}} y un compañero que {{13}} diez kilómetros revisando los linderos terminó con un {{14}} lleno de lodo y su otra {{15}} empapada. Por suerte, el entrenamiento físico que he {{16}} durante meses fortaleció tanto mi sistema {{17}} que pude avanzar sin resbalar, aunque detuve un momento la marcha porque una enorme {{18}} bloqueaba el camino. Además, hice una breve pausa para {{19}} el botón de mi chaqueta que se había soltado con el viento, mientras sentía cómo el aire fresco del bosque {{20}} deliciosamente a pino y tierra mojada.»",
        espacios: [
            {
                num: 10,
                opciones: ["había", "havia"],
                correcta: "había",
                regla: "pasado en -ía, con B."
            },
            {
                num: 11,
                opciones: ["estaba", "estava"],
                correcta: "estaba",
                regla: "pasado en -aba, con B."
            },
            {
                num: 12,
                opciones: ["hielo", "ielo"],
                correcta: "hielo",
                regla: "diptongo inicial hie-, con H."
            },
            {
                num: 13,
                opciones: ["anduvo", "andubo"],
                correcta: "anduvo",
                regla: "secuencia irregular -uv- con V."
            },
            {
                num: 14,
                opciones: ["zapato", "sapato"],
                correcta: "zapato",
                regla: "raíz patrimonial con Z."
            },
            {
                num: 15,
                opciones: ["zapatilla", "sapatilla"],
                correcta: "zapatilla",
                regla: "derivado que conserva la Z de zapato."
            },
            {
                num: 16,
                opciones: ["hecho", "echo"],
                correcta: "hecho",
                regla: "participio del verbo hacer, con H."
            },
            {
                num: 17,
                opciones: ["óseo", "hóseo"],
                correcta: "óseo",
                regla: "pierde la H al desaparecer el diptongo hue- de hueso."
            },
            {
                num: 18,
                opciones: ["vaca", "baca"],
                correcta: "vaca",
                regla: "animal mamífero, con V."
            },
            {
                num: 19,
                opciones: ["coser", "cocer"],
                correcta: "coser",
                regla: "unir tela o botones con aguja, con S."
            },
            {
                num: 20,
                opciones: ["huele", "uele"],
                correcta: "huele",
                regla: "aparición de H obligatoria en el diptongo hue-."
            }
        ]
    },
    {
        badge: "Bloque 3 — El balance en el refugio (Espacios 21 al 27)",
        rangoTexto: "Bloque 3 de 3 · Espacios 21 al 27",
        texto:
            "«Al llegar al refugio, me {{21}} sumamente orgulloso de haber alcanzado el cien por {{22}} de nuestras metas anuales: antes, en esta zona se permitía {{23}} fauna silvestre, pero logramos {{24}} las normativas locales con el cuidado ambiental. Como guardabosques, siempre {{25}} la biodiversidad y vigilo que los excursionistas no vayan a {{26}} frutos silvestres desconocidos ni agua sin filtrar; cada vez que regreso a casa, {{27}} de menos la tranquilidad de estas cumbres.»",
        espacios: [
            {
                num: 21,
                opciones: ["siento", "ciento"],
                correcta: "siento",
                regla: "del verbo sentir, con S."
            },
            {
                num: 22,
                opciones: ["ciento", "siento"],
                correcta: "ciento",
                regla: "numeral equivalente a cien, con C."
            },
            {
                num: 23,
                opciones: ["cazar", "casar"],
                correcta: "cazar",
                regla: "perseguir animales, con Z."
            },
            {
                num: 24,
                opciones: ["casar", "cazar"],
                correcta: "casar",
                regla: "hacer coincidir acuerdos o leyes, con S."
            },
            {
                num: 25,
                opciones: ["protejo", "protego"],
                correcta: "protejo",
                regla: "mutación de G a J ante O para conservar sonido fuerte."
            },
            {
                num: 26,
                opciones: ["ingerir", "injerir"],
                correcta: "ingerir",
                regla: "introducir comida o bebida por la boca, con G."
            },
            {
                num: 27,
                opciones: ["echo", "hecho"],
                correcta: "echo",
                regla: "de la expresión «echar de menos», sin H."
            }
        ]
    }
];

const TOTAL_ESPACIOS = 27;

let indiceBloque = usuario.estadoFinal.bloqueActual || 0;
if (indiceBloque < 0 || indiceBloque >= bloquesCronica.length) {
    indiceBloque = 0;
    usuario.estadoFinal.bloqueActual = 0;
}

let seleccionesBloque = {};
let espacioActivoNum = null;
let bloqueVerificado = false;
let aciertosSesion = 0;
let respondidosSesion = 0;

const badgeBloqueCronica = document.getElementById("badgeBloqueCronica");
const textoCronicaBloque = document.getElementById("textoCronicaBloque");
const gridBancoPalabras = document.getElementById("gridBancoPalabras");
const contadorSeleccionBloque = document.getElementById("contadorSeleccionBloque");
const btnAceptar = document.getElementById("btnAceptar");
const btnContinuar = document.getElementById("btnContinuar");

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

function actualizarBarraProgreso() {
    const espaciosPrevios = bloquesCronica
        .slice(0, indiceBloque)
        .reduce((acc, b) => acc + b.espacios.length, 0);

    const completadosAhora = bloqueVerificado
        ? bloquesCronica[indiceBloque].espacios.length
        : Object.keys(seleccionesBloque).length;

    const totalAvance = espaciosPrevios + completadosAhora;
    const porcentaje = Math.round((totalAvance / TOTAL_ESPACIOS) * 100);

    document.getElementById("contador").textContent =
        bloquesCronica[indiceBloque].rangoTexto;
    document.getElementById("porcentaje").textContent = `${porcentaje}%`;
    document.getElementById("barraInterna").style.width = `${porcentaje}%`;
}

function enfocarEspacio(num) {
    espacioActivoNum = num;

    document.querySelectorAll(".hueco-cronica").forEach((el) => {
        el.classList.toggle("activo", Number(el.dataset.num) === num);
    });

    document.querySelectorAll(".item-banco-palabra").forEach((el) => {
        const esEste = Number(el.dataset.num) === num;
        el.classList.toggle("enfocado", esEste);
        if (esEste) {
            el.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    });
}

function seleccionarPalabra(num, palabra) {
    if (bloqueVerificado) return;

    seleccionesBloque[num] = palabra;

    // Actualizar hueco en el texto
    const hueco = document.querySelector(`.hueco-cronica[data-num="${num}"]`);
    if (hueco) {
        hueco.innerHTML = `<span class="hueco-num">(${num})</span> ${palabra}`;
        hueco.classList.add("completado");
    }

    // Actualizar botones del banco
    const itemBanco = document.querySelector(`.item-banco-palabra[data-num="${num}"]`);
    if (itemBanco) {
        itemBanco.classList.add("resuelto");
        itemBanco.querySelectorAll(".btn-ficha-banco").forEach((btn) => {
            btn.classList.toggle("seleccionada", btn.dataset.valor === palabra);
        });
    }

    const bloque = bloquesCronica[indiceBloque];
    const totalBloque = bloque.espacios.length;
    const seleccionados = Object.keys(seleccionesBloque).length;

    contadorSeleccionBloque.textContent = `${seleccionados} / ${totalBloque} completados`;
    btnAceptar.disabled = seleccionados < totalBloque;

    // Avanzar foco automáticamente al siguiente espacio sin responder
    const siguienteSinResponder = bloque.espacios.find((e) => !seleccionesBloque[e.num]);
    if (siguienteSinResponder) {
        enfocarEspacio(siguienteSinResponder.num);
    } else {
        enfocarEspacio(num);
    }

    actualizarBarraProgreso();
}

function cargarBloque() {
    const bloque = bloquesCronica[indiceBloque];
    seleccionesBloque = {};
    bloqueVerificado = false;
    espacioActivoNum = bloque.espacios[0].num;

    btnAceptar.disabled = true;
    btnContinuar.classList.add("oculto");

    const panel = document.getElementById("panelResultado");
    const listaSolucionario = document.getElementById("listaSolucionarioBloque");
    panel.classList.add("oculto");
    listaSolucionario.innerHTML = "";

    badgeBloqueCronica.textContent = bloque.badge;
    contadorSeleccionBloque.textContent = `0 / ${bloque.espacios.length} completados`;

    // Renderizar texto con huecos interactivos
    const htmlTexto = bloque.texto.replace(/\{\{(\d+)\}\}/g, (_, numStr) => {
        const num = Number(numStr);
        return `<button type="button" class="hueco-cronica" data-num="${num}"><span class="hueco-num">(${num})</span> _____</button>`;
    });

    textoCronicaBloque.innerHTML = htmlTexto;

    textoCronicaBloque.querySelectorAll(".hueco-cronica").forEach((btnHueco) => {
        btnHueco.addEventListener("click", () => {
            enfocarEspacio(Number(btnHueco.dataset.num));
        });
    });

    // Renderizar Banco de Palabras del bloque (mezclando el orden de cada par)
    gridBancoPalabras.innerHTML = "";

    bloque.espacios.forEach((espacio) => {
        const item = document.createElement("div");
        item.className = "item-banco-palabra";
        item.dataset.num = espacio.num;

        const badgeNum = document.createElement("span");
        badgeNum.className = "num-item-banco";
        badgeNum.textContent = espacio.num;

        const parFichas = document.createElement("div");
        parFichas.className = "par-fichas-banco";

        const opcionesMezcladas = [...espacio.opciones];
        if (Math.random() < 0.5) {
            opcionesMezcladas.reverse();
        }

        opcionesMezcladas.forEach((opcionTexto) => {
            const btnFicha = document.createElement("button");
            btnFicha.type = "button";
            btnFicha.className = "btn-ficha-banco";
            btnFicha.dataset.valor = opcionTexto;
            btnFicha.textContent = opcionTexto;

            btnFicha.addEventListener("click", () => {
                seleccionarPalabra(espacio.num, opcionTexto);
            });

            parFichas.appendChild(btnFicha);
        });

        item.appendChild(badgeNum);
        item.appendChild(parFichas);
        gridBancoPalabras.appendChild(item);
    });

    enfocarEspacio(bloque.espacios[0].num);
    actualizarBarraProgreso();
}

function verificarBloqueActual() {
    if (bloqueVerificado) return;
    bloqueVerificado = true;

    const bloque = bloquesCronica[indiceBloque];
    const panel = document.getElementById("panelResultado");
    const titulo = document.getElementById("tituloResultado");
    const explicacion = document.getElementById("explicacion");
    const listaSolucionario = document.getElementById("listaSolucionarioBloque");

    let aciertosBloque = 0;
    listaSolucionario.innerHTML = "";

    bloque.espacios.forEach((espacio) => {
        const elegida = seleccionesBloque[espacio.num];
        const esCorrecta = elegida === espacio.correcta;

        if (esCorrecta) {
            aciertosBloque++;
            aciertosSesion++;
            usuario.estadoFinal.aciertos = (usuario.estadoFinal.aciertos || 0) + 1;
            usuario.estadisticas.final.aciertos = (usuario.estadisticas.final.aciertos || 0) + 1;
            usuario.aciertos = (usuario.aciertos || 0) + 1;
            usuario.puntos = (usuario.puntos || 0) + 10;
        } else {
            usuario.estadoFinal.errores = (usuario.estadoFinal.errores || 0) + 1;
            usuario.estadisticas.final.errores = (usuario.estadisticas.final.errores || 0) + 1;
            usuario.errores = (usuario.errores || 0) + 1;
        }

        respondidosSesion++;

        if (window.TipikaLogros) {
            TipikaLogros.registrarRespuestaActividad(usuario, {
                modulo: "final",
                esCorrecta
            });
        }

        // Marcar hueco en el texto
        const hueco = document.querySelector(`.hueco-cronica[data-num="${espacio.num}"]`);
        if (hueco) {
            hueco.classList.remove("activo");
            hueco.classList.add(esCorrecta ? "correcto" : "incorrecto");
            if (!esCorrecta) {
                hueco.innerHTML = `<span class="hueco-num">(${espacio.num})</span> ${elegida} → <strong>${espacio.correcta}</strong>`;
            }
        }

        // Marcar fichas en el banco
        const itemBanco = document.querySelector(`.item-banco-palabra[data-num="${espacio.num}"]`);
        if (itemBanco) {
            itemBanco.classList.remove("enfocado");
            itemBanco.querySelectorAll(".btn-ficha-banco").forEach((btn) => {
                btn.disabled = true;
                if (btn.dataset.valor === espacio.correcta) {
                    btn.classList.add("correcta");
                } else if (btn.dataset.valor === elegida && !esCorrecta) {
                    btn.classList.add("incorrecta");
                }
            });
        }

        // Agregar fila al solucionario del bloque
        const fila = document.createElement("div");
        fila.className = `fila-solucion-item ${esCorrecta ? "ok" : "fail"}`;
        fila.innerHTML = `
            <span>${esCorrecta ? "✅" : "❌"}</span>
            <div>
                <strong>${espacio.num}. ${espacio.correcta}</strong>
                ${!esCorrecta ? `<em>(elegiste «${elegida}»)</em>` : ""}:
                ${espacio.regla}
            </div>
        `;
        listaSolucionario.appendChild(fila);
    });

    const totalBloque = bloque.espacios.length;
    const bloquePerfecto = aciertosBloque === totalBloque;

    panel.classList.remove("oculto");
    panel.className = bloquePerfecto ? "panel correcto" : "panel error";
    titulo.textContent = bloquePerfecto
        ? `¡Bloque perfecto! ${aciertosBloque} / ${totalBloque} ✅`
        : `Resultado del bloque: ${aciertosBloque} / ${totalBloque} aciertos 💡`;
    explicacion.textContent =
        "Revisa el solucionario detallado de cada espacio antes de continuar:";

    usuario.estadoFinal.bloqueActual = indiceBloque + 1;
    usuario.progreso.final = Math.max(
        usuario.progreso.final || 0,
        Math.round(((indiceBloque + 1) / bloquesCronica.length) * 100)
    );

    if (window.TipikaRacha) {
        TipikaRacha.registrarEjercicioModulo(usuario);
    }

    guardar();
    actualizarBarraProgreso();

    btnAceptar.disabled = true;
    btnContinuar.textContent =
        indiceBloque === bloquesCronica.length - 1
            ? "Finalizar Prueba Suprema 🏆"
            : "Continuar al siguiente bloque →";
    btnContinuar.classList.remove("oculto");
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function mostrarModalGraduacion() {
    const modal = document.getElementById("modalGraduacionFinal");
    const precision =
        respondidosSesion > 0
            ? Math.round((aciertosSesion / respondidosSesion) * 100)
            : 100;

    document.getElementById("resumenAciertosFinal").textContent =
        `${aciertosSesion} / ${TOTAL_ESPACIOS}`;
    document.getElementById("resumenPrecisionFinal").textContent = `${precision}%`;
    document.getElementById("resumenPuntosFinal").textContent = `+${aciertosSesion * 10} pts`;

    modal.classList.remove("oculto");
}

btnAceptar.addEventListener("click", verificarBloqueActual);

btnContinuar.addEventListener("click", () => {
    indiceBloque++;

    if (indiceBloque >= bloquesCronica.length) {
        usuario.progreso.final = 100;
        usuario.estadoFinal.bloqueActual = 0;

        if (window.TipikaLogros) {
            TipikaLogros.registrarModuloFinalizado(
                usuario,
                "final",
                aciertosSesion >= TOTAL_ESPACIOS
            );
        }

        if (window.TipikaRacha) {
            TipikaRacha.registrarModuloCompletado(usuario, { silenciarLogros: true });
        }

        guardar(true);
        mostrarModalGraduacion();
        return;
    }

    cargarBloque();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Controles de pantalla introductoria y modal final
const vistaIntroModulo = document.getElementById("vistaIntroModulo");
const vistaActividadModulo = document.getElementById("vistaActividadModulo");
const btnIniciarActividadModulo = document.getElementById("btnIniciarActividadModulo");

if (btnIniciarActividadModulo) {
    btnIniciarActividadModulo.addEventListener("click", () => {
        vistaIntroModulo.classList.add("oculto");
        vistaActividadModulo.classList.remove("oculto");
        aciertosSesion = 0;
        respondidosSesion = 0;
        cargarBloque();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

const btnReintentarFinal = document.getElementById("btnReintentarFinal");
if (btnReintentarFinal) {
    btnReintentarFinal.addEventListener("click", () => {
        document.getElementById("modalGraduacionFinal").classList.add("oculto");
        indiceBloque = 0;
        aciertosSesion = 0;
        respondidosSesion = 0;
        usuario.estadoFinal.bloqueActual = 0;
        cargarBloque();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

const btnVolverInicioFinal = document.getElementById("btnVolverInicioFinal");
if (btnVolverInicioFinal) {
    btnVolverInicioFinal.addEventListener("click", () => {
        window.location.href = "inicio.html";
    });
}