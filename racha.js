(function () {
    const META_DIARIA_DEFAULT = 10;
    const DIAS_SEMANA_CORTOS = ["LU", "MA", "MI", "JU", "VI", "SA", "DO"];

    function obtenerFechaISO(fecha = new Date()) {
        const anio = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1).padStart(2, "0");
        const dia = String(fecha.getDate()).padStart(2, "0");
        return `${anio}-${mes}-${dia}`;
    }

    function obtenerAyerISO() {
        const ayer = new Date();
        ayer.setDate(ayer.getDate() - 1);
        return obtenerFechaISO(ayer);
    }

    function guardarEstadoUsuario(usuario) {
        if (!usuario) return;
        localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
        localStorage.setItem("usuarioTipika", JSON.stringify(usuario));

        const correoObj = (usuario.correo || usuario.email || "").trim().toLowerCase();
        if (!correoObj) return;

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

    function sincronizarCuentasBidireccionales(usuarioActual) {
        const CORREO_NAOMY = "n.tuarez@utp.edu.co";
        const cuentaNaomyBase = {
            nombre: "Naomy Tuarez",
            nombreCompleto: "Naomy Tuarez",
            correo: CORREO_NAOMY,
            email: CORREO_NAOMY,
            password: "jhonutpdefinitivo",
            contrasena: "jhonutpdefinitivo",
            clave: "jhonutpdefinitivo",
            puntos: 150,
            racha: 15,
            recordRacha: 15,
            aciertos: 15,
            errores: 0,
            progreso: { bv: 100, csz: 50, gj: 0, h: 0 },
            estadisticas: {
                bv: { aciertos: 10, errores: 0 },
                csz: { aciertos: 5, errores: 0 },
                gj: { aciertos: 0, errores: 0 },
                h: { aciertos: 0, errores: 0 }
            },
            amigos: []
        };

        const claves = ["usuarios", "usuariosTipika", "listaUsuarios"];
        const mapa = new Map();

        claves.forEach((clave) => {
            try {
                const raw = localStorage.getItem(clave);
                if (!raw) return;
                const lista = JSON.parse(raw);
                if (Array.isArray(lista)) {
                    lista.forEach((u) => {
                        const c = u && (u.correo || u.email || "").trim().toLowerCase();
                        if (c) mapa.set(c, { ...(mapa.get(c) || {}), ...u });
                    });
                }
            } catch (e) {}
        });

        if (usuarioActual && typeof usuarioActual === "object") {
            const cAct = (usuarioActual.correo || usuarioActual.email || "").trim().toLowerCase();
            if (cAct) mapa.set(cAct, { ...(mapa.get(cAct) || {}), ...usuarioActual });
        }

        const naomyPrev = mapa.get(CORREO_NAOMY) || {};
        const naomy = {
            ...cuentaNaomyBase,
            ...naomyPrev,
            nombre: naomyPrev.nombre || cuentaNaomyBase.nombre,
            correo: CORREO_NAOMY,
            email: CORREO_NAOMY,
            password: naomyPrev.password || cuentaNaomyBase.password,
            contrasena: naomyPrev.contrasena || cuentaNaomyBase.contrasena,
            clave: naomyPrev.clave || cuentaNaomyBase.clave
        };

        const amigosNaomy = (Array.isArray(naomy.amigos) ? naomy.amigos : []).filter((a) => {
            const c = a && (a.correo || "").trim().toLowerCase();
            return c && c !== CORREO_NAOMY && c !== "jhony.kage@tipika.edu.co";
        });

        mapa.forEach((otro, cOtro) => {
            if (!cOtro || cOtro === CORREO_NAOMY) return;
            const nOtro = (otro.nombre || otro.nombreCompleto || "Emanuel").trim();

            const idxEnNaomy = amigosNaomy.findIndex(
                (a) => (a.correo || "").trim().toLowerCase() === cOtro
            );
            const itemOtro = {
                nombre: nOtro,
                correo: cOtro,
                racha: typeof otro.racha === "number" ? otro.racha : 0,
                avatarAzul: true
            };
            if (idxEnNaomy === -1) amigosNaomy.push(itemOtro);
            else amigosNaomy[idxEnNaomy] = { ...amigosNaomy[idxEnNaomy], ...itemOtro };

            const amigosOtro = (Array.isArray(otro.amigos) ? otro.amigos : []).filter((a) => {
                const c = a && (a.correo || "").trim().toLowerCase();
                return c && c !== cOtro && c !== "jhony.kage@tipika.edu.co" && c !== "naomy@tipika.edu.co";
            });
            const idxEnOtro = amigosOtro.findIndex(
                (a) => (a.correo || "").trim().toLowerCase() === CORREO_NAOMY
            );
            const itemNaomy = {
                nombre: naomy.nombre,
                correo: CORREO_NAOMY,
                racha: typeof naomy.racha === "number" ? naomy.racha : 15,
                avatarAzul: true
            };
            if (idxEnOtro === -1) amigosOtro.push(itemNaomy);
            else amigosOtro[idxEnOtro] = { ...amigosOtro[idxEnOtro], ...itemNaomy };

            otro.amigos = amigosOtro;
            mapa.set(cOtro, otro);
        });

        naomy.amigos = amigosNaomy;
        mapa.set(CORREO_NAOMY, naomy);

        const listaFinal = Array.from(mapa.values());
        claves.forEach((clave) => {
            try {
                const raw = localStorage.getItem(clave);
                if (raw || clave === "usuarios") {
                    localStorage.setItem(clave, JSON.stringify(listaFinal));
                }
            } catch (e) {}
        });
    }

    function sincronizarUsuario(usuario) {
        sincronizarCuentasBidireccionales(usuario);
        if (!usuario) return usuario;

        const hoy = obtenerFechaISO();
        const ayer = obtenerAyerISO();

        if (!usuario.rachaDiaria) {
            const diasIniciales = [];
            const rachaExistente = usuario.racha || 0;

            if (rachaExistente > 0) {
                const diasPrevios = Math.min(rachaExistente, 7);
                for (let i = diasPrevios - 1; i >= 0; i--) {
                    const d = new Date();
                    d.setDate(d.getDate() - i);
                    diasIniciales.push(obtenerFechaISO(d));
                }
            }

            usuario.rachaDiaria = {
                metaDiaria: META_DIARIA_DEFAULT,
                ejerciciosPorFecha: {},
                diasActivos: diasIniciales,
                ultimaFechaActiva: diasIniciales.length > 0 ? hoy : null
            };
        }

        if (!usuario.rachaDiaria.metaDiaria) {
            usuario.rachaDiaria.metaDiaria = META_DIARIA_DEFAULT;
        }
        if (!usuario.rachaDiaria.ejerciciosPorFecha) {
            usuario.rachaDiaria.ejerciciosPorFecha = {};
        }
        if (!Array.isArray(usuario.rachaDiaria.diasActivos)) {
            usuario.rachaDiaria.diasActivos = [];
        }

        const ultima = usuario.rachaDiaria.ultimaFechaActiva;
        if (ultima && ultima !== hoy && ultima !== ayer) {
            usuario.racha = 0;
        }

        usuario.recordRacha = Math.max(usuario.recordRacha || 0, usuario.racha || 0);
        guardarEstadoUsuario(usuario);
        return usuario;
    }

    function activarDiaHoy(usuario, opciones = {}) {
        sincronizarUsuario(usuario);
        const hoy = obtenerFechaISO();

        if (!usuario.rachaDiaria.diasActivos.includes(hoy)) {
            usuario.rachaDiaria.diasActivos.push(hoy);
            usuario.racha = (usuario.racha || 0) + 1;
            usuario.recordRacha = Math.max(usuario.recordRacha || 0, usuario.racha);
        }

        usuario.rachaDiaria.ultimaFechaActiva = hoy;
        guardarEstadoUsuario(usuario);
        if (window.TipikaLogros) {
            TipikaLogros.verificarLogros(usuario, {
                mostrarInmediato: !opciones.silenciarLogros
            });
        }
    }

    function registrarEjercicioModulo(usuario) {
        if (!usuario) return;
        sincronizarUsuario(usuario);

        const hoy = obtenerFechaISO();
        const realizados = (usuario.rachaDiaria.ejerciciosPorFecha[hoy] || 0) + 1;
        usuario.rachaDiaria.ejerciciosPorFecha[hoy] = realizados;

        if (realizados >= usuario.rachaDiaria.metaDiaria) {
            activarDiaHoy(usuario);
        } else {
            guardarEstadoUsuario(usuario);
        }
    }

    function registrarModuloCompletado(usuario, opciones = {}) {
        if (!usuario) return;
        activarDiaHoy(usuario, opciones);
    }

    function obtenerDiasSemanaActual() {
        const hoy = new Date();
        const diaSemana = hoy.getDay(); // 0 = Domingo, 1 = Lunes...
        const diffLunes = diaSemana === 0 ? -6 : 1 - diaSemana;
        const lunes = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + diffLunes);

        const semana = [];
        for (let i = 0; i < 7; i++) {
            const fecha = new Date(lunes.getFullYear(), lunes.getMonth(), lunes.getDate() + i);
            semana.push({
                etiqueta: DIAS_SEMANA_CORTOS[i],
                numeroDia: fecha.getDate(),
                iso: obtenerFechaISO(fecha)
            });
        }
        return semana;
    }

    function renderizarWidgetRacha(usuarioInput) {
        const usuario =
            usuarioInput || JSON.parse(localStorage.getItem("usuarioActivo"));
        if (!usuario) return;

        sincronizarUsuario(usuario);

        const hoy = obtenerFechaISO();
        const racha = usuario.racha || 0;
        const record = Math.max(usuario.recordRacha || 0, racha);
        const metaDiaria = usuario.rachaDiaria.metaDiaria || META_DIARIA_DEFAULT;
        const ejerciciosHoy = usuario.rachaDiaria.ejerciciosPorFecha[hoy] || 0;
        const completadaHoy = usuario.rachaDiaria.diasActivos.includes(hoy);

        const ejerciciosMostrados = completadaHoy
            ? Math.max(ejerciciosHoy, metaDiaria)
            : ejerciciosHoy;
        const porcentajeHoy = Math.min(
            100,
            Math.round((ejerciciosMostrados / metaDiaria) * 100)
        );

        const botonRacha =
            document.getElementById("rachaTopbar") ||
            document.getElementById("rachaUsuario") ||
            document.querySelector(".racha");

        if (botonRacha) {
            botonRacha.innerHTML = `
                <img src="LOGO_RACHA.png" alt="Fuego de racha" class="icono-racha-btn">
                <span class="texto-racha-btn">${racha} / D</span>
            `;
        }

        const popover = document.getElementById("popoverRacha");
        if (!popover) return;

        const semana = obtenerDiasSemanaActual();
        const diasActivosSemana = semana.filter((d) =>
            usuario.rachaDiaria.diasActivos.includes(d.iso)
        ).length;

        const textoPrincipalRacha =
            racha === 0
                ? "Sin racha activa"
                : `${racha} ${racha === 1 ? "día seguido" : "días seguidos"}`;

        const estadoHTML = completadaHoy
            ? `<div class="popover-estado-hoy completado">✅ ¡Racha de hoy asegurada!</div>`
            : `<div class="popover-estado-hoy pendiente">⏳ Practica hoy para sumar +1 día</div>`;

        const diasHTML = semana
            .map((dia) => {
                const estaActivo = usuario.rachaDiaria.diasActivos.includes(dia.iso);
                const esHoy = dia.iso === hoy;

                let clases = "popover-dia-circulo";
                if (estaActivo) {
                    clases += " activo";
                    if (esHoy) clases += " hoy-activo";
                } else if (esHoy) {
                    clases += " hoy-pendiente";
                }

                const contenido = estaActivo
                    ? `<img src="LOGO_RACHA.png" alt="Día completado">`
                    : dia.numeroDia;

                return `
                    <div class="popover-dia-item">
                        <span class="popover-dia-nombre">${dia.etiqueta}</span>
                        <div class="${clases}">${contenido}</div>
                    </div>
                `;
            })
            .join("");

        popover.innerHTML = `
            <div class="popover-racha-header">
                <div class="popover-racha-principal">
                    <div class="popover-fuego-badge">
                        <img src="LOGO_RACHA.png" alt="Racha diaria">
                    </div>
                    <div class="popover-racha-titulos">
                        <span class="popover-etiqueta">Racha diaria</span>
                        <span class="popover-dias-numero">${textoPrincipalRacha}</span>
                    </div>
                </div>
                <span class="popover-record-pill">🏆 Récord: ${record}d</span>
            </div>

            <div class="popover-progreso-caja">
                ${estadoHTML}
                <div class="popover-meta-fila">
                    <span>Meta diaria de práctica</span>
                    <strong>${Math.min(ejerciciosMostrados, metaDiaria)} / ${metaDiaria} ejercicios</strong>
                </div>
                <div class="popover-barra-fondo">
                    <div class="popover-barra-relleno ${completadaHoy ? "meta-cumplida" : ""}" style="width: ${porcentajeHoy}%;"></div>
                </div>
            </div>

            <div class="popover-semana-bloque">
                <div class="popover-semana-header">
                    <span>Progreso semanal</span>
                    <span>${diasActivosSemana} / 7 días</span>
                </div>
                <div class="popover-semana-grid">
                    ${diasHTML}
                </div>
            </div>

            <p class="popover-nota-pie">
                Practica en los módulos (<strong>B/V, C/S/Z, G/J o H</strong>) cada día para mantener tu racha activa.
            </p>
        `;
    }

    window.TipikaRacha = {
        sincronizarUsuario,
        registrarEjercicioModulo,
        registrarModuloCompletado,
        renderizarWidgetRacha
    };

    window.addEventListener("beforeunload", () => {
        try {
            const raw = localStorage.getItem("usuarioActivo");
            if (raw) {
                const actual = JSON.parse(raw);
                if (actual && typeof actual === "object") {
                    guardarEstadoUsuario(actual);
                    sincronizarCuentasBidireccionales(actual);
                }
            }
        } catch (e) {}
    });

    document.addEventListener("DOMContentLoaded", () => {
        if (document.getElementById("popoverRacha") || document.querySelector(".racha")) {
            renderizarWidgetRacha();
        }
        document.querySelectorAll(".avatar").forEach((el) => {
            if (el.tagName !== "A") {
                el.style.cursor = "pointer";
                el.title = "Mi cuenta";
                el.setAttribute("role", "button");
                el.setAttribute("tabindex", "0");
                el.addEventListener("click", () => {
                    window.location.href = "cuenta.html";
                });
                el.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        window.location.href = "cuenta.html";
                    }
                });
            }
        });
    });
})();