(function () {
    const CUENTA_NAOMY = {
        nombre: "Naomy Tuarez",
        nombreCompleto: "Naomy Tuarez",
        correo: "n.tuarez@utp.edu.co",
        email: "n.tuarez@utp.edu.co",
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

    const CORREO_NAOMY = CUENTA_NAOMY.correo.toLowerCase();
    const CLAVES_LISTAS_USUARIOS = ["usuarios", "usuariosTipika", "listaUsuarios"];

    function obtenerCorreoUsuario(usuario) {
        if (!usuario || typeof usuario !== "object") return "";
        return (usuario.correo || usuario.email || "").trim();
    }

    function nombreDesdeCorreo(correo) {
        if (!correo || !correo.includes("@")) return "Estudiante TIPIKA";
        const parteLocal = correo.split("@")[0] || "Estudiante";
        const limpio = parteLocal
            .replace(/[._-]+/g, " ")
            .replace(/\d+/g, " ")
            .trim();

        if (!limpio) return "Estudiante TIPIKA";

        return limpio
            .split(/\s+/)
            .map((palabra) => palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase())
            .join(" ");
    }

    function obtenerTodosUsuariosRegistrados() {
        const mapa = new Map();

        CLAVES_LISTAS_USUARIOS.forEach((clave) => {
            try {
                const raw = localStorage.getItem(clave);
                if (!raw) return;
                const lista = JSON.parse(raw);
                if (Array.isArray(lista)) {
                    lista.forEach((u) => {
                        const c = obtenerCorreoUsuario(u).toLowerCase();
                        if (c) {
                            mapa.set(c, { ...(mapa.get(c) || {}), ...u });
                        }
                    });
                }
            } catch (e) {}
        });

        ["usuarioActivo", "usuarioTipika"].forEach((clave) => {
            try {
                const raw = localStorage.getItem(clave);
                if (!raw) return;
                const u = JSON.parse(raw);
                const c = obtenerCorreoUsuario(u).toLowerCase();
                if (c) {
                    mapa.set(c, { ...(mapa.get(c) || {}), ...u });
                }
            } catch (e) {}
        });

        return Array.from(mapa.values());
    }

    function buscarUsuarioRegistradoPorCorreo(correoBuscado) {
        const objetivo = (correoBuscado || "").trim().toLowerCase();
        if (!objetivo) return null;

        const todos = obtenerTodosUsuariosRegistrados();
        const encontrado = todos.find(
            (u) => obtenerCorreoUsuario(u).toLowerCase() === objetivo
        );
        if (encontrado) return encontrado;

        if (objetivo === CORREO_NAOMY) {
            return { ...CUENTA_NAOMY };
        }

        return null;
    }

    function resolverNombreVinculado(usuario) {
        const nombreDirecto = (usuario.nombre || usuario.nombreCompleto || "").trim();
        if (nombreDirecto && nombreDirecto.toLowerCase() !== "invitado") {
            return nombreDirecto;
        }

        const correo = obtenerCorreoUsuario(usuario);
        if (correo) {
            const registrado = buscarUsuarioRegistradoPorCorreo(correo);
            const nombreRegistrado =
                registrado && (registrado.nombre || registrado.nombreCompleto || "").trim();
            if (nombreRegistrado && nombreRegistrado.toLowerCase() !== "invitado") {
                return nombreRegistrado;
            }
            return nombreDesdeCorreo(correo);
        }

        return "Estudiante TIPIKA";
    }

    function limpiarListaAmigos(amigos, correoPropietario) {
        const propietarioLower = (correoPropietario || "").trim().toLowerCase();
        const vistos = new Set();
        const resultado = [];

        (Array.isArray(amigos) ? amigos : []).forEach((a) => {
            if (!a || typeof a !== "object") return;
            let correo = (a.correo || a.email || "").trim().toLowerCase();
            let nombre = (a.nombre || "").trim();

            if (!correo && !nombre) return;
            if (correo === "jhony.kage@tipika.edu.co" || nombre.toLowerCase().includes("jhony")) {
                return;
            }

            if (correo === "naomy@tipika.edu.co" || correo === CORREO_NAOMY) {
                correo = CORREO_NAOMY;
                const naomyReg = buscarUsuarioRegistradoPorCorreo(CORREO_NAOMY);
                nombre = (naomyReg && naomyReg.nombre) || CUENTA_NAOMY.nombre;
            }

            if (propietarioLower && correo === propietarioLower) {
                return;
            }

            const claveUnica = correo || nombre.toLowerCase();
            if (vistos.has(claveUnica)) return;
            vistos.add(claveUnica);

            const reg = correo ? buscarUsuarioRegistradoPorCorreo(correo) : null;
            resultado.push({
                nombre: (reg && reg.nombre) || nombre || nombreDesdeCorreo(correo),
                correo: correo || a.correo || "",
                racha: reg && typeof reg.racha === "number" ? reg.racha : (a.racha || 0),
                avatarAzul: typeof a.avatarAzul === "boolean" ? a.avatarAzul : true
            });
        });

        return resultado;
    }

    function agregarOActualizarAmigoEnLista(listaAmigos, nuevoAmigo, correoPropietario) {
        const limpios = limpiarListaAmigos(listaAmigos, correoPropietario);
        const correoNuevo = (nuevoAmigo.correo || "").trim().toLowerCase();
        if (!correoNuevo || correoNuevo === (correoPropietario || "").trim().toLowerCase()) {
            return limpios;
        }

        const idx = limpios.findIndex(
            (a) => (a.correo || "").trim().toLowerCase() === correoNuevo
        );

        const item = {
            nombre: nuevoAmigo.nombre || nombreDesdeCorreo(correoNuevo),
            correo: correoNuevo,
            racha: typeof nuevoAmigo.racha === "number" ? nuevoAmigo.racha : 0,
            avatarAzul: typeof nuevoAmigo.avatarAzul === "boolean"
                ? nuevoAmigo.avatarAzul
                : (limpios.length % 2 === 0)
        };

        if (idx === -1) {
            limpios.push(item);
        } else {
            limpios[idx] = { ...limpios[idx], ...item };
        }

        return limpios;
    }

    function persistirUsuarioEnAlmacenamiento(usuarioObj) {
        if (!usuarioObj || typeof usuarioObj !== "object") return;
        const correoObj = obtenerCorreoUsuario(usuarioObj).toLowerCase();
        if (!correoObj) return;

        CLAVES_LISTAS_USUARIOS.forEach((clave) => {
            try {
                const raw = localStorage.getItem(clave);
                let lista = [];
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (Array.isArray(parsed)) lista = parsed;
                    else return;
                } else if (clave !== "usuarios") {
                    return;
                }

                const idx = lista.findIndex(
                    (u) => u && obtenerCorreoUsuario(u).toLowerCase() === correoObj
                );
                if (idx === -1) {
                    lista.push({ ...usuarioObj });
                } else {
                    lista[idx] = { ...lista[idx], ...usuarioObj };
                }
                localStorage.setItem(clave, JSON.stringify(lista));
            } catch (e) {}
        });

        try {
            const rawActivo = localStorage.getItem("usuarioActivo");
            if (rawActivo) {
                const activo = JSON.parse(rawActivo);
                if (activo && obtenerCorreoUsuario(activo).toLowerCase() === correoObj) {
                    localStorage.setItem("usuarioActivo", JSON.stringify({ ...activo, ...usuarioObj }));
                }
            }
        } catch (e) {}

        try {
            const rawTipika = localStorage.getItem("usuarioTipika");
            if (rawTipika) {
                const tipika = JSON.parse(rawTipika);
                if (tipika && obtenerCorreoUsuario(tipika).toLowerCase() === correoObj) {
                    localStorage.setItem("usuarioTipika", JSON.stringify({ ...tipika, ...usuarioObj }));
                }
            }
        } catch (e) {}
    }

    function asegurarCuentasYAmistadBidireccional(usuarioActual) {
        // 1. Asegurar que Naomy Tuarez exista como cuenta registrada
        let naomyCuenta = buscarUsuarioRegistradoPorCorreo(CORREO_NAOMY);
        if (!naomyCuenta) {
            naomyCuenta = { ...CUENTA_NAOMY };
        } else {
            naomyCuenta = {
                ...CUENTA_NAOMY,
                ...naomyCuenta,
                nombre: naomyCuenta.nombre || CUENTA_NAOMY.nombre,
                nombreCompleto: naomyCuenta.nombreCompleto || naomyCuenta.nombre || CUENTA_NAOMY.nombreCompleto,
                correo: CUENTA_NAOMY.correo,
                email: CUENTA_NAOMY.email,
                password: naomyCuenta.password || CUENTA_NAOMY.password,
                contrasena: naomyCuenta.contrasena || CUENTA_NAOMY.contrasena,
                clave: naomyCuenta.clave || CUENTA_NAOMY.clave
            };
        }

        const correoActual = obtenerCorreoUsuario(usuarioActual).toLowerCase();
        const todosUsuarios = obtenerTodosUsuariosRegistrados();

        // 2. Identificar cuentas registradas distintas de Naomy (por ejemplo, Emanuel)
        const otrosUsuarios = todosUsuarios.filter((u) => {
            const c = obtenerCorreoUsuario(u).toLowerCase();
            return c && c !== CORREO_NAOMY;
        });

        // Si el usuario actual no es Naomy y aún no estaba en la lista global, incluirlo
        if (correoActual && correoActual !== CORREO_NAOMY) {
            const yaIncluido = otrosUsuarios.some(
                (u) => obtenerCorreoUsuario(u).toLowerCase() === correoActual
            );
            if (!yaIncluido) {
                otrosUsuarios.push(usuarioActual);
            }
        }

        // 3. Sincronizar amigos en la cuenta de Naomy Tuarez: debe aparecer Emanuel (y cualquier otro amigo registrado)
        let amigosNaomy = limpiarListaAmigos(naomyCuenta.amigos, CORREO_NAOMY);
        otrosUsuarios.forEach((otro) => {
            const correoOtro = obtenerCorreoUsuario(otro).toLowerCase();
            const nombreOtro = resolverNombreVinculado(otro);
            const esEmanuel = nombreOtro.toLowerCase().includes("emanuel") ||
                correoOtro.includes("emanuel") ||
                otrosUsuarios.length === 1;

            if (esEmanuel || amigosNaomy.some((a) => (a.correo || "").toLowerCase() === correoOtro)) {
                amigosNaomy = agregarOActualizarAmigoEnLista(
                    amigosNaomy,
                    {
                        nombre: nombreOtro,
                        correo: correoOtro,
                        racha: typeof otro.racha === "number" ? otro.racha : 0,
                        avatarAzul: true
                    },
                    CORREO_NAOMY
                );
            }
        });
        naomyCuenta.amigos = amigosNaomy;
        persistirUsuarioEnAlmacenamiento(naomyCuenta);

        // 4. Sincronizar amigos en cada usuario distinto de Naomy (Emanuel tiene a Naomy Tuarez como amiga)
        otrosUsuarios.forEach((otro) => {
            const correoOtro = obtenerCorreoUsuario(otro).toLowerCase();
            if (!correoOtro) return;

            let amigosOtro = limpiarListaAmigos(otro.amigos, correoOtro);
            amigosOtro = agregarOActualizarAmigoEnLista(
                amigosOtro,
                {
                    nombre: naomyCuenta.nombre,
                    correo: CORREO_NAOMY,
                    racha: typeof naomyCuenta.racha === "number" ? naomyCuenta.racha : CUENTA_NAOMY.racha,
                    avatarAzul: true
                },
                correoOtro
            );

            otro.nombre = resolverNombreVinculado(otro);
            otro.amigos = amigosOtro;
            persistirUsuarioEnAlmacenamiento(otro);

            if (correoActual === correoOtro && usuarioActual) {
                usuarioActual.nombre = otro.nombre;
                usuarioActual.amigos = amigosOtro;
            }
        });

        if (correoActual === CORREO_NAOMY && usuarioActual) {
            usuarioActual.nombre = naomyCuenta.nombre;
            usuarioActual.amigos = naomyCuenta.amigos;
        }
    }

    function obtenerUsuarioActual() {
        let usuario = null;

        try {
            const rawActivo = localStorage.getItem("usuarioActivo");
            if (rawActivo && rawActivo !== "undefined" && rawActivo !== "null") {
                const parsed = JSON.parse(rawActivo);
                if (parsed && typeof parsed === "object") {
                    usuario = parsed;
                }
            }
        } catch (e) {}

        if (!usuario) {
            try {
                const rawTipika = localStorage.getItem("usuarioTipika");
                if (rawTipika && rawTipika !== "undefined" && rawTipika !== "null") {
                    const parsed = JSON.parse(rawTipika);
                    if (parsed && typeof parsed === "object") {
                        usuario = parsed;
                    }
                }
            } catch (e) {}
        }

        if (!usuario) {
            asegurarCuentasYAmistadBidireccional(null);
            window.location.href = "index.html";
            return null;
        }

        const correo = obtenerCorreoUsuario(usuario);
        if (correo) {
            const registrado = buscarUsuarioRegistradoPorCorreo(correo);
            if (registrado) {
                if (!usuario.nombre && registrado.nombre) {
                    usuario.nombre = registrado.nombre;
                }
                if (!usuario.grado && registrado.grado) {
                    usuario.grado = registrado.grado;
                }
                if (!usuario.miembroDesde && (registrado.miembroDesde || registrado.fechaRegistro)) {
                    usuario.miembroDesde = registrado.miembroDesde || registrado.fechaRegistro;
                }
                if (!Array.isArray(usuario.amigos) && Array.isArray(registrado.amigos)) {
                    usuario.amigos = registrado.amigos;
                }
                if (typeof usuario.regalosDisponibles !== "number" && typeof registrado.regalosDisponibles === "number") {
                    usuario.regalosDisponibles = registrado.regalosDisponibles;
                }
                if (typeof usuario.totalInvitados !== "number" && typeof registrado.totalInvitados === "number") {
                    usuario.totalInvitados = registrado.totalInvitados;
                }
                if (!Array.isArray(usuario.correosInvitados) && Array.isArray(registrado.correosInvitados)) {
                    usuario.correosInvitados = registrado.correosInvitados;
                }
            }
        }

        usuario.nombre = resolverNombreVinculado(usuario);
        asegurarCuentasYAmistadBidireccional(usuario);
        guardarUsuario(usuario);
        return usuario;
    }

    function guardarUsuario(usuario) {
        if (!usuario) return;
        localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
        localStorage.setItem("usuarioTipika", JSON.stringify(usuario));
        persistirUsuarioEnAlmacenamiento(usuario);
    }

    function obtenerDatosModulo(usuario, claveModulo, claveEstado, claveProgreso) {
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

    function calcularResumenUsuario(usuario) {
        const dBV = obtenerDatosModulo(usuario, "bv", "estadoBV", "bv");
        const dCSZ = obtenerDatosModulo(usuario, "csz", "estadoCSZ", "csz");
        const dGJ = obtenerDatosModulo(usuario, "gj", "estadoGJ", "gj");
        const dH = obtenerDatosModulo(usuario, "h", "estadoH", "h");

        const totalAciertos = Math.max(
            dBV.aciertos + dCSZ.aciertos + dGJ.aciertos + dH.aciertos,
            usuario.aciertos || 0
        );
        const totalErrores = Math.max(
            dBV.errores + dCSZ.errores + dGJ.errores + dH.errores,
            usuario.errores || 0
        );
        const totalEjercicios = totalAciertos + totalErrores;
        const precision =
            totalEjercicios > 0
                ? Math.round((totalAciertos / totalEjercicios) * 100)
                : 0;

        const racha = usuario.racha || 0;
        const puntos = usuario.puntos || 0;
        const nivel = Math.max(1, Math.floor(puntos / 150) + 1);
        const logrosCount = usuario.logrosDesbloqueados
            ? Object.keys(usuario.logrosDesbloqueados).length
            : 0;

        return {
            totalEjercicios,
            precision,
            racha,
            puntos,
            nivel,
            logrosCount
        };
    }

    function formatearSubtitulo(usuario) {
        const partes = [];
        const correo = obtenerCorreoUsuario(usuario);
        if (correo) {
            partes.push(correo);
        }

        let gradoTexto = (usuario.grado || usuario.curso || "").trim();
        if (gradoTexto) {
            if (!gradoTexto.toLowerCase().startsWith("grado")) {
                gradoTexto = `Grado ${gradoTexto}`;
            }
            partes.push(gradoTexto);
        }

        let miembroTexto = (usuario.miembroDesde || usuario.fechaRegistro || "").trim();
        if (miembroTexto) {
            if (!miembroTexto.toLowerCase().startsWith("miembro desde")) {
                miembroTexto = `Miembro desde ${miembroTexto}`;
            }
            partes.push(miembroTexto);
        }

        return partes.length > 0 ? partes.join(" · ") : "Cuenta activa en TIPIKA";
    }

    function asegurarDatosCuenta(usuario) {
        let modificado = false;
        const miCorreo = obtenerCorreoUsuario(usuario).toLowerCase();

        const limpios = limpiarListaAmigos(usuario.amigos, miCorreo);
        if (JSON.stringify(limpios) !== JSON.stringify(usuario.amigos || [])) {
            usuario.amigos = limpios;
            modificado = true;
        }

        if (typeof usuario.regalosDisponibles !== "number") {
            usuario.regalosDisponibles = 0;
            modificado = true;
        }
        if (typeof usuario.totalInvitados !== "number") {
            usuario.totalInvitados = 0;
            modificado = true;
        }
        if (!Array.isArray(usuario.correosInvitados)) {
            usuario.correosInvitados = [];
            modificado = true;
        }

        if (modificado) {
            guardarUsuario(usuario);
        }
    }

    function mostrarToast(mensaje) {
        const toast = document.getElementById("toastCuenta");
        if (!toast) return;
        toast.textContent = mensaje;
        toast.classList.remove("oculto");

        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.classList.add("oculto");
        }, 3200);
    }

    function copiarTextoPortapapeles(texto, mensajeExito) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(texto).then(() => {
                mostrarToast(mensajeExito);
            }).catch(() => {
                copiarFallback(texto, mensajeExito);
            });
        } else {
            copiarFallback(texto, mensajeExito);
        }
    }

    function copiarFallback(texto, mensajeExito) {
        const area = document.createElement("textarea");
        area.value = texto;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try {
            document.execCommand("copy");
            mostrarToast(mensajeExito);
        } catch (e) {
            mostrarToast("No se pudo copiar automáticamente");
        }
        area.remove();
    }

    function renderizarPerfil(usuario) {
        asegurarCuentasYAmistadBidireccional(usuario);
        asegurarDatosCuenta(usuario);
        const resumen = calcularResumenUsuario(usuario);

        const nombre = resolverNombreVinculado(usuario);
        document.getElementById("perfilNombre").textContent = nombre;
        document.getElementById("perfilSubtitulo").textContent = formatearSubtitulo(usuario);

        document.getElementById("perfilNivel").textContent = resumen.nivel;
        document.getElementById("perfilRachaPill").textContent = resumen.racha;
        document.getElementById("perfilPuntos").textContent = resumen.puntos;

        document.getElementById("rachaGigante").textContent = resumen.racha;

        document.getElementById("statDiasRacha").textContent = resumen.racha;
        document.getElementById("statLogros").textContent = resumen.logrosCount;
        document.getElementById("statEjercicios").textContent = resumen.totalEjercicios;
        document.getElementById("statPrecision").textContent = `${resumen.precision}%`;

        renderizarRegalos(usuario);
        renderizarAmigos(usuario);
    }

    function renderizarRegalos(usuario) {
        const contenedor = document.getElementById("estadoRegalosBanner");
        if (!contenedor) return;

        const disponibles = usuario.regalosDisponibles || 0;
        const invitados = usuario.totalInvitados || 0;

        if (invitados === 0 && disponibles === 0) {
            contenedor.innerHTML = "";
            return;
        }

        let html = `<span class="badge-regalos-ganados">🎁 Invitaciones enviadas: ${invitados}</span>`;
        if (disponibles > 0) {
            html += `<button type="button" class="btn-reclamar-regalo" id="btnReclamarRegalo">Abrir ${disponibles} ${disponibles === 1 ? "regalo" : "regalos"} (+${disponibles * 50} pts)</button>`;
        }

        contenedor.innerHTML = html;

        const btnReclamar = document.getElementById("btnReclamarRegalo");
        if (btnReclamar) {
            btnReclamar.addEventListener("click", () => {
                const bono = usuario.regalosDisponibles * 50;
                usuario.puntos = (usuario.puntos || 0) + bono;
                usuario.regalosDisponibles = 0;
                guardarUsuario(usuario);
                renderizarPerfil(usuario);
                mostrarToast(`🎉 ¡Abriste tu regalo y ganaste +${bono} puntos!`);
            });
        }
    }

    function obtenerIniciales(nombre) {
        const partes = (nombre || "U").trim().split(/\s+/);
        if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
        return (partes[0][0] + partes[1][0]).toUpperCase();
    }

    function renderizarAmigos(usuario) {
        const lista = document.getElementById("listaAmigosCuenta");
        const contador = document.getElementById("contadorAmigos");
        if (!lista) return;

        const amigos = usuario.amigos || [];
        if (contador) contador.textContent = amigos.length;

        if (amigos.length === 0) {
            lista.innerHTML = `
                <div class="estado-amigos-vacio">
                    Aún no tienes amigos agregados. Haz clic en <strong>Añadir amistad</strong> e ingresa su correo electrónico.
                </div>
            `;
            return;
        }

        lista.innerHTML = amigos
            .map((amigo, index) => {
                const claseColor = index % 2 === 0 ? "estilo-lima" : "estilo-morado";
                const avatarContenido = amigo.avatarAzul
                    ? `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <circle cx="32" cy="23" r="11" fill="#FFFFFF"/>
                           <path d="M13 53C13 42.5 21.5 36 32 36C42.5 36 51 42.5 51 53" fill="#FFFFFF"/>
                       </svg>`
                    : `<span>${obtenerIniciales(amigo.nombre)}</span>`;

                return `
                    <div class="fila-amigo-pill ${claseColor}">
                        <div class="amigo-info-izq">
                            <div class="amigo-avatar-circulo" style="${amigo.avatarAzul ? "" : "background:#2b2478;"}">
                                ${avatarContenido}
                            </div>
                            <div class="amigo-textos">
                                <span class="amigo-nombre">${amigo.nombre}</span>
                                <span class="amigo-correo-sub">${amigo.correo}</span>
                            </div>
                        </div>

                        <div class="amigo-racha-der">
                            <svg viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path d="M22.5 3C23.5 11 18.5 15.5 15 19C11 23 8 27.5 8 33C8 40 13.5 45 20.5 45C28 45 33.5 39.5 33.5 32C33.5 26.5 30.8 21.8 27 18C26.5 22.2 24 24.8 21 25.8C23.8 20.2 25.8 12.2 22.5 3Z" fill="#EF4444"/>
                                <path d="M20 25C17 28 15.5 31 15.5 34.5C15.5 38.5 18.2 41.5 21.8 41.5C25.5 41.5 28 38.5 28 34.5C28 31.2 26 28.5 23.8 26.5C23.2 28.8 21.8 30.2 20 30.6C20.8 28.8 21 26.8 20 25Z" fill="#FDE047"/>
                            </svg>
                            <span class="amigo-racha-numero">${amigo.racha || 0}</span>
                            <button type="button" class="btn-eliminar-amigo" data-indice-amigo="${index}" title="Eliminar amistad" aria-label="Eliminar a ${amigo.nombre}">×</button>
                        </div>
                    </div>
                `;
            })
            .join("");

        lista.querySelectorAll(".btn-eliminar-amigo").forEach((btn) => {
            btn.addEventListener("click", () => {
                const idx = Number(btn.dataset.indiceAmigo);
                const eliminado = usuario.amigos[idx];
                usuario.amigos.splice(idx, 1);
                guardarUsuario(usuario);
                renderizarAmigos(usuario);
                if (eliminado) {
                    mostrarToast(`Se eliminó a ${eliminado.nombre} de tus amigos`);
                }
            });
        });
    }

    function generarSlugPerfil(nombre) {
        return (nombre || "estudiante")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[̀-ͯ]/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
    }

    function abrirModal(idModal) {
        const modal = document.getElementById(idModal);
        if (modal) modal.classList.remove("oculto");
    }

    function cerrarModal(idModal) {
        const modal = document.getElementById(idModal);
        if (modal) modal.classList.add("oculto");
    }

    function configurarModales(usuario) {
        document.querySelectorAll("[data-cerrar-modal]").forEach((btn) => {
            btn.addEventListener("click", () => {
                cerrarModal(btn.dataset.cerrarModal);
            });
        });

        document.querySelectorAll(".modal-cuenta-overlay").forEach((overlay) => {
            overlay.addEventListener("click", (e) => {
                if (e.target === overlay) {
                    overlay.classList.add("oculto");
                }
            });
        });

        // 1. BOTÓN COMPARTIR PERFIL
        const btnCompartir = document.getElementById("btnCompartirPerfil");
        if (btnCompartir) {
            btnCompartir.addEventListener("click", () => {
                const resumen = calcularResumenUsuario(usuario);
                const nombre = resolverNombreVinculado(usuario);
                const slug = generarSlugPerfil(nombre);
                const baseUrl = window.location.href.split("?")[0];
                const enlacePerfil = `${baseUrl}?perfil=${encodeURIComponent(slug)}`;
                const textoCompartir =
                    `¡Mira mi perfil en TIPIKA! 🌟
` +
                    `👤 ${nombre} (${formatearSubtitulo(usuario)})
` +
                    `🏅 Nivel ${resumen.nivel} · 🔥 ${resumen.racha} días de racha · ⭐ ${resumen.puntos} puntos · 🎯 ${resumen.precision}% de precisión
` +
                    `🔗 ${enlacePerfil}`;

                document.getElementById("previewTarjetaCompartir").innerHTML = `
                    <strong>${nombre}</strong>
                    <span>Nivel ${resumen.nivel} · 🔥 ${resumen.racha} días de racha · ⭐ ${resumen.puntos} pts · 🏆 ${resumen.logrosCount} logros</span>
                `;
                document.getElementById("inputEnlacePerfil").value = enlacePerfil;

                const btnWa = document.getElementById("btnCompartirWhatsapp");
                btnWa.href = `https://wa.me/?text=${encodeURIComponent(textoCompartir)}`;

                const btnNativo = document.getElementById("btnCompartirNativo");
                if (navigator.share) {
                    btnNativo.classList.remove("oculto");
                    btnNativo.onclick = () => {
                        navigator.share({
                            title: `Perfil de ${nombre} en TIPIKA`,
                            text: textoCompartir,
                            url: enlacePerfil
                        }).catch(() => {});
                    };
                }

                document.getElementById("btnCopiarEnlacePerfil").onclick = () => {
                    copiarTextoPortapapeles(enlacePerfil, "✅ Enlace de perfil copiado");
                };

                document.getElementById("btnCopiarResumenPerfil").onclick = () => {
                    copiarTextoPortapapeles(textoCompartir, "✅ Resumen de perfil copiado");
                };

                abrirModal("modalCompartir");
            });
        }

        // 2. BOTÓN INVITAR AMIGOS
        const btnInvitar = document.getElementById("btnInvitarAmigos");
        if (btnInvitar) {
            btnInvitar.addEventListener("click", () => {
                const nombre = resolverNombreVinculado(usuario);
                const codigo = generarSlugPerfil(nombre).toUpperCase().slice(0, 14);
                const baseUrl = window.location.href.replace("cuenta.html", "index.html").split("?")[0];
                const enlaceInvitacion = `${baseUrl}?invitado_por=${encodeURIComponent(codigo)}`;
                const mensajeInvitacion =
                    `¡Únete a TIPIKA para practicar ortografía conmigo! 🚀
` +
                    `Usa mi enlace de invitación: ${enlaceInvitacion}`;

                document.getElementById("inputEnlaceInvitacion").value = enlaceInvitacion;
                document.getElementById("btnInvitarWhatsapp").href =
                    `https://wa.me/?text=${encodeURIComponent(mensajeInvitacion)}`;

                document.getElementById("btnCopiarInvitacion").onclick = () => {
                    copiarTextoPortapapeles(enlaceInvitacion, "✅ Enlace de invitación copiado");
                };

                abrirModal("modalInvitar");
            });
        }

        const formInvitar = document.getElementById("formInvitarAmigo");
        if (formInvitar) {
            formInvitar.addEventListener("submit", (e) => {
                e.preventDefault();
                const inputCorreo = document.getElementById("inputCorreoInvitacion");
                const correo = (inputCorreo.value || "").trim().toLowerCase();
                const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!regexCorreo.test(correo)) {
                    mostrarToast("⚠️ Ingresa un correo electrónico válido");
                    return;
                }

                if (usuario.correosInvitados.includes(correo)) {
                    mostrarToast("ℹ️ Ya enviaste una invitación a ese correo");
                    return;
                }

                usuario.correosInvitados.push(correo);
                usuario.totalInvitados = (usuario.totalInvitados || 0) + 1;
                usuario.regalosDisponibles = (usuario.regalosDisponibles || 0) + 1;
                guardarUsuario(usuario);
                renderizarPerfil(usuario);

                inputCorreo.value = "";
                cerrarModal("modalInvitar");
                mostrarToast(`🎁 ¡Invitación enviada a ${correo}! Ganaste 1 regalo.`);
            });
        }

        // 3. BOTÓN AÑADIR AMISTAD (SOLO CORREO ELECTRÓNICO + SINCRONIZACIÓN BIDIRECCIONAL)
        const btnAnadir = document.getElementById("btnAnadirAmistad");
        const formAmistad = document.getElementById("formAnadirAmistad");
        const inputCorreoAmistad = document.getElementById("inputCorreoAmistad");
        const errorCorreoAmistad = document.getElementById("errorCorreoAmistad");

        if (btnAnadir) {
            btnAnadir.addEventListener("click", () => {
                if (inputCorreoAmistad) inputCorreoAmistad.value = "";
                if (errorCorreoAmistad) {
                    errorCorreoAmistad.textContent = "";
                    errorCorreoAmistad.classList.add("oculto");
                }
                abrirModal("modalAnadirAmistad");
                setTimeout(() => {
                    if (inputCorreoAmistad) inputCorreoAmistad.focus();
                }, 80);
            });
        }

        if (formAmistad) {
            formAmistad.addEventListener("submit", (e) => {
                e.preventDefault();
                const correo = (inputCorreoAmistad.value || "").trim().toLowerCase();
                const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                const mostrarError = (msg) => {
                    errorCorreoAmistad.textContent = msg;
                    errorCorreoAmistad.classList.remove("oculto");
                };

                if (!correo) {
                    mostrarError("Por favor ingresa un correo electrónico.");
                    return;
                }

                if (!regexCorreo.test(correo)) {
                    mostrarError("El formato del correo electrónico no es válido.");
                    return;
                }

                const miCorreo = obtenerCorreoUsuario(usuario).toLowerCase();
                if (miCorreo && correo === miCorreo) {
                    mostrarError("No puedes agregarte a ti mismo como amigo.");
                    return;
                }

                const yaExiste = (usuario.amigos || []).some(
                    (a) => (a.correo || "").trim().toLowerCase() === correo
                );
                if (yaExiste) {
                    mostrarError("Esta persona ya está en tu lista de amigos.");
                    return;
                }

                const usuarioLocal = buscarUsuarioRegistradoPorCorreo(correo);
                const nuevoAmigo = {
                    nombre: usuarioLocal && usuarioLocal.nombre
                        ? usuarioLocal.nombre
                        : nombreDesdeCorreo(correo),
                    correo,
                    racha: usuarioLocal && typeof usuarioLocal.racha === "number"
                        ? usuarioLocal.racha
                        : Math.floor(Math.random() * 8) + 1,
                    avatarAzul: (usuario.amigos.length % 2) === 0
                };

                usuario.amigos.push(nuevoAmigo);

                // Sincronizar también en la cuenta del amigo si está registrado localmente
                if (usuarioLocal && miCorreo) {
                    usuarioLocal.amigos = agregarOActualizarAmigoEnLista(
                        usuarioLocal.amigos,
                        {
                            nombre: resolverNombreVinculado(usuario),
                            correo: miCorreo,
                            racha: typeof usuario.racha === "number" ? usuario.racha : 0,
                            avatarAzul: true
                        },
                        correo
                    );
                    persistirUsuarioEnAlmacenamiento(usuarioLocal);
                }

                guardarUsuario(usuario);
                renderizarAmigos(usuario);

                cerrarModal("modalAnadirAmistad");
                mostrarToast(`✅ ¡${nuevoAmigo.nombre} fue añadido a tus amigos!`);
            });
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        const usuario = obtenerUsuarioActual();
        if (!usuario) return;

        if (window.TipikaRacha) {
            TipikaRacha.sincronizarUsuario(usuario);
            TipikaRacha.renderizarWidgetRacha(usuario);
        }

        renderizarPerfil(usuario);
        configurarModales(usuario);

        const btnCerrarSesion = document.getElementById("btnCerrarSesion");
        if (btnCerrarSesion) {
            btnCerrarSesion.addEventListener("click", () => {
                asegurarCuentasYAmistadBidireccional(usuario);
                guardarUsuario(usuario);
                localStorage.removeItem("usuarioActivo");
                localStorage.removeItem("usuarioTipika");
                window.location.href = "index.html";
            });
        }
    });
})();