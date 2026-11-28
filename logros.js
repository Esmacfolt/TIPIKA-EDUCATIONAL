(function () {
    const MESES_CORTOS = [
        "Ene", "Feb", "Mar", "Abr", "May", "Jun",
        "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"
    ];

    const ICONOS_SVG = {
        fuego: `
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M35.5 6C36.8 14.5 31.2 19.8 27.6 23.6C23.5 27.9 21 32.3 21 38C21 44.5 26 50 32.8 50C39.9 50 45 44.2 45 36.8C45 31.5 42.6 26.6 39.2 22.8C38.8 27.1 36.2 29.8 33.4 30.6C36.2 25.1 38.4 16.5 35.5 6Z" fill="#EF4444"/>
                <path d="M32.4 29.5C28.8 33 27 36.4 27 40.3C27 44.6 30.1 48 34 48C38 48 41 44.6 41 40.2C41 36.5 38.7 33.4 36.3 31.2C35.8 33.8 34.2 35.3 32.4 35.7C33.4 33.6 33.6 31.4 32.4 29.5Z" fill="#FDE047"/>
                <path d="M21 26C17.2 30.2 15 35 15 40.5C15 50.2 22.6 58 32.3 58C42.1 58 49 50.2 49 40.3C49 34.5 46.5 28.9 42.3 24.5C43.6 28.8 43.2 33.2 40.8 36.6C41.2 43.4 36.8 48.8 31.5 48.8C25.9 48.8 21.8 43.8 21.8 37.8C21.8 33.4 23.4 29.6 26.1 26.5C23.8 26.8 22.2 26.6 21 26Z" fill="#F04438"/>
            </svg>`,
        trofeo: `
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 12H46V27C46 34.7 39.7 41 32 41C24.3 41 18 34.7 18 27V12Z" fill="#FACC15"/>
                <path d="M18 16H11C11 23.5 14.2 28.5 19.5 30" stroke="#EAB308" stroke-width="4.5" stroke-linecap="round"/>
                <path d="M46 16H53C53 23.5 49.8 28.5 44.5 30" stroke="#EAB308" stroke-width="4.5" stroke-linecap="round"/>
                <rect x="28" y="40" width="8" height="10" fill="#EAB308"/>
                <rect x="21" y="49" width="22" height="6" rx="3" fill="#CA8A04"/>
                <path d="M32 18L34.2 22.5L39.2 23.2L35.6 26.7L36.5 31.6L32 29.3L27.5 31.6L28.4 26.7L24.8 23.2L29.8 22.5L32 18Z" fill="#FEF9C3"/>
            </svg>`,
        estrella: `
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 7L39.5 22.2L56.2 24.6L44.1 36.4L47 53L32 45.1L17 53L19.9 36.4L7.8 24.6L24.5 22.2L32 7Z" fill="#FACC15" stroke="#EAB308" stroke-width="2.5" stroke-linejoin="round"/>
                <circle cx="27" cy="27" r="3" fill="#FEF08A"/>
            </svg>`,
        corona: `
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 46L14 20L26 31L32 15L38 31L50 20L54 46H10Z" fill="#FACC15" stroke="#CA8A04" stroke-width="2.5" stroke-linejoin="round"/>
                <rect x="10" y="46" width="44" height="7" rx="3.5" fill="#EAB308"/>
                <circle cx="14" cy="17" r="3.5" fill="#F97316"/>
                <circle cx="32" cy="12" r="4" fill="#EF4444"/>
                <circle cx="50" cy="17" r="3.5" fill="#F97316"/>
            </svg>`,
        diana: `
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="34" r="22" fill="#EF4444"/>
                <circle cx="32" cy="34" r="15" fill="#FFFFFF"/>
                <circle cx="32" cy="34" r="8" fill="#EF4444"/>
                <circle cx="32" cy="34" r="3.5" fill="#FACC15"/>
                <path d="M46 12L33 33" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M44 10H52V18" stroke="#6459E8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`,
        libro: `
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 16C18 14 26 16 32 20C38 16 46 14 54 16V48C46 46 38 48 32 52C26 48 18 46 10 48V16Z" fill="#6459E8"/>
                <path d="M14 19C20 17.5 26.5 19 32 22.5V48.5C26.5 45 20 43.5 14 45V19Z" fill="#EEF2FF"/>
                <path d="M50 19C44 17.5 37.5 19 32 22.5V48.5C37.5 45 44 43.5 50 45V19Z" fill="#FFFFFF"/>
                <line x1="18" y1="26" x2="27" y2="28" stroke="#6459E8" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="18" y1="33" x2="27" y2="35" stroke="#6459E8" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="37" y1="28" x2="46" y2="26" stroke="#6459E8" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="37" y1="35" x2="46" y2="33" stroke="#6459E8" stroke-width="2.5" stroke-linecap="round"/>
            </svg>`,
        rayo: `
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M36 6L14 36H31L27 58L50 27H33L36 6Z" fill="#FACC15" stroke="#EA580C" stroke-width="2.5" stroke-linejoin="round"/>
            </svg>`,
        medalla: `
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 8H29L33 24H25L21 8Z" fill="#6459E8"/>
                <path d="M43 8H35L31 24H39L43 8Z" fill="#EF4444"/>
                <circle cx="32" cy="39" r="16" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
                <path d="M32 30L34.5 35.2L40.2 36L36.1 40L37.1 45.6L32 43L26.9 45.6L27.9 40L23.8 36L29.5 35.2L32 30Z" fill="#FFFFFF"/>
            </svg>`,
        escudo: `
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 8L50 15V31C50 43.5 42.3 52.6 32 57C21.7 52.6 14 43.5 14 31V15L32 8Z" fill="#6459E8"/>
                <path d="M32 13L45 18.2V30.8C45 40.4 39.3 47.6 32 51.4C24.7 47.6 19 40.4 19 30.8V18.2L32 13Z" fill="#8B82FF"/>
                <path d="M25 32L30 37L40 26" stroke="#E0FE52" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`,
        gema: `
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="20,12 44,12 56,26 32,54 8,26" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5" stroke-linejoin="round"/>
                <polygon points="20,12 44,12 38,26 26,26" fill="#BAE6FD"/>
                <polygon points="26,26 38,26 32,54" fill="#0EA5E9"/>
            </svg>`,
        reloj: `
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="34" r="21" fill="#6459E8" stroke="#4338CA" stroke-width="3"/>
                <circle cx="32" cy="34" r="16" fill="#FFFFFF"/>
                <rect x="27" y="7" width="10" height="5" rx="2" fill="#FACC15"/>
                <path d="M32 23V34L40 38" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
    };

    function obtenerDatosModuloCompat(usuario, claveModulo, claveEstado) {
        const stats = usuario.estadisticas && usuario.estadisticas[claveModulo];
        if (stats && ((stats.aciertos || 0) > 0 || (stats.errores || 0) > 0)) {
            return {
                aciertos: stats.aciertos || 0,
                errores: stats.errores || 0
            };
        }

        const estado = usuario[claveEstado];
        const progreso = (usuario.progreso && usuario.progreso[claveModulo]) || 0;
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

    function obtenerMetricasUsuario(usuario) {
        const dBV = obtenerDatosModuloCompat(usuario, "bv", "estadoBV");
        const dCSZ = obtenerDatosModuloCompat(usuario, "csz", "estadoCSZ");
        const dGJ = obtenerDatosModuloCompat(usuario, "gj", "estadoGJ");
        const dH = obtenerDatosModuloCompat(usuario, "h", "estadoH");
        const dFinal = obtenerDatosModuloCompat(usuario, "final", "estadoFinal");

        const aciertosModulos = dBV.aciertos + dCSZ.aciertos + dGJ.aciertos + dH.aciertos + dFinal.aciertos;
        const erroresModulos = dBV.errores + dCSZ.errores + dGJ.errores + dH.errores + dFinal.errores;

        const totalAciertos = Math.max(aciertosModulos, usuario.aciertos || 0);
        const totalErrores = Math.max(erroresModulos, usuario.errores || 0);
        const totalEjercicios = totalAciertos + totalErrores;

        const progreso = usuario.progreso || { bv: 0, csz: 0, gj: 0, h: 0 };
        const modulosKeys = ["bv", "csz", "gj", "h"];
        const modulosCompletos = modulosKeys.filter((m) => (progreso[m] || 0) >= 100).length;

        // Cuántos módulos distintos ha practicado el usuario al menos 1 vez
        const practicadosObj = usuario.modulosPracticados || {};
        const modulosPracticadosCount = modulosKeys.filter((m) => {
            if (practicadosObj[m]) return true;
            if ((progreso[m] || 0) > 0) return true;
            const s = usuario.estadisticas && usuario.estadisticas[m];
            return Boolean(s && ((s.aciertos || 0) > 0 || (s.errores || 0) > 0));
        }).length;

        // Cuántos módulos ha completado con 10/10 perfecto
        const perfectosObj = usuario.modulosPerfectos || {};
        const modulosPerfectosCount = modulosKeys.filter((m) => Boolean(perfectosObj[m])).length;

        const rachaMax = Math.max(usuario.racha || 0, usuario.recordRacha || 0);
        const mejorCombo = Math.max(
            usuario.mejorRachaAciertos || 0,
            usuario.rachaAciertosSeguidos || 0
        );

        const completadosMap =
            (usuario.retoDiario && usuario.retoDiario.completados) || {};
        const listaRetosCompletados = Object.values(completadosMap).filter(Boolean);
        const completadosReto = listaRetosCompletados.length;

        const tieneRetoPerfecto =
            Boolean(usuario.tieneRetoPerfecto) ||
            listaRetosCompletados.some(
                (r) => typeof r === "object" && (r.aciertos || 0) >= (r.total || 10)
            );
        const tieneRetoVeloz = Boolean(usuario.tieneRetoVeloz);
        const puntos = usuario.puntos || 0;

        return {
            totalEjercicios,
            totalAciertos,
            progreso,
            modulosCompletos,
            modulosPracticadosCount,
            modulosPerfectosCount,
            rachaMax,
            mejorCombo,
            completadosReto,
            tieneRetoPerfecto: tieneRetoPerfecto ? 1 : 0,
            tieneRetoVeloz: tieneRetoVeloz ? 1 : 0,
            puntos
        };
    }

    const CATALOGO_LOGROS = [
        // =====================================================
        // 1. LOGROS DE MÓDULOS (B/V, C/S/Z, G/J, H)
        // =====================================================
        {
            id: "explorador_modulos",
            categoria: "modulos",
            etiquetaActividad: "Módulos",
            titulo: "Explorador de módulos",
            descripcion: "Practica al menos 1 ejercicio en los 4 módulos (B/V, C/S/Z, G/J y H)",
            icono: "libro",
            puntosBono: 40,
            meta: 4,
            obtenerValor: (m) => m.modulosPracticadosCount
        },
        {
            id: "modulo_bv",
            categoria: "modulos",
            etiquetaActividad: "Módulo B / V",
            titulo: "Guardián de B y V",
            descripcion: "Completa el 100% del módulo B / V",
            icono: "escudo",
            puntosBono: 60,
            meta: 100,
            obtenerValor: (m) => m.progreso.bv || 0
        },
        {
            id: "modulo_csz",
            categoria: "modulos",
            etiquetaActividad: "Módulo C / S / Z",
            titulo: "Domador de C, S y Z",
            descripcion: "Completa el 100% del módulo C / S / Z",
            icono: "escudo",
            puntosBono: 60,
            meta: 100,
            obtenerValor: (m) => m.progreso.csz || 0
        },
        {
            id: "modulo_gj",
            categoria: "modulos",
            etiquetaActividad: "Módulo G / J",
            titulo: "Experto en G y J",
            descripcion: "Completa el 100% del módulo G / J",
            icono: "escudo",
            puntosBono: 60,
            meta: 100,
            obtenerValor: (m) => m.progreso.gj || 0
        },
        {
            id: "modulo_h",
            categoria: "modulos",
            etiquetaActividad: "Módulo H",
            titulo: "Cazador de la H muda",
            descripcion: "Completa el 100% del módulo H",
            icono: "escudo",
            puntosBono: 60,
            meta: 100,
            obtenerValor: (m) => m.progreso.h || 0
        },
        {
            id: "graduacion_ortografica",
            categoria: "modulos",
            etiquetaActividad: "Evaluación Final",
            titulo: "Graduación Ortográfica",
            descripcion: "Completa al 100% la Prueba Suprema «La Crónica del Guardabosques»",
            icono: "corona",
            puntosBono: 300,
            meta: 100,
            obtenerValor: (m) => m.progreso.final || 0
        },
        {
            id: "todos_modulos",
            categoria: "modulos",
            etiquetaActividad: "Módulos",
            titulo: "Conquistador total",
            descripcion: "Completa los 4 módulos de ortografía al 100%",
            icono: "trofeo",
            puntosBono: 200,
            meta: 4,
            obtenerValor: (m) => m.modulosCompletos
        },
        {
            id: "modulo_perfecto",
            categoria: "modulos",
            etiquetaActividad: "Módulos",
            titulo: "Módulo impecable",
            descripcion: "Completa un módulo con 10/10 aciertos sin errores",
            icono: "estrella",
            puntosBono: 90,
            meta: 1,
            obtenerValor: (m) => Math.min(1, m.modulosPerfectosCount)
        },
        {
            id: "cuatro_perfectos",
            categoria: "modulos",
            etiquetaActividad: "Módulos",
            titulo: "Perfección absoluta",
            descripcion: "Logra 10/10 aciertos perfectos en los 4 módulos",
            icono: "corona",
            puntosBono: 250,
            meta: 4,
            obtenerValor: (m) => m.modulosPerfectosCount
        },

        // =====================================================
        // 2. LOGROS DE RETOS DIARIOS
        // =====================================================
        {
            id: "reto_1",
            categoria: "retos",
            etiquetaActividad: "Reto diario",
            titulo: "Retador del día",
            descripcion: "Completa tu primer Reto diario antes de que acabe el tiempo",
            icono: "diana",
            puntosBono: 50,
            meta: 1,
            obtenerValor: (m) => m.completadosReto
        },
        {
            id: "reto_3",
            categoria: "retos",
            etiquetaActividad: "Reto diario",
            titulo: "Coleccionista de retos",
            descripcion: "Completa 3 Retos diarios diferentes",
            icono: "medalla",
            puntosBono: 100,
            meta: 3,
            obtenerValor: (m) => m.completadosReto
        },
        {
            id: "reto_7",
            categoria: "retos",
            etiquetaActividad: "Reto diario",
            titulo: "Semana de retos",
            descripcion: "Completa los 7 Retos diarios de la semana",
            icono: "corona",
            puntosBono: 220,
            meta: 7,
            obtenerValor: (m) => m.completadosReto
        },
        {
            id: "reto_perfecto",
            categoria: "retos",
            etiquetaActividad: "Reto diario",
            titulo: "Reto sin fallos",
            descripcion: "Completa un Reto diario con 10/10 respuestas correctas",
            icono: "trofeo",
            puntosBono: 110,
            meta: 1,
            obtenerValor: (m) => m.tieneRetoPerfecto
        },
        {
            id: "reto_veloz",
            categoria: "retos",
            etiquetaActividad: "Reto diario",
            titulo: "Velocista ortográfico",
            descripcion: "Completa un Reto diario sobrándote al menos 20 segundos",
            icono: "reloj",
            puntosBono: 80,
            meta: 1,
            obtenerValor: (m) => m.tieneRetoVeloz
        },

        // =====================================================
        // 3. LOGROS DE PRÁCTICA Y ACIERTOS (MÓDULOS + RETOS)
        // =====================================================
        {
            id: "primer_ejercicio",
            categoria: "modulos",
            etiquetaActividad: "Práctica",
            titulo: "Primeros pasos",
            descripcion: "Responde tu primer ejercicio en un módulo o reto diario",
            icono: "libro",
            puntosBono: 20,
            meta: 1,
            obtenerValor: (m) => m.totalEjercicios
        },
        {
            id: "diez_ejercicios",
            categoria: "modulos",
            etiquetaActividad: "Práctica",
            titulo: "Aprendiz constante",
            descripcion: "Responde 10 ejercicios entre módulos y retos diarios",
            icono: "libro",
            puntosBono: 35,
            meta: 10,
            obtenerValor: (m) => m.totalEjercicios
        },
        {
            id: "treinta_ejercicios",
            categoria: "modulos",
            etiquetaActividad: "Práctica",
            titulo: "Mente brillante",
            descripcion: "Completa 30 ejercicios entre módulos y retos diarios",
            icono: "rayo",
            puntosBono: 70,
            meta: 30,
            obtenerValor: (m) => m.totalEjercicios
        },
        {
            id: "sesenta_ejercicios",
            categoria: "modulos",
            etiquetaActividad: "Práctica",
            titulo: "Erudito de las letras",
            descripcion: "Completa 60 ejercicios entre módulos y retos diarios",
            icono: "corona",
            puntosBono: 130,
            meta: 60,
            obtenerValor: (m) => m.totalEjercicios
        },
        {
            id: "veinticinco_aciertos",
            categoria: "modulos",
            etiquetaActividad: "Precisión",
            titulo: "Ojo de águila",
            descripcion: "Consigue 25 aciertos en los módulos o retos diarios",
            icono: "diana",
            puntosBono: 55,
            meta: 25,
            obtenerValor: (m) => m.totalAciertos
        },
        {
            id: "cincuenta_aciertos",
            categoria: "modulos",
            etiquetaActividad: "Precisión",
            titulo: "Maestro ortográfico",
            descripcion: "Consigue 50 aciertos en los módulos o retos diarios",
            icono: "trofeo",
            puntosBono: 110,
            meta: 50,
            obtenerValor: (m) => m.totalAciertos
        },

        // =====================================================
        // 4. LOGROS DE RACHA DIARIA Y COMBOS DE ACIERTOS
        // =====================================================
        {
            id: "combo_5",
            categoria: "racha",
            etiquetaActividad: "Combo",
            titulo: "Racha imparable x5",
            descripcion: "Acierta 5 preguntas seguidas sin fallar en módulos o retos",
            icono: "rayo",
            puntosBono: 45,
            meta: 5,
            obtenerValor: (m) => m.mejorCombo
        },
        {
            id: "combo_10",
            categoria: "racha",
            etiquetaActividad: "Combo",
            titulo: "Precisión total x10",
            descripcion: "Acierta 10 preguntas seguidas sin fallar en módulos o retos",
            icono: "gema",
            puntosBono: 100,
            meta: 10,
            obtenerValor: (m) => m.mejorCombo
        },
        {
            id: "racha_1",
            categoria: "racha",
            etiquetaActividad: "Racha diaria",
            titulo: "Chispa inicial",
            descripcion: "Completa tu meta diaria en los módulos y suma 1 día de racha",
            icono: "fuego",
            puntosBono: 30,
            meta: 1,
            obtenerValor: (m) => m.rachaMax
        },
        {
            id: "racha_3",
            categoria: "racha",
            etiquetaActividad: "Racha diaria",
            titulo: "Constancia activa",
            descripcion: "Mantén tu racha diaria durante 3 días practicando módulos",
            icono: "fuego",
            puntosBono: 60,
            meta: 3,
            obtenerValor: (m) => m.rachaMax
        },
        {
            id: "racha_7",
            categoria: "racha",
            etiquetaActividad: "Racha diaria",
            titulo: "Racha de fuego",
            descripcion: "Mantén tu racha diaria durante 7 días practicando módulos",
            icono: "fuego",
            puntosBono: 150,
            meta: 7,
            obtenerValor: (m) => m.rachaMax
        }
    ];

    function obtenerFechaCorta(fecha = new Date()) {
        const dia = fecha.getDate();
        const mes = MESES_CORTOS[fecha.getMonth()];
        return `${dia} ${mes}`;
    }

    function obtenerFechaISO(fecha = new Date()) {
        const anio = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1).padStart(2, "0");
        const dia = String(fecha.getDate()).padStart(2, "0");
        return `${anio}-${mes}-${dia}`;
    }

    function guardarUsuarioSilencioso(usuario) {
        if (!usuario) return;
        localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
        localStorage.setItem("usuarioTipika", JSON.stringify(usuario));
    }

    function asegurarEstructuraLogros(usuario) {
        if (!usuario) return;
        if (!usuario.logrosDesbloqueados || typeof usuario.logrosDesbloqueados !== "object") {
            usuario.logrosDesbloqueados = {};
        }
        if (!Array.isArray(usuario.logrosPendientesNotificar)) {
            usuario.logrosPendientesNotificar = [];
        }
        if (!usuario.modulosPracticados || typeof usuario.modulosPracticados !== "object") {
            usuario.modulosPracticados = {};
        }
        if (!usuario.modulosPerfectos || typeof usuario.modulosPerfectos !== "object") {
            usuario.modulosPerfectos = {};
        }
    }

    function registrarRespuestaActividad(usuario, datos) {
        if (!usuario || !datos) return;
        asegurarEstructuraLogros(usuario);

        if (datos.modulo) {
            usuario.modulosPracticados[datos.modulo] = true;
        }

        if (datos.esCorrecta) {
            usuario.rachaAciertosSeguidos = (usuario.rachaAciertosSeguidos || 0) + 1;
            usuario.mejorRachaAciertos = Math.max(
                usuario.mejorRachaAciertos || 0,
                usuario.rachaAciertosSeguidos
            );
        } else {
            usuario.rachaAciertosSeguidos = 0;
        }
    }

    function registrarModuloFinalizado(usuario, modulo, esPerfecto) {
        if (!usuario || !modulo) return;
        asegurarEstructuraLogros(usuario);
        usuario.modulosPracticados[modulo] = true;
        if (esPerfecto) {
            usuario.modulosPerfectos[modulo] = true;
        }
    }

    function registrarRetoDiarioFinalizado(usuario, aciertos, total, segundosRestantes) {
        if (!usuario) return;
        asegurarEstructuraLogros(usuario);
        if (aciertos >= total && total > 0) {
            usuario.tieneRetoPerfecto = true;
        }
        if (typeof segundosRestantes === "number" && segundosRestantes >= 20) {
            usuario.tieneRetoVeloz = true;
        }
    }

    function obtenerContenedorToasts() {
        let contenedor = document.getElementById("contenedorToastLogros");
        if (!contenedor) {
            contenedor = document.createElement("div");
            contenedor.id = "contenedorToastLogros";
            contenedor.className = "contenedor-toast-logros";
            contenedor.setAttribute("aria-live", "polite");
            document.body.appendChild(contenedor);
        }
        return contenedor;
    }

    function crearToastLogro(logro) {
        const contenedor = obtenerContenedorToasts();
        const toast = document.createElement("div");
        toast.className = "toast-logro";

        const esPaginaLogros = window.location.pathname.toLowerCase().includes("logros.html");
        const enlaceHTML = esPaginaLogros
            ? ""
            : `<a href="logros.html" class="toast-logro-link">Ver logros →</a>`;

        toast.innerHTML = `
            <button type="button" class="toast-logro-cerrar" aria-label="Cerrar notificación">×</button>
            <div class="toast-logro-icono">
                ${ICONOS_SVG[logro.icono] || ICONOS_SVG.trofeo}
            </div>
            <div class="toast-logro-cuerpo">
                <span class="toast-logro-etiqueta">¡Logro desbloqueado! · ${logro.etiquetaActividad}</span>
                <div class="toast-logro-titulo">${logro.titulo}</div>
                <div class="toast-logro-desc">${logro.descripcion}</div>
                <div class="toast-logro-pie">
                    <span class="toast-logro-bono">+${logro.puntosBono} puntos</span>
                    ${enlaceHTML}
                </div>
            </div>
        `;

        const cerrarToast = () => {
            if (toast.classList.contains("saliendo")) return;
            toast.classList.add("saliendo");
            setTimeout(() => {
                toast.remove();
            }, 320);
        };

        toast.querySelector(".toast-logro-cerrar").addEventListener("click", cerrarToast);

        let temporizador = setTimeout(cerrarToast, 6500);
        toast.addEventListener("mouseenter", () => clearTimeout(temporizador));
        toast.addEventListener("mouseleave", () => {
            temporizador = setTimeout(cerrarToast, 3200);
        });

        contenedor.appendChild(toast);
    }

    function mostrarNotificacionesPendientes(usuarioInput) {
        const usuario =
            usuarioInput || obtenerUsuarioSeguro();
        if (!usuario) return;

        asegurarEstructuraLogros(usuario);

        if (usuario.logrosPendientesNotificar.length === 0) return;

        const pendientes = [...usuario.logrosPendientesNotificar];
        usuario.logrosPendientesNotificar = [];
        guardarUsuarioSilencioso(usuario);

        pendientes.forEach((idLogro, idx) => {
            const logro = CATALOGO_LOGROS.find((l) => l.id === idLogro);
            if (!logro) return;
            setTimeout(() => {
                crearToastLogro(logro);
            }, idx * 450);
        });
    }

    function verificarLogros(usuarioInput, opciones = {}) {
        const usuario =
            usuarioInput || obtenerUsuarioSeguro();
        if (!usuario) return [];

        asegurarEstructuraLogros(usuario);

        const metricas = obtenerMetricasUsuario(usuario);
        const hoyISO = obtenerFechaISO();
        const hoyCorta = obtenerFechaCorta();
        const nuevosDesbloqueados = [];

        CATALOGO_LOGROS.forEach((logro) => {
            if (usuario.logrosDesbloqueados[logro.id]) return;

            const valorActual = logro.obtenerValor(metricas);
            if (valorActual >= logro.meta) {
                usuario.logrosDesbloqueados[logro.id] = {
                    fechaISO: hoyISO,
                    fechaTexto: hoyCorta
                };
                usuario.puntos = (usuario.puntos || 0) + logro.puntosBono;
                nuevosDesbloqueados.push(logro);

                if (!opciones.silencioso) {
                    if (!usuario.logrosPendientesNotificar.includes(logro.id)) {
                        usuario.logrosPendientesNotificar.push(logro.id);
                    }
                }
            }
        });

        if (nuevosDesbloqueados.length > 0) {
            guardarUsuarioSilencioso(usuario);
        }

        if (!opciones.silencioso && opciones.mostrarInmediato !== false) {
            mostrarNotificacionesPendientes(usuario);
        }

        if (document.getElementById("gridLogrosDesbloqueados")) {
            renderizarPaginaLogros(usuario);
        }

        return nuevosDesbloqueados;
    }

    let filtroActual = "todos";

    function cumpleFiltro(logro) {
        if (
            filtroActual === "todos" ||
            filtroActual === "desbloqueados" ||
            filtroActual === "progreso"
        ) {
            return true;
        }
        return logro.categoria === filtroActual;
    }

    function renderizarPaginaLogros(usuarioInput) {
        const usuario =
            usuarioInput || obtenerUsuarioSeguro();
        if (!usuario) return;

        asegurarEstructuraLogros(usuario);
        const metricas = obtenerMetricasUsuario(usuario);
        const hoyISO = obtenerFechaISO();

        const todosDesbloqueados = [];
        const todosEnProgreso = [];

        CATALOGO_LOGROS.forEach((logro) => {
            const registro = usuario.logrosDesbloqueados[logro.id];
            const valorActual = Math.min(logro.obtenerValor(metricas), logro.meta);

            if (registro) {
                todosDesbloqueados.push({
                    ...logro,
                    fechaISO: registro.fechaISO || hoyISO,
                    fechaTexto: registro.fechaTexto || obtenerFechaCorta()
                });
            } else {
                todosEnProgreso.push({
                    ...logro,
                    valorActual
                });
            }
        });

        const elDesb = document.getElementById("contadorDesbloqueados");
        const elProg = document.getElementById("contadorEnProgreso");
        const elTot = document.getElementById("contadorTotales");

        if (elDesb) elDesb.textContent = todosDesbloqueados.length;
        if (elProg) elProg.textContent = todosEnProgreso.length;
        if (elTot) elTot.textContent = CATALOGO_LOGROS.length;

        const seccionDesbloqueados = document.getElementById("seccionDesbloqueados");
        const seccionEnProgreso = document.getElementById("seccionEnProgreso");
        const gridDesbloqueados = document.getElementById("gridLogrosDesbloqueados");
        const gridEnProgreso = document.getElementById("gridLogrosEnProgreso");

        if (!gridDesbloqueados || !gridEnProgreso) return;

        if (filtroActual === "desbloqueados") {
            seccionDesbloqueados.classList.remove("oculto");
            seccionEnProgreso.classList.add("oculto");
        } else if (filtroActual === "progreso") {
            seccionDesbloqueados.classList.add("oculto");
            seccionEnProgreso.classList.remove("oculto");
        } else {
            seccionDesbloqueados.classList.remove("oculto");
            seccionEnProgreso.classList.remove("oculto");
        }

        const desbloqueadosFiltrados = todosDesbloqueados.filter(cumpleFiltro);
        const enProgresoFiltrados = todosEnProgreso.filter(cumpleFiltro);

        if (desbloqueadosFiltrados.length === 0) {
            gridDesbloqueados.innerHTML = `
                <div class="banner-vacio-logros">
                    ¡Aún no has desbloqueado logros en esta categoría! Practica en los módulos o completa el reto diario para ganar tu insignia.
                </div>
            `;
        } else {
            gridDesbloqueados.innerHTML = desbloqueadosFiltrados
                .map((logro, idx) => {
                    const esHoy = logro.fechaISO === hoyISO;
                    const claseDestacada =
                        esHoy && idx === desbloqueadosFiltrados.length - 1 ? " destacado-lima" : "";

                    return `
                        <article class="card-logro desbloqueado${claseDestacada}">
                            <div class="card-logro-top-meta">
                                <span class="badge-actividad-logro">${logro.etiquetaActividad}</span>
                                <span class="badge-puntos-logro">+${logro.puntosBono} pts</span>
                            </div>
                            <div class="card-logro-icono">
                                ${ICONOS_SVG[logro.icono] || ICONOS_SVG.trofeo}
                            </div>
                            <div>
                                <h3 class="card-logro-titulo">${logro.titulo}</h3>
                                <p class="card-logro-desc">${logro.descripcion}</p>
                            </div>
                            <span class="card-logro-fecha">Desbloqueado - ${logro.fechaTexto}</span>
                        </article>
                    `;
                })
                .join("");
        }

        if (enProgresoFiltrados.length === 0) {
            gridEnProgreso.innerHTML = `
                <div class="banner-vacio-logros">
                    🏆 ¡Increíble! Has desbloqueado todos los logros disponibles en esta categoría.
                </div>
            `;
        } else {
            gridEnProgreso.innerHTML = enProgresoFiltrados
                .map((logro) => {
                    const porcentaje = Math.min(
                        100,
                        Math.round((logro.valorActual / logro.meta) * 100)
                    );

                    return `
                        <article class="card-logro bloqueado">
                            <div class="card-logro-top-meta">
                                <span class="badge-actividad-logro">${logro.etiquetaActividad}</span>
                                <span class="badge-puntos-logro">+${logro.puntosBono} pts</span>
                            </div>
                            <div class="card-logro-icono">
                                ${ICONOS_SVG[logro.icono] || ICONOS_SVG.trofeo}
                            </div>
                            <div>
                                <h3 class="card-logro-titulo">${logro.titulo}</h3>
                                <p class="card-logro-desc">${logro.descripcion}</p>
                            </div>
                            <div class="card-logro-progreso">
                                <div class="card-logro-progreso-texto">
                                    <span>Progreso</span>
                                    <span>${logro.valorActual} / ${logro.meta}</span>
                                </div>
                                <div class="card-logro-barra-fondo">
                                    <div class="card-logro-barra-relleno" style="width: ${porcentaje}%;"></div>
                                </div>
                            </div>
                        </article>
                    `;
                })
                .join("");
        }
    }

    function inicializarFiltros() {
        const botonesFiltro = document.querySelectorAll(".btn-filtro-logro");
        if (!botonesFiltro.length) return;

        botonesFiltro.forEach((btn) => {
            btn.addEventListener("click", () => {
                botonesFiltro.forEach((b) => b.classList.remove("activo"));
                btn.classList.add("activo");
                filtroActual = btn.dataset.filtro || "todos";
                renderizarPaginaLogros();
            });
        });
    }

    window.TipikaLogros = {
        registrarRespuestaActividad,
        registrarModuloFinalizado,
        registrarRetoDiarioFinalizado,
        verificarLogros,
        mostrarNotificacionesPendientes,
        renderizarPaginaLogros
    };

    function obtenerUsuarioSeguro() {
        try {
            const rawActivo = localStorage.getItem("usuarioActivo");
            if (rawActivo && rawActivo !== "undefined" && rawActivo !== "null") {
                const parsed = JSON.parse(rawActivo);
                if (parsed && typeof parsed === "object") return parsed;
            }
        } catch (e) {}

        try {
            const rawTipika = localStorage.getItem("usuarioTipika");
            if (rawTipika && rawTipika !== "undefined" && rawTipika !== "null") {
                const parsed = JSON.parse(rawTipika);
                if (parsed && typeof parsed === "object") {
                    localStorage.setItem("usuarioActivo", JSON.stringify(parsed));
                    return parsed;
                }
            }
        } catch (e) {}

        if (window.location.pathname.toLowerCase().includes("logros.html")) {
            const invitado = {
                nombre: "Invitado",
                puntos: 0,
                racha: 0,
                recordRacha: 0,
                aciertos: 0,
                errores: 0,
                progreso: { bv: 0, csz: 0, gj: 0, h: 0 },
                estadisticas: {
                    bv: { aciertos: 0, errores: 0 },
                    csz: { aciertos: 0, errores: 0 },
                    gj: { aciertos: 0, errores: 0 },
                    h: { aciertos: 0, errores: 0 }
                },
                retoDiario: { completados: {}, ultimoDiaCompletado: null }
            };
            guardarUsuarioSilencioso(invitado);
            return invitado;
        }

        return null;
    }

    document.addEventListener("DOMContentLoaded", () => {
        const usuario = obtenerUsuarioSeguro();
        if (!usuario) {
            return;
        }

        const esPrimeraInicializacion = !usuario.logrosInicializados;
        if (esPrimeraInicializacion) {
            usuario.logrosInicializados = true;
            verificarLogros(usuario, { silencioso: true });
            guardarUsuarioSilencioso(usuario);
        } else {
            verificarLogros(usuario, { mostrarInmediato: true });
        }

        mostrarNotificacionesPendientes(usuario);

        if (document.getElementById("gridLogrosDesbloqueados")) {
            if (window.TipikaRacha) {
                TipikaRacha.sincronizarUsuario(usuario);
                TipikaRacha.renderizarWidgetRacha(usuario);
            }
            inicializarFiltros();
            renderizarPaginaLogros(usuario);
        }
    });
})();