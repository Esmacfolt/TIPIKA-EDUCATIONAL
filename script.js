const registroSection = document.getElementById("registroSection");
const loginSection = document.getElementById("loginSection");
const irLogin = document.getElementById("irLogin");
const irRegistro = document.getElementById("irRegistro");

const CORREO_NAOMY = "n.tuarez@utp.edu.co";
const CUENTA_NAOMY_BASE = {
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

function normalizarCorreo(correo) {
    return (correo || "").trim().toLowerCase();
}

function obtenerCorreoDeObjeto(u) {
    if (!u || typeof u !== "object") return "";
    return normalizarCorreo(u.correo || u.email || "");
}

function limpiarAmigosUsuario(amigos, correoPropietario) {
    const prop = normalizarCorreo(correoPropietario);
    const vistos = new Set();
    const limpios = [];

    (Array.isArray(amigos) ? amigos : []).forEach((a) => {
        if (!a || typeof a !== "object") return;
        let c = normalizarCorreo(a.correo || a.email || "");
        let n = (a.nombre || "").trim();

        if (!c && !n) return;
        if (c === "jhony.kage@tipika.edu.co" || n.toLowerCase().includes("jhony")) {
            return;
        }
        if (c === "naomy@tipika.edu.co" || c === CORREO_NAOMY) {
            c = CORREO_NAOMY;
            n = n && n.toLowerCase() !== "naomy" ? n : "Naomy Tuarez";
        }
        if (prop && c === prop) {
            return;
        }

        const key = c || n.toLowerCase();
        if (vistos.has(key)) return;
        vistos.add(key);

        limpios.push({
            nombre: n || "Estudiante TIPIKA",
            correo: c,
            racha: typeof a.racha === "number" ? a.racha : 0,
            avatarAzul: typeof a.avatarAzul === "boolean" ? a.avatarAzul : true
        });
    });

    return limpios;
}

function sincronizarCuentasTipika() {
    const clavesListas = ["usuarios", "usuariosTipika", "listaUsuarios"];
    const mapa = new Map();

    // 1. Leer todas las listas existentes
    clavesListas.forEach((clave) => {
        try {
            const raw = localStorage.getItem(clave);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                parsed.forEach((u) => {
                    const c = obtenerCorreoDeObjeto(u);
                    if (c) {
                        mapa.set(c, { ...(mapa.get(c) || {}), ...u });
                    }
                });
            }
        } catch (e) {}
    });

    // 2. Migrar también cualquier cuenta individual guardada previamente en usuarioTipika o usuarioActivo
    ["usuarioTipika", "usuarioActivo"].forEach((clave) => {
        try {
            const raw = localStorage.getItem(clave);
            if (!raw) return;
            const u = JSON.parse(raw);
            const c = obtenerCorreoDeObjeto(u);
            if (c) {
                mapa.set(c, { ...(mapa.get(c) || {}), ...u });
            }
        } catch (e) {}
    });

    // 3. Asegurar que la cuenta real de Naomy Tuarez exista siempre
    const naomyPrevia = mapa.get(CORREO_NAOMY) || {};
    const naomy = {
        ...CUENTA_NAOMY_BASE,
        ...naomyPrevia,
        nombre: naomyPrevia.nombre || CUENTA_NAOMY_BASE.nombre,
        nombreCompleto: naomyPrevia.nombreCompleto || naomyPrevia.nombre || CUENTA_NAOMY_BASE.nombreCompleto,
        correo: CORREO_NAOMY,
        email: CORREO_NAOMY,
        password: naomyPrevia.password || CUENTA_NAOMY_BASE.password,
        contrasena: naomyPrevia.contrasena || CUENTA_NAOMY_BASE.contrasena,
        clave: naomyPrevia.clave || CUENTA_NAOMY_BASE.clave
    };

    // 4. Vincular bidireccionalmente a Naomy Tuarez con las demás cuentas (ej. Emanuel)
    let amigosNaomy = limpiarAmigosUsuario(naomy.amigos, CORREO_NAOMY);

    mapa.forEach((otro, correoOtro) => {
        if (!correoOtro || correoOtro === CORREO_NAOMY) return;

        const nombreOtro = (otro.nombre || otro.nombreCompleto || "Emanuel").trim();

        // Agregar/actualizar a Emanuel en la lista de amigos de Naomy
        const idxEnNaomy = amigosNaomy.findIndex(
            (a) => normalizarCorreo(a.correo) === correoOtro
        );
        const amigoOtroObj = {
            nombre: nombreOtro,
            correo: correoOtro,
            racha: typeof otro.racha === "number" ? otro.racha : 0,
            avatarAzul: true
        };
        if (idxEnNaomy === -1) {
            amigosNaomy.push(amigoOtroObj);
        } else {
            amigosNaomy[idxEnNaomy] = { ...amigosNaomy[idxEnNaomy], ...amigoOtroObj };
        }

        // Agregar/actualizar a Naomy Tuarez en la lista de amigos de Emanuel
        let amigosOtro = limpiarAmigosUsuario(otro.amigos, correoOtro);
        const idxEnOtro = amigosOtro.findIndex(
            (a) => normalizarCorreo(a.correo) === CORREO_NAOMY
        );
        const amigoNaomyObj = {
            nombre: naomy.nombre,
            correo: CORREO_NAOMY,
            racha: typeof naomy.racha === "number" ? naomy.racha : CUENTA_NAOMY_BASE.racha,
            avatarAzul: true
        };
        if (idxEnOtro === -1) {
            amigosOtro.push(amigoNaomyObj);
        } else {
            amigosOtro[idxEnOtro] = { ...amigosOtro[idxEnOtro], ...amigoNaomyObj };
        }

        otro.amigos = amigosOtro;
        mapa.set(correoOtro, otro);
    });

    naomy.amigos = amigosNaomy;
    mapa.set(CORREO_NAOMY, naomy);

    const listaFinal = Array.from(mapa.values());
    localStorage.setItem("usuarios", JSON.stringify(listaFinal));

    ["usuariosTipika", "listaUsuarios"].forEach((clave) => {
        try {
            if (localStorage.getItem(clave)) {
                localStorage.setItem(clave, JSON.stringify(listaFinal));
            }
        } catch (e) {}
    });

    return listaFinal;
}

// Registrar/sincronizar cuentas al cargar index.html
sincronizarCuentasTipika();

/* CAMBIAR DE REGISTRO A LOGIN */
irLogin.addEventListener("click", () => {
    registroSection.classList.add("oculto");
    loginSection.classList.remove("oculto");
});

/* CAMBIAR DE LOGIN A REGISTRO */
irRegistro.addEventListener("click", () => {
    loginSection.classList.add("oculto");
    registroSection.classList.remove("oculto");
});

/* REGISTRO */
document
.getElementById("registroForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    const nombre =
        document.getElementById("regNombre").value.trim();

    const correo =
        document.getElementById("regCorreo").value.trim();

    const password =
        document.getElementById("regPassword").value.trim();

    const correoNorm = normalizarCorreo(correo);
    const listaUsuarios = sincronizarCuentasTipika();

    const yaRegistrado = listaUsuarios.find(
        (u) => obtenerCorreoDeObjeto(u) === correoNorm
    );

    if (yaRegistrado) {
        alert("Ya existe una cuenta registrada con este correo. Inicia sesión.");
        registroSection.classList.add("oculto");
        loginSection.classList.remove("oculto");
        document.getElementById("loginCorreo").value = correo;
        return;
    }

    const naomyActual = listaUsuarios.find(
        (u) => obtenerCorreoDeObjeto(u) === CORREO_NAOMY
    ) || CUENTA_NAOMY_BASE;

    const usuario = {
        nombre,
        correo,
        password,
        puntos: 0,
        racha: 0,
        aciertos: 0,
        errores: 0,
        amigos: [
            {
                nombre: naomyActual.nombre || "Naomy Tuarez",
                correo: CORREO_NAOMY,
                racha: typeof naomyActual.racha === "number" ? naomyActual.racha : 15,
                avatarAzul: true
            }
        ]
    };

    listaUsuarios.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(listaUsuarios));
    localStorage.setItem("usuarioTipika", JSON.stringify(usuario));

    // Sincronizar para que el nuevo usuario (ej. Emanuel) también quede en los amigos de Naomy
    sincronizarCuentasTipika();

    alert("Cuenta creada correctamente");

    registroSection.classList.add("oculto");
    loginSection.classList.remove("oculto");
});

/* LOGIN */
document
.getElementById("loginForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    const correo =
        document.getElementById("loginCorreo").value.trim();

    const password =
        document.getElementById("loginPassword").value.trim();

    const correoNorm = normalizarCorreo(correo);
    const listaUsuarios = sincronizarCuentasTipika();

    if (!listaUsuarios || listaUsuarios.length === 0) {
        alert("No existe una cuenta registrada.");
        return;
    }

    const usuarioEncontrado = listaUsuarios.find((u) => {
        const c = obtenerCorreoDeObjeto(u);
        const p = (u.password || u.contrasena || u.clave || "").trim();
        return c === correoNorm && p === password;
    });

    if (usuarioEncontrado) {
        localStorage.setItem(
            "usuarioTipika",
            JSON.stringify(usuarioEncontrado)
        );

        localStorage.setItem(
            "usuarioActivo",
            JSON.stringify(usuarioEncontrado)
        );

        alert(
            "Bienvenido " + usuarioEncontrado.nombre
        );

        window.location.href = "inicio.html";

    } else {

        alert(
            "Correo o contraseña incorrectos."
        );

    }

});