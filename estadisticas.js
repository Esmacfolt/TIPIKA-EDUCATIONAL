const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuario) {
    window.location.href = "index.html";
}

if (window.TipikaRacha) {
    TipikaRacha.sincronizarUsuario(usuario);
}

function obtenerDatosModulo(claveModulo, claveEstado, claveProgreso) {
    const stats = usuario.estadisticas && usuario.estadisticas[claveModulo];
    if (stats && ((stats.aciertos || 0) > 0 || (stats.errores || 0) > 0)) {
        return {
            aciertos: stats.aciertos || 0,
            errores: stats.errores || 0
        };
    }

    const estado = usuario[claveEstado];
    const progreso = (usuario.progreso && usuario.progreso[claveProgreso]) || 0;
    if (estado) {
        const aciertosPrevios = estado.aciertos || 0;
        const respondidasPrevias =
            estado.preguntaActual > 0
                ? estado.preguntaActual
                : progreso === 100
                ? 10
                : aciertosPrevios;
        const erroresPrevios = Math.max(0, respondidasPrevias - aciertosPrevios);
        return {
            aciertos: aciertosPrevios,
            errores: erroresPrevios
        };
    }

    return { aciertos: 0, errores: 0 };
}

const datosBV = obtenerDatosModulo("bv", "estadoBV", "bv");
const datosCSZ = obtenerDatosModulo("csz", "estadoCSZ", "csz");
const datosGJ = obtenerDatosModulo("gj", "estadoGJ", "gj");
const datosH = obtenerDatosModulo("h", "estadoH", "h");
const datosFinal = obtenerDatosModulo("final", "estadoFinal", "final");

const totalAciertos =
    datosBV.aciertos + datosCSZ.aciertos + datosGJ.aciertos + datosH.aciertos + datosFinal.aciertos;

const totalErrores =
    datosBV.errores + datosCSZ.errores + datosGJ.errores + datosH.errores + datosFinal.errores;

const totalEjercicios = totalAciertos + totalErrores;

const precisionMedia =
    totalEjercicios > 0
        ? Math.round((totalAciertos / totalEjercicios) * 100)
        : 0;

const racha = usuario.racha || 0;
const record = Math.max(usuario.recordRacha || 0, racha);
const puntos = usuario.puntos || 0;

if (window.TipikaRacha) {
    TipikaRacha.renderizarWidgetRacha(usuario);
}

document.getElementById("ejerciciosCompletados").textContent = totalEjercicios;
document.getElementById("detalleEjercicios").textContent =
    `${totalAciertos} correctos · ${totalErrores} incorrectos`;

document.getElementById("precisionMedia").textContent = `${precisionMedia}%`;
document.getElementById("detallePrecision").textContent =
    `${totalAciertos} de ${totalEjercicios} correctas`;

document.getElementById("rachaActual").textContent =
    `${racha} ${racha === 1 ? "Día" : "Días"}`;
document.getElementById("recordRacha").textContent =
    `Récord ${record} ${record === 1 ? "día" : "días"}`;

document.getElementById("puntosTotales").textContent =
    puntos.toLocaleString("es-CO");

function pintarModulo(datos, idTexto, idBarra) {
    const total = datos.aciertos + datos.errores;
    const porcentaje = total > 0 ? Math.round((datos.aciertos / total) * 100) : 0;

    const texto = document.getElementById(idTexto);
    const barra = document.getElementById(idBarra);

    texto.textContent = `${porcentaje}%`;
    texto.title = `${datos.aciertos} correctas de ${total} respondidas`;
    barra.style.width = `${porcentaje}%`;
}

pintarModulo(datosBV, "precBV", "barraPrecBV");
pintarModulo(datosCSZ, "precCSZ", "barraPrecCSZ");
pintarModulo(datosGJ, "precGJ", "barraPrecGJ");
pintarModulo(datosH, "precH", "barraPrecH");
pintarModulo(datosFinal, "precFinal", "barraPrecFinal");