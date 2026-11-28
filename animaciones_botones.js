/* ==========================================================================
   TIPIKA - MICRO-INTERACCIONES DE ONDA (RIPPLE) Y CHISPAS PARA BOTONES
   ========================================================================== */
(function () {
    const SELECTOR_BOTONES = [
        "button",
        ".btn-modal-whatsapp",
        ".racha",
        "#irLogin",
        "#irRegistro"
    ].join(",");

    const SELECTOR_CHISPAS = [
        "#btnEmpezarReto",
        "#btnReclamarRegalo",
        "#btnContinuar",
        "#btnContinuarReto",
        "#btnBV",
        "#btnCSZ",
        "#btnH",
        "#btnGJ",
        ".card-modulo button",
        ".btn-accion-cuenta",
        "button[type='submit']"
    ].join(",");

    const COLORES_CHISPAS = ["#e0fe52", "#6459e8", "#fa898b", "#38bdf8", "#facc15"];

    function crearOndaRipple(boton, evento) {
        if (boton.disabled) return;
        if (
            boton.classList.contains("btn-cerrar-modal") ||
            boton.classList.contains("toast-logro-cerrar")
        ) {
            return;
        }

        const rect = boton.getBoundingClientRect();
        const diametro = Math.max(rect.width, rect.height);
        const radio = diametro / 2;

        const x =
            typeof evento.clientX === "number" && evento.clientX > 0
                ? evento.clientX - rect.left - radio
                : rect.width / 2 - radio;
        const y =
            typeof evento.clientY === "number" && evento.clientY > 0
                ? evento.clientY - rect.top - radio
                : rect.height / 2 - radio;

        const onda = document.createElement("span");
        onda.className = "tipika-ripple";
        onda.style.width = `${diametro}px`;
        onda.style.height = `${diametro}px`;
        onda.style.left = `${x}px`;
        onda.style.top = `${y}px`;

        const anterior = boton.querySelector(".tipika-ripple");
        if (anterior) anterior.remove();

        boton.appendChild(onda);
        onda.addEventListener("animationend", () => onda.remove(), { once: true });
    }

    function lanzarChispas(evento) {
        const x =
            typeof evento.clientX === "number" && evento.clientX > 0
                ? evento.clientX
                : window.innerWidth / 2;
        const y =
            typeof evento.clientY === "number" && evento.clientY > 0
                ? evento.clientY
                : window.innerHeight / 2;

        for (let i = 0; i < 10; i++) {
            const chispa = document.createElement("span");
            chispa.className = "tipika-sparkle";

            const angulo = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
            const distancia = 32 + Math.random() * 38;
            const dx = Math.cos(angulo) * distancia;
            const dy = Math.sin(angulo) * distancia;

            chispa.style.left = `${x - 4}px`;
            chispa.style.top = `${y - 4}px`;
            chispa.style.backgroundColor = COLORES_CHISPAS[i % COLORES_CHISPAS.length];
            chispa.style.setProperty("--dx", `${dx.toFixed(1)}px`);
            chispa.style.setProperty("--dy", `${dy.toFixed(1)}px`);

            document.body.appendChild(chispa);
            chispa.addEventListener("animationend", () => chispa.remove(), { once: true });
        }
    }

    document.addEventListener("pointerdown", (e) => {
        const boton = e.target.closest(SELECTOR_BOTONES);
        if (!boton || boton.disabled) return;

        crearOndaRipple(boton, e);

        if (boton.matches(SELECTOR_CHISPAS)) {
            lanzarChispas(e);
        }
    });
})();
/* ==========================================================================
   SISTEMA GLOBAL DE EFECTOS DE SONIDO - TIPIKA (VERSIÓN DEFINITIVA)
   ========================================================================== */
(function sistemaSonidosTipika() {
    const rutasSonidos = {
        click: "click.wav",
        correcto: "correcto.wav",
        error: "error1.wav",
        logro: "logro desbloqueado.wav",
        moduloCompleto: "modulo completo.mp3"
    };

    const bancoAudios = {};
    Object.keys(rutasSonidos).forEach(clave => {
        const audio = new Audio(encodeURI(rutasSonidos[clave]));
        audio.preload = "auto";
        bancoAudios[clave] = audio;
    });

    const ultimosTiempos = {};
    let sonidoFinModuloYaReproducido = false;

    function reproducirSonido(tipo, cooldownMs = 150) {
        const ahora = Date.now();
        if (ultimosTiempos[tipo] && (ahora - ultimosTiempos[tipo]) < cooldownMs) {
            return;
        }
        ultimosTiempos[tipo] = ahora;

        const base = bancoAudios[tipo];
        if (!base) return;

        try {
            const instancia = base.cloneNode(true);
            instancia.volume = tipo === "click" ? 0.45 : 0.9;
            const promesa = instancia.play();
            if (promesa !== undefined) {
                promesa.catch(err => {
                    console.warn("TIPIKA Audio bloqueado o archivo no encontrado:", rutasSonidos[tipo], err);
                });
            }
        } catch (e) {
            // Fallback silencioso
        }
    }

    window.TipikaSonidos = {
        reproducir: reproducirSonido
    };

    // 1. SONIDO DE CLIC EN ELEMENTOS INTERACTIVOS
    document.addEventListener("pointerdown", function (e) {
        const objetivo = e.target.closest(
            "button, a, select, input[type='submit'], input[type='button'], " +
            "[role='button'], .opcion, .ficha-palabra, .hueco-cronica, " +
            ".btn-ficha-banco, .btn-volver, .card-modulo button"
        );
        if (objetivo && !objetivo.disabled && !objetivo.classList.contains("bloqueado")) {
            reproducirSonido("click", 80);
        }
    }, true);

    // 2 y 3. DETECTAR RESPUESTA CORRECTA O ERRÓNEA
    function verificarEstadoRespuesta(panel) {
        if (!panel || panel.classList.contains("oculto")) return;

        const clasesPanel = (panel.className || "").toLowerCase();
        const tituloEl = panel.querySelector("h2, h3, #tituloResultado, #tituloResultadoReto");
        const textoTitulo = (tituloEl ? tituloEl.textContent : panel.textContent || "").trim().toLowerCase();

        if (textoTitulo.includes("graduación") || textoTitulo.includes("módulo completado")) return;

        const claseEsError = /\b(incorrect[oa]?|error|errone[oa]?|fall[oa]|mal|rojo)\b/.test(clasesPanel);
        const claseEsCorrecto = /\b(correct[oa]?|acierto|exito|bien|verde)\b/.test(clasesPanel);

        if (claseEsError) {
            reproducirSonido("error", 450);
            return;
        }
        if (claseEsCorrecto) {
            reproducirSonido("correcto", 450);
            return;
        }

        const textoEsError =
            textoTitulo.includes("incorrect") ||
            textoTitulo.includes("error") ||
            textoTitulo.includes("erróne") ||
            textoTitulo.includes("inténtalo") ||
            textoTitulo.includes("intentar") ||
            textoTitulo.includes("falla") ||
            textoTitulo.includes("equivoc") ||
            textoTitulo.includes("ups") ||
            textoTitulo.includes("casi") ||
            textoTitulo.includes("no es") ||
            textoTitulo.includes("revisa") ||
            textoTitulo.includes("vuelve");

        const textoEsCorrecto =
            textoTitulo.includes("correct") ||
            textoTitulo.includes("acert") ||
            textoTitulo.includes("excelente") ||
            textoTitulo.includes("muy bien") ||
            textoTitulo.includes("¡bien") ||
            textoTitulo.includes("genial") ||
            textoTitulo.includes("perfecto") ||
            textoTitulo.includes("bravo") ||
            textoTitulo.includes("super") ||
            textoTitulo.includes("logrado");

        if (textoEsError) {
            reproducirSonido("error", 450);
            return;
        }
        if (textoEsCorrecto) {
            reproducirSonido("correcto", 450);
            return;
        }

        const hayOpcionIncorrecta = document.querySelector(".incorrecta, .estado-incorrecto, .fail, .error");
        const hayOpcionCorrecta = document.querySelector(".correcta, .estado-correcto, .ok");

        if (hayOpcionIncorrecta) {
            reproducirSonido("error", 450);
        } else if (hayOpcionCorrecta) {
            reproducirSonido("correcto", 450);
        }
    }

    // 5. VERIFICAR SI EL MÓDULO O RETO ACABA DE TERMINAR
    function verificarFinDeModulo() {
        if (sonidoFinModuloYaReproducido) return;

        // A) Verificar si el porcentaje de progreso llegó a 100%
        const elPorcentaje = document.getElementById("porcentaje") || document.getElementById("porcentajeReto");
        if (elPorcentaje && elPorcentaje.textContent.replace(/\s+/g, "") === "100%") {
            sonidoFinModuloYaReproducido = true;
            reproducirSonido("moduloCompleto", 1200);
            return;
        }

        // B) Verificar si la tarjeta principal muestra la pantalla final de resumen/cierre
        const tarjeta = document.querySelector(".tarjeta, .tarjeta-ejercicio");
        if (tarjeta) {
            const textoTarjeta = (tarjeta.textContent || "").toLowerCase();
            const esPantallaFinal =
                textoTarjeta.includes("módulo completado") ||
                textoTarjeta.includes("actividad completada") ||
                textoTarjeta.includes("reto completado") ||
                textoTarjeta.includes("¡felicidades!") ||
                textoTarjeta.includes("¡excelente trabajo!") ||
                textoTarjeta.includes("resumen de resultados") ||
                textoTarjeta.includes("puntuación final") ||
                textoTarjeta.includes("puntaje final") ||
                (textoTarjeta.includes("volver al inicio") && (textoTarjeta.includes("aciertos") || textoTarjeta.includes("precisión") || textoTarjeta.includes("puntos")));

            if (esPantallaFinal) {
                sonidoFinModuloYaReproducido = true;
                reproducirSonido("moduloCompleto", 1200);
            }
        }
    }

    // Respaldo al hacer clic en Aceptar o Continuar
    document.addEventListener("click", function (e) {
        const btnAceptar = e.target.closest("#btnAceptar, #btnAceptarReto");
        if (btnAceptar) {
            setTimeout(() => {
                const panel = document.getElementById("panelResultado") || document.getElementById("panelResultadoReto");
                verificarEstadoRespuesta(panel);
            }, 60);
        }

        const btnContinuar = e.target.closest("#btnContinuar, #btnContinuarReto");
        if (btnContinuar) {
            setTimeout(verificarFinDeModulo, 60);
        }
    });

    function iniciarObservadores() {
        // Observar paneles de resultado
        ["panelResultado", "panelResultadoReto"].forEach(id => {
            const panel = document.getElementById(id);
            if (!panel) return;

            const obsPanel = new MutationObserver(() => {
                if (!panel.classList.contains("oculto")) {
                    setTimeout(() => verificarEstadoRespuesta(panel), 20);
                }
            });

            obsPanel.observe(panel, {
                attributes: true,
                attributeFilter: ["class", "style"],
                childList: true,
                subtree: true
            });
        });

        // Observar progreso (100%) y tarjeta principal para detectar cierre de módulo
        ["porcentaje", "porcentajeReto"].forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            const obsPct = new MutationObserver(() => verificarFinDeModulo());
            obsPct.observe(el, { childList: true, characterData: true, subtree: true });
        });

        const tarjeta = document.querySelector(".tarjeta, .tarjeta-ejercicio");
        if (tarjeta) {
            const obsTarjeta = new MutationObserver(() => verificarFinDeModulo());
            obsTarjeta.observe(tarjeta, { childList: true, subtree: true });
        }

        // Modal de graduación final (final_2.html)
        const modalFinal = document.getElementById("modalGraduacionFinal");
        if (modalFinal) {
            let modalOculto = modalFinal.classList.contains("oculto");
            const obsModal = new MutationObserver(() => {
                const ocultoAhora = modalFinal.classList.contains("oculto");
                if (modalOculto && !ocultoAhora) {
                    sonidoFinModuloYaReproducido = true;
                    reproducirSonido("moduloCompleto", 1200);
                }
                modalOculto = ocultoAhora;
            });
            obsModal.observe(modalFinal, { attributes: true, attributeFilter: ["class"] });
        }

        // Notificaciones de logros desbloqueados
        const obsGlobal = new MutationObserver(mutaciones => {
            for (const mut of mutaciones) {
                for (const nodo of mut.addedNodes) {
                    if (!(nodo instanceof HTMLElement)) continue;
                    const clase = (nodo.className || "").toString().toLowerCase();
                    const id = (nodo.id || "").toLowerCase();
                    const texto = (nodo.textContent || "").toLowerCase();

                    if (
                        (clase.includes("logro") || id.includes("logro")) &&
                        (texto.includes("desbloqueado") || texto.includes("nuevo logro") || clase.includes("toast") || clase.includes("notificacion"))
                    ) {
                        reproducirSonido("logro", 800);
                    }
                }
            }
        });

        if (document.body) {
            obsGlobal.observe(document.body, { childList: true, subtree: true });
        }
    }

    // Interceptar localStorage para logros y progreso al 100%
    const setItemOriginal = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (clave, valor) {
        const valorAnterior = localStorage.getItem(clave);
        setItemOriginal(clave, valor);

        try {
            const k = (clave || "").toLowerCase();
            const vNuevo = String(valor || "");
            const vViejo = String(valorAnterior || "");

            if (
                (k.includes("progreso") || k.includes("modulo") || k.includes("bv") || k.includes("csz") || k.includes("gj") || k.includes("final")) &&
                vNuevo.includes("100") && !vViejo.includes("100")
            ) {
                sonidoFinModuloYaReproducido = true;
                reproducirSonido("moduloCompleto", 1200);
            }

            if (k.includes("logro") && vNuevo !== vViejo) {
                const cantidadDesbloqueados = (str) => (str.match(/"desbloqueado"\s*:\s*true/gi) || []).length;
                if (cantidadDesbloqueados(vNuevo) > cantidadDesbloqueados(vViejo)) {
                    reproducirSonido("logro", 800);
                }
            }
        } catch (e) {
            // Ignorar
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarObservadores);
    } else {
        iniciarObservadores();
    }
})();