const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuario) {
    window.location.href = "index.html";
}

if (usuario && !usuario.progreso) {
    usuario.progreso = {
        bv: 0,
        csz: 0,
        gj: 0,
        h: 0,
        final: 0
    };
    localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
}

if (window.TipikaRacha && usuario) {
    TipikaRacha.sincronizarUsuario(usuario);
    TipikaRacha.renderizarWidgetRacha(usuario);
}

function actualizarProgresoTarjeta(modulo, idPorcentaje, idBarra) {
    const valor = (usuario && usuario.progreso && usuario.progreso[modulo]) || 0;

    const textoPorcentaje = document.getElementById(idPorcentaje);
    const barra = document.getElementById(idBarra);

    if (textoPorcentaje) {
        textoPorcentaje.textContent = `${valor}%`;
    }

    if (barra) {
        barra.style.width = `${valor}%`;
    }
}

actualizarProgresoTarjeta("bv", "porcentajeBV", "barraBV");
actualizarProgresoTarjeta("csz", "porcentajeCSZ", "barraCSZ");
actualizarProgresoTarjeta("h", "porcentajeH", "barraH");
actualizarProgresoTarjeta("gj", "porcentajeGJ", "barraGJ");

// ==========================================================================
// TARJETA 1: PALABRAS ALEATORIAS PARA VER CÓMO SE ESCRIBEN
// ==========================================================================
const bancoPalabrasOrtografia = [
    {
        modulo: "B / V",
        html: 'a<span class="letra-clave">b</span>sor<span class="letra-clave">b</span>er',
        pista: "Se escribe con <strong>b</strong> en ambas sílabas (no confundir con <em>absolver</em>)."
    },
    {
        modulo: "H",
        html: 'e<span class="letra-clave">xh</span>i<span class="letra-clave">b</span>ir',
        pista: "Lleva <strong>h</strong> intercalada después de <strong>x</strong> y se escribe con <strong>b</strong>."
    },
    {
        modulo: "G / J",
        html: 'gara<span class="letra-clave">j</span>e',
        pista: "Las palabras terminadas en <strong>-aje</strong> siempre se escriben con <strong>j</strong>."
    },
    {
        modulo: "C / S / Z",
        html: 'de<span class="letra-clave">c</span>i<span class="letra-clave">s</span>ión',
        pista: "Se escribe primero con <strong>c</strong> y termina en <strong>-sión</strong> (afín a <em>decisivo</em>)."
    },
    {
        modulo: "H",
        html: 'almo<span class="letra-clave">h</span>ada',
        pista: "Lleva <strong>h</strong> intercalada entre vocales (como <em>zanahoria</em> y <em>ahorro</em>)."
    },
    {
        modulo: "B / V",
        html: 'atra<span class="letra-clave">v</span>esar',
        pista: "Se escribe con <strong>v</strong> en todas sus formas: <em>atravieso, atravesó, atravesar</em>."
    },
    {
        modulo: "C / S / Z",
        html: 'con<span class="letra-clave">sc</span>ien<span class="letra-clave">c</span>ia',
        pista: "Conserva el grupo <strong>-sc-</strong> antes de la <strong>i</strong> y termina en <strong>-cia</strong>."
    },
    {
        modulo: "G / J",
        html: 'prote<span class="letra-clave">g</span>er',
        pista: "Los verbos terminados en <strong>-ger</strong> y <strong>-gir</strong> van con <strong>g</strong> (excepto <em>tejer</em> y <em>crujir</em>)."
    },
    {
        modulo: "H",
        html: '<span class="letra-clave">h</span>er<span class="letra-clave">b</span>í<span class="letra-clave">v</span>oro',
        pista: "Empieza por <strong>h</strong> (de <em>hierba</em>) y lleva <strong>b</strong> seguida de la terminación <strong>-ívoro</strong>."
    },
    {
        modulo: "C / S / Z",
        html: 'esca<span class="letra-clave">s</span>e<span class="letra-clave">z</span>',
        pista: "Se escribe con <strong>s</strong> intermedia y termina en <strong>-ez</strong> (sustantivo abstracto)."
    },
    {
        modulo: "G / J",
        html: 'extran<span class="letra-clave">j</span>ero',
        pista: "Las palabras terminadas en <strong>-jero</strong> y <strong>-jería</strong> se escriben con <strong>j</strong>."
    },
    {
        modulo: "B / V",
        html: 'mo<span class="letra-clave">v</span>ilidad',
        pista: "Viene de <em>móvil</em>, por eso se escribe con <strong>v</strong> y no con <em>b</em>."
    },
    {
        modulo: "H",
        html: '<span class="letra-clave">h</span>uella',
        pista: "Todas las palabras que comienzan por los diptongos <strong>hue-</strong> y <strong>hie-</strong> llevan <strong>h</strong>."
    },
    {
        modulo: "C / S / Z",
        html: 'adole<span class="letra-clave">sc</span>ente',
        pista: "Se escribe con el grupo <strong>-sc-</strong> (igual que <em>crecer</em> y <em>conocer</em>)."
    },
    {
        modulo: "G / J",
        html: 'corri<span class="letra-clave">j</span>a',
        pista: "En <em>corregir</em>, la <strong>g</strong> cambia a <strong>j</strong> delante de <strong>a</strong> u <strong>o</strong> para mantener el sonido."
    },
    {
        modulo: "B / V",
        html: 'bien<span class="letra-clave">v</span>enida',
        pista: "Une <em>bien</em> (con <strong>b</strong>) y <em>venida</em> (del verbo <em>venir</em>, con <strong>v</strong>)."
    }
];

let indicePalabraActual = Math.floor(Math.random() * bancoPalabrasOrtografia.length);

function mostrarPalabraAleatoria(evitarAnterior = true) {
    if (bancoPalabrasOrtografia.length > 1 && evitarAnterior) {
        let nuevoIndice = indicePalabraActual;
        while (nuevoIndice === indicePalabraActual) {
            nuevoIndice = Math.floor(Math.random() * bancoPalabrasOrtografia.length);
        }
        indicePalabraActual = nuevoIndice;
    }

    const item = bancoPalabrasOrtografia[indicePalabraActual];
    const badge = document.getElementById("palabraModuloBadge");
    const texto = document.getElementById("palabraDestacadaTexto");
    const pista = document.getElementById("palabraPistaTexto");

    if (badge) badge.textContent = item.modulo;
    if (texto) texto.innerHTML = item.html;
    if (pista) pista.innerHTML = item.pista;
}

mostrarPalabraAleatoria(false);

const btnCambiarPalabra = document.getElementById("btnCambiarPalabra");
if (btnCambiarPalabra) {
    btnCambiarPalabra.addEventListener("click", () => {
        mostrarPalabraAleatoria(true);
    });
}

// ==========================================================================
// TARJETA 2: MENSAJES DE MOTIVACIÓN
// ==========================================================================
const mensajesMotivacion = [
    {
        frase: "«Cada palabra que aprendes a escribir bien es una herramienta más para expresar tus grandes ideas.»",
        subtitulo: "🚀 Sigue practicando a tu ritmo, ¡lo estás haciendo genial!"
    },
    {
        frase: "«Equivocarse al practicar no es retroceder: es entrenar tu ojo para no volver a dudar.»",
        subtitulo: "💡 Cada intento te acerca a dominar la ortografía."
    },
    {
        frase: "«Diez minutos de práctica hoy valen más que horas de duda mañana.»",
        subtitulo: "🔥 Mantén encendida tu racha diaria en TIPIKA."
    },
    {
        frase: "«Escribir con claridad y buena ortografía es la mejor carta de presentación de tu talento.»",
        subtitulo: "✨ Tu esfuerzo de hoy se nota en cada texto que escribes."
    },
    {
        frase: "«No tienes que saberlo todo al instante; basta con avanzar un módulo a la vez.»",
        subtitulo: "🏆 La Prueba Suprema te espera cuando estés listo."
    },
    {
        frase: "«Las grandes metas se construyen con pequeños logros diarios. ¡Hoy ya diste el primer paso!»",
        subtitulo: "🌟 Confía en tu progreso, vas por muy buen camino."
    },
    {
        frase: "«Aprender en compañía hace que los retos sean más divertidos y fáciles de superar.»",
        subtitulo: "🤝 Comparte tus avances y sigue sumando puntos."
    },
    {
        frase: "«La constancia convierte las reglas difíciles en hábitos naturales.»",
        subtitulo: "🎯 ¡Tú puedes dominar la B/V, C/S/Z, H y G/J!"
    }
];

let indiceMotivacionActual = Math.floor(Math.random() * mensajesMotivacion.length);

function mostrarMensajeMotivacion(evitarAnterior = true) {
    if (mensajesMotivacion.length > 1 && evitarAnterior) {
        let nuevoIndice = indiceMotivacionActual;
        while (nuevoIndice === indiceMotivacionActual) {
            nuevoIndice = Math.floor(Math.random() * mensajesMotivacion.length);
        }
        indiceMotivacionActual = nuevoIndice;
    }

    const item = mensajesMotivacion[indiceMotivacionActual];
    const elFrase = document.getElementById("motivacionTexto");
    const elSub = document.getElementById("motivacionSubtitulo");

    if (elFrase) elFrase.textContent = item.frase;
    if (elSub) elSub.textContent = item.subtitulo;
}

mostrarMensajeMotivacion(false);

const btnCambiarMotivacion = document.getElementById("btnCambiarMotivacion");
if (btnCambiarMotivacion) {
    btnCambiarMotivacion.addEventListener("click", () => {
        mostrarMensajeMotivacion(true);
    });
}

// ==========================================================================
// TARJETA 3: CÁPSULAS ORTOGRÁFICAS
// ==========================================================================
const capsulasOrtograficas = [
    {
        modulo: "💡 Regla B / V",
        regla: "Se escriben con <strong>b</strong> los verbos terminados en <strong>-bir</strong>, excepto <em>hervir, servir y vivir</em>.",
        ejemplo: "Ej.: escribir, recibir, subir"
    },
    {
        modulo: "💡 Regla B / V",
        regla: "Después de las letras <strong>n, d</strong> y <strong>b</strong> se escribe siempre <strong>v</strong>.",
        ejemplo: "Ej.: invierno, advertir, obvio"
    },
    {
        modulo: "💡 Regla C / S / Z",
        regla: "Las palabras que terminan en <strong>-z</strong> cambian a <strong>-c-</strong> al formar el plural o sus derivados.",
        ejemplo: "Ej.: lápiz → lápices, feliz → felicidad"
    },
    {
        modulo: "💡 Regla C / S / Z",
        regla: "Se escriben con <strong>s</strong> los adjetivos terminados en <strong>-oso</strong> y <strong>-osa</strong>.",
        ejemplo: "Ej.: valioso, hermosa, curioso"
    },
    {
        modulo: "💡 Regla H",
        regla: "Llevan <strong>h</strong> inicial todas las palabras que empiezan por los diptongos <strong>hie-</strong>, <strong>hue-</strong> y <strong>hui-</strong>.",
        ejemplo: "Ej.: hielo, huella, huida"
    },
    {
        modulo: "💡 Regla H",
        regla: "Todas las formas de los verbos <strong>haber, hacer, hallar, hablar y habitar</strong> se escriben con <strong>h</strong>.",
        ejemplo: "Ej.: había, hicimos, hallazgo"
    },
    {
        modulo: "💡 Regla G / J",
        regla: "Los verbos terminados en <strong>-ger</strong> y <strong>-gir</strong> se escriben con <strong>g</strong>, excepto <em>tejer y crujir</em>.",
        ejemplo: "Ej.: proteger, elegir, dirigir"
    },
    {
        modulo: "💡 Regla G / J",
        regla: "Se escriben con <strong>j</strong> las palabras que terminan en <strong>-aje</strong> y <strong>-eje</strong>.",
        ejemplo: "Ej.: paisaje, equipaje, despeje"
    }
];

let indiceTipActual = new Date().getDate() % capsulasOrtograficas.length;

function renderizarCapsulaOrtografica() {
    const item = capsulasOrtograficas[indiceTipActual];
    const badge = document.getElementById("tipModuloBadge");
    const texto = document.getElementById("tipReglaTexto");
    const ejemplo = document.getElementById("tipEjemploTexto");

    if (badge) badge.textContent = item.modulo;
    if (texto) texto.innerHTML = item.regla;
    if (ejemplo) ejemplo.textContent = item.ejemplo;
}

renderizarCapsulaOrtografica();

const btnCambiarTip = document.getElementById("btnCambiarTip");
if (btnCambiarTip) {
    btnCambiarTip.addEventListener("click", () => {
        indiceTipActual = (indiceTipActual + 1) % capsulasOrtograficas.length;
        renderizarCapsulaOrtografica();
    });
}

// ==========================================================================
// CONTROL DE DESBLOQUEO DE LA EVALUACIÓN FINAL (B/V, C/S/Z, H y G/J al 100%)
// ==========================================================================
function actualizarEstadoModuloFinal() {
    const prog = (usuario && usuario.progreso) || {};
    const requisitos = [
        { clave: "bv", nombre: "B/V", listo: (prog.bv || 0) >= 100 },
        { clave: "csz", nombre: "C/S/Z", listo: (prog.csz || 0) >= 100 },
        { clave: "h", nombre: "H", listo: (prog.h || 0) >= 100 },
        { clave: "gj", nombre: "G/J", listo: (prog.gj || 0) >= 100 }
    ];

    const completados = requisitos.filter((r) => r.listo).length;
    const faltantes = requisitos.filter((r) => !r.listo).map((r) => r.nombre);
    const estaDesbloqueado = completados === requisitos.length;

    const cardFinal = document.getElementById("cardModuloFinal");
    const badgeFinal = document.getElementById("badgeEstadoFinal");
    const descFinal = document.getElementById("descModuloFinal");
    const labelProgresoFinal = document.getElementById("labelProgresoFinal");
    const porcentajeFinal = document.getElementById("porcentajeFinal");
    const barraFinal = document.getElementById("barraFinal");
    const btnFinal = document.getElementById("btnFinal");

    if (!cardFinal || !btnFinal) return;

    if (estaDesbloqueado) {
        const valorFinal = prog.final || 0;
        cardFinal.classList.remove("bloqueado");
        cardFinal.classList.add("desbloqueado");

        if (badgeFinal) badgeFinal.textContent = "🏆 Prueba Suprema";
        if (descFinal) {
            descFinal.textContent =
                "«La Crónica del Guardabosques»: integra todas las reglas en 27 espacios.";
        }
        if (labelProgresoFinal) labelProgresoFinal.textContent = "Progreso";
        if (porcentajeFinal) porcentajeFinal.textContent = `${valorFinal}%`;
        if (barraFinal) barraFinal.style.width = `${valorFinal}%`;

        btnFinal.disabled = false;
        btnFinal.textContent = valorFinal >= 100 ? "Volver a practicar" : "Iniciar Prueba";
        btnFinal.onclick = () => {
            window.location.href = "final.html";
        };
    } else {
        const pctRequisitos = Math.round((completados / requisitos.length) * 100);
        cardFinal.classList.remove("desbloqueado");
        cardFinal.classList.add("bloqueado");

        if (badgeFinal) badgeFinal.textContent = "🔒 Bloqueado";
        if (descFinal) {
            descFinal.textContent = `Completa al 100% los módulos pendientes (${faltantes.join(", ")}) para habilitar esta prueba.`;
        }
        if (labelProgresoFinal) labelProgresoFinal.textContent = "Módulos listos";
        if (porcentajeFinal) porcentajeFinal.textContent = `${completados} / 4`;
        if (barraFinal) barraFinal.style.width = `${pctRequisitos}%`;

        btnFinal.disabled = true;
        btnFinal.textContent = "🔒 Bloqueado";
    }
}

actualizarEstadoModuloFinal();

const btnBV = document.getElementById("btnBV");
if (btnBV) {
    btnBV.addEventListener("click", () => {
        window.location.href = "bv.html";
    });
}

const btnCSZ = document.getElementById("btnCSZ");
if (btnCSZ) {
    btnCSZ.addEventListener("click", () => {
        window.location.href = "csz.html";
    });
}

const btnH = document.getElementById("btnH");
if (btnH) {
    btnH.addEventListener("click", () => {
        window.location.href = "h.html";
    });
}

const btnGJ = document.getElementById("btnGJ");
if (btnGJ) {
    btnGJ.addEventListener("click", () => {
        window.location.href = "gj.html";
    });
}