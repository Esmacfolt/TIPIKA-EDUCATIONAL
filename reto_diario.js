const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuario) {
    window.location.href = "index.html";
}

if (!usuario.progreso) {
    usuario.progreso = { bv: 0, csz: 0, gj: 0, h: 0 };
}

if (!usuario.estadisticas) {
    usuario.estadisticas = {
        bv: { aciertos: 0, errores: 0 },
        csz: { aciertos: 0, errores: 0 },
        gj: { aciertos: 0, errores: 0 },
        h: { aciertos: 0, errores: 0 }
    };
}

if (!usuario.retoDiario) {
    usuario.retoDiario = {
        completados: {},
        ultimoDiaCompletado: null
    };
}

// 7 RETOS DIARIOS (UNO POR CADA DÍA DE LA SEMANA)
const retosSemanales = [
    {
        diaNumero: 1,
        nombreDia: "Domingo",
        titulo: "Desafío: Letras confusas",
        descripcion: "Completa 10 ejercicios de ortografía antes de que acabe el tiempo",
        segundos: 60,
        etiquetaModulos: "B/V + H",
        puntosBono: 120,
        preguntas: [
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "El barco logró ____ sin problemas a pesar de la tormenta.",
                opciones: ["navegar", "nabegar"],
                correcta: 0,
                explicacion: "Navegar y toda su familia de palabras (nave, navegación) se escriben con v."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "El ____ de las montañas se derritió con los primeros rayos del sol.",
                opciones: ["hielo", "ielo"],
                correcta: 0,
                explicacion: "Las palabras que comienzan por los diptongos hie-, hue- y hui- siempre llevan h inicial."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "Mi primo tiene la ____ de leer veinte minutos antes de dormir.",
                opciones: ["costumbre", "costumvre"],
                correcta: 0,
                explicacion: "Después de la letra m siempre se escribe b, nunca v."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "No sabemos si va a ____ cupos disponibles para el taller de arte.",
                opciones: ["haber", "a ver"],
                correcta: 0,
                explicacion: "Haber (con h) es el verbo que expresa existencia u ocurrencia."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "La profesora nos pidió ____ un resumen corto sobre el cuento.",
                opciones: ["escribir", "escrivir"],
                correcta: 0,
                explicacion: "Los verbos terminados en -bir se escriben con b (excepto hervir, servir y vivir)."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "En el museo está ____ tomar fotografías con flash.",
                opciones: ["prohibido", "proibido"],
                correcta: 0,
                explicacion: "Prohibido lleva h intercalada entre vocales, igual que prohibir y prohibición."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "El perro movía la cola con mucha alegría al ____ a su dueño.",
                opciones: ["recibir", "recivir"],
                correcta: 0,
                explicacion: "Recibir termina en -bir, por lo tanto se escribe con b."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "Hoy hemos ____ un gran avance en la maqueta de ciencias.",
                opciones: ["hecho", "echo"],
                correcta: 0,
                explicacion: "Hecho (con h) es el participio del verbo hacer. Echo (sin h) viene de echar."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "La enfermera tuvo que ____ la temperatura del paciente.",
                opciones: ["observar", "ovservar"],
                correcta: 0,
                explicacion: "Las palabras que empiezan por el prefijo ob- se escriben con b."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "El conejo se comió toda la ____ que dejamos en su plato.",
                opciones: ["zanahoria", "zanaoria"],
                correcta: 0,
                explicacion: "Zanahoria lleva h intercalada entre las vocales a y o."
            }
        ]
    },
    {
        diaNumero: 2,
        nombreDia: "Lunes",
        titulo: "Desafío: Silbidos y sonidos",
        descripcion: "Domina el contraste entre C, S, Z y G, J en este reto del lunes",
        segundos: 60,
        etiquetaModulos: "C/S/Z + G/J",
        puntosBono: 130,
        preguntas: [
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "El atleta cruzó la meta con mucha ____.",
                opciones: ["rapidez", "rapides", "rapidec"],
                correcta: 0,
                explicacion: "Los sustantivos abstractos terminados en -ez y -eza se escriben con z."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "El mecánico estacionó la camioneta dentro del ____.",
                opciones: ["garaje", "garage"],
                correcta: 0,
                explicacion: "Todas las palabras terminadas en -aje se escriben con j."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "La ____ del jurado fue aplaudida por todo el público.",
                opciones: ["decisión", "decición", "decizión"],
                correcta: 0,
                explicacion: "Se escribe con s (-sión) porque se relaciona con decisivo."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "Los voluntarios trabajan para ____ las especies en peligro.",
                opciones: ["proteger", "protejer"],
                correcta: 0,
                explicacion: "Los verbos terminados en -ger y -gir se escriben con g (excepto tejer y crujir)."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "Vimos varios ____ de colores nadando en el estanque.",
                opciones: ["peces", "peses", "pezes"],
                correcta: 0,
                explicacion: "Al formar el plural de pez, la z cambia a c: peces."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "Mi abuela va a ____ un saco de lana para el frío.",
                opciones: ["tejer", "teger"],
                correcta: 0,
                explicacion: "Tejer y crujir son excepciones que se escriben con j."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "El jardín de la escuela luce muy ____ en primavera.",
                opciones: ["hermoso", "hermozo", "hermoco"],
                correcta: 0,
                explicacion: "Los adjetivos terminados en -oso y -osa siempre se escriben con s."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "En la clase de ____ aprendimos sobre los ecosistemas.",
                opciones: ["ecología", "ecolojía"],
                correcta: 0,
                explicacion: "Las palabras terminadas en -logía se escriben con g."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "Por favor, ____ silencio mientras comienza la obra.",
                opciones: ["haz", "has", "hac"],
                correcta: 0,
                explicacion: "Haz (con z) es la forma imperativa del verbo hacer."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "El diseñador demostró gran ____ en la creación del logotipo.",
                opciones: ["ingenio", "injenio"],
                correcta: 0,
                explicacion: "Las palabras que comienzan por in- con sonido fuerte se escriben con g."
            }
        ]
    },
    {
        diaNumero: 3,
        nombreDia: "Martes",
        titulo: "Desafío: Trampa de homófonos",
        descripcion: "Diferencia palabras que suenan igual pero cambian su significado",
        segundos: 60,
        etiquetaModulos: "B/V + C/S/Z",
        puntosBono: 140,
        preguntas: [
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "El campesino llevó a pastar la ____ al prado.",
                opciones: ["vaca", "baca"],
                correcta: 0,
                explicacion: "Vaca (con v) es el animal. Baca (con b) es el portaequipajes del techo de un auto."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "Tienes que ____ las verduras durante diez minutos en agua hirviendo.",
                opciones: ["cocer", "coser", "cozer"],
                correcta: 0,
                explicacion: "Cocer (con c) significa cocinar. Coser (con s) es unir tela con hilo."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "En las elecciones del colegio todos pueden ____ por su representante.",
                opciones: ["votar", "botar"],
                correcta: 0,
                explicacion: "Votar (con v) significa emitir un voto. Botar (con b) es arrojar o hacer rebotar."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "El águila salió de ____ al amanecer sobre el valle.",
                opciones: ["caza", "casa", "caca"],
                correcta: 0,
                explicacion: "Caza (con z) es la acción de cazar. Casa (con s) es una vivienda."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "El agua cristalina ____ desde lo alto de la cascada.",
                opciones: ["caía", "cavía"],
                correcta: 0,
                explicacion: "Caía pertenece al verbo caer y no lleva v."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "Aquella fue la última ____ que nos vimos en el parque.",
                opciones: ["vez", "ves", "vec"],
                correcta: 0,
                explicacion: "Vez (con z) indica ocasión o turno; ves (con s) viene del verbo ver."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "El poeta escribió un ____ dedicado a la naturaleza.",
                opciones: ["verso", "berso"],
                correcta: 0,
                explicacion: "Verso se escribe con v inicial."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "El joven ____ corría velozmente entre los árboles del bosque.",
                opciones: ["ciervo", "siervo", "ziervo"],
                correcta: 0,
                explicacion: "Ciervo (con c) es el animal mamífero. Siervo (con s) es un servidor."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "Es importante ____ bien los alimentos antes de tragarlos.",
                opciones: ["masticar", "mastivar"],
                correcta: 0,
                explicacion: "Masticar se escribe sin v; recuerda siempre verificar la raíz de cada verbo."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "La ____ musical del festival emocionó a todos los asistentes.",
                opciones: ["canción", "cansión", "canzión"],
                correcta: 0,
                explicacion: "Canción termina en -ción porque se relaciona con canto y cantor."
            }
        ]
    },
    {
        diaNumero: 4,
        nombreDia: "Miércoles",
        titulo: "Desafío: Letras silenciosas y fuertes",
        descripcion: "Pon a prueba tu dominio de la H y el sonido fuerte de G y J",
        segundos: 60,
        etiquetaModulos: "G/J + H",
        puntosBono: 120,
        preguntas: [
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "Siempre ____ los papeles reciclables en el contenedor azul.",
                opciones: ["echo", "hecho"],
                correcta: 0,
                explicacion: "Echo (sin h) proviene del verbo echar (depositar o tirar)."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "El profesor va a ____ los cuadernos al finalizar la clase.",
                opciones: ["corregir", "correjir"],
                correcta: 0,
                explicacion: "Los verbos terminados en -ger y -gir se escriben con g."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "Debemos ____ agua cerrando la llave mientras nos cepillamos.",
                opciones: ["ahorrar", "aorrar"],
                correcta: 0,
                explicacion: "Ahorrar lleva h intercalada, igual que ahorro."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "Envié un ____ de felicitación a mi mejor amigo por su cumpleaños.",
                opciones: ["mensaje", "mensage"],
                correcta: 0,
                explicacion: "Las palabras terminadas en -aje siempre se escriben con j."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "La gallina puso un ____ muy grande esta mañana.",
                opciones: ["huevo", "uevo"],
                correcta: 0,
                explicacion: "Todas las palabras que empiezan por hue- se escriben con h inicial."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "Yo siempre ____ la fruta más fresca en el mercado.",
                opciones: ["elijo", "eligo"],
                correcta: 0,
                explicacion: "Elegir cambia la g por j ante o y a (elijo, elija) para conservar su sonido."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "Mi hermana ____ la puerta cuando escuchó el timbre.",
                opciones: ["abrió", "habrió"],
                correcta: 0,
                explicacion: "Abrió viene del verbo abrir, que se escribe sin h."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "Preparamos el ____ con anticipación para el viaje escolar.",
                opciones: ["equipaje", "equipage"],
                correcta: 0,
                explicacion: "Equipaje termina en -aje, por lo que se escribe con j."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "El arquitecto ____ los planos de la nueva biblioteca.",
                opciones: ["hizo", "izo"],
                correcta: 0,
                explicacion: "Todas las conjugaciones del verbo hacer llevan h inicial."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "La directora supo ____ la orquesta con gran maestría.",
                opciones: ["dirigir", "dirijir"],
                correcta: 0,
                explicacion: "Dirigir termina en -gir y se escribe con g."
            }
        ]
    },
    {
        diaNumero: 5,
        nombreDia: "Jueves",
        titulo: "Desafío: Verbos en acción",
        descripcion: "Conjuga correctamente verbos con B, V, G y J sin equivocarte",
        segundos: 60,
        etiquetaModulos: "B/V + G/J",
        puntosBono: 135,
        preguntas: [
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "Ayer nosotros ____ hasta tarde preparando la exposición.",
                opciones: ["estuvimos", "estubimos"],
                correcta: 0,
                explicacion: "El pretérito del verbo estar (estuve, estuvimos) se escribe con v."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "Por favor, ayúdame a ____ los juguetes de la sala.",
                opciones: ["recoger", "recojer"],
                correcta: 0,
                explicacion: "Recoger termina en -ger, por eso se escribe con g."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "Cuando éramos niños ____ en el parque todas las tardes.",
                opciones: ["jugábamos", "jugávamos"],
                correcta: 0,
                explicacion: "Las terminaciones -aba, -ábamos del pretérito imperfecto siempre llevan b."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "Las hojas secas empezaron a ____ bajo nuestros pasos.",
                opciones: ["crujir", "crugir"],
                correcta: 0,
                explicacion: "Crujir y tejer son las dos excepciones que se escriben con j."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "El agua tiene que ____ antes de preparar la infusión.",
                opciones: ["hervir", "herbir"],
                correcta: 0,
                explicacion: "Hervir, servir y vivir son las tres excepciones de verbos terminados en -vir."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "El guía nos mostró un hermoso ____ desde el mirador.",
                opciones: ["paisaje", "paisage"],
                correcta: 0,
                explicacion: "Paisaje termina en -aje, por lo que se escribe con j."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "Ella ____ una carta muy emotiva para sus abuelos.",
                opciones: ["escribió", "escrivió"],
                correcta: 0,
                explicacion: "Escribir y todas sus formas conjugadas se escriben con b."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "Debes ____ tus ideas con claridad durante el debate.",
                opciones: ["exigir", "exijir"],
                correcta: 0,
                explicacion: "Los verbos terminados en -gir (como exigir) se escriben con g."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "El año pasado ____ una experiencia inolvidable en el campamento.",
                opciones: ["tuvimos", "tubimos"],
                correcta: 0,
                explicacion: "El pasado del verbo tener (tuve, tuvimos) siempre se escribe con v."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "Mañana emprendemos un largo ____ hacia la costa.",
                opciones: ["viaje", "viage"],
                correcta: 0,
                explicacion: "Viaje termina en -aje y se escribe con j."
            }
        ]
    },
    {
        diaNumero: 6,
        nombreDia: "Viernes",
        titulo: "Desafío: Maestros de sufijos",
        descripcion: "Identifica terminaciones clave de C, S, Z y palabras con H",
        segundos: 60,
        etiquetaModulos: "C/S/Z + H",
        puntosBono: 145,
        preguntas: [
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "La ____ de los árboles es fundamental para limpiar el aire.",
                opciones: ["protección", "protecsión", "proteczión"],
                correcta: 0,
                explicacion: "Se escribe con -ción (cc) porque en su familia existe protector."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "Si hubieras salido temprano, no ____ llegado tarde.",
                opciones: ["habrías", "abrías"],
                correcta: 0,
                explicacion: "Habrías (con h) es la forma condicional del verbo auxiliar haber."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "Resolvimos cada ____ de la guía de estudio en grupo.",
                opciones: ["ejercicio", "ejersicio", "ejerzicio"],
                correcta: 0,
                explicacion: "Las palabras terminadas en -icio se escriben con c."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "El explorador siguió las ____ del animal en la arena.",
                opciones: ["huellas", "uellas"],
                correcta: 0,
                explicacion: "Las palabras que empiezan por hue- siempre llevan h inicial."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "La ____ de la obra teatral sorprendió a todos.",
                opciones: ["actuación", "actuasión", "actuazión"],
                correcta: 0,
                explicacion: "Actuación se escribe con c porque se relaciona con actor."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "Vamos ____ qué libro eligieron para la lectura de este mes.",
                opciones: ["a ver", "haber"],
                correcta: 0,
                explicacion: "A ver (sin h) significa mirar o comprobar."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "El deportista mostró gran ____ durante toda la competencia.",
                opciones: ["nobleza", "noblesa", "nobleca"],
                correcta: 0,
                explicacion: "Los sustantivos abstractos terminados en -eza siempre llevan z."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "El caballo descansaba tranquilo bajo la sombra del ____.",
                opciones: ["huerto", "uerto"],
                correcta: 0,
                explicacion: "Huerto comienza por el diptongo hue-, por lo tanto lleva h."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "Todos debemos ____ las normas de convivencia del aula.",
                opciones: ["conocer", "conoser", "conozer"],
                correcta: 0,
                explicacion: "Los verbos terminados en -cer se escriben con c."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "El herrero moldeó el ____ candente sobre el yunque.",
                opciones: ["hierro", "ierro"],
                correcta: 0,
                explicacion: "Hierro empieza por hie-, por lo que lleva h inicial."
            }
        ]
    },
    {
        diaNumero: 7,
        nombreDia: "Sábado",
        titulo: "Desafío: Gran reto semanal",
        descripcion: "El desafío definitivo combinando las 4 categorías de TIPIKA",
        segundos: 60,
        etiquetaModulos: "B/V + C/S/Z + G/J + H",
        puntosBono: 180,
        preguntas: [
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "La lectura diaria ayuda a ____ nuestro vocabulario.",
                opciones: ["mejorar", "mevorar"],
                correcta: 0,
                explicacion: "Mejorar se escribe sin v; siempre revisa las consonantes de cada palabra."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "La ____ del nuevo puente tardó menos de lo previsto.",
                opciones: ["construcción", "construcsión", "construczión"],
                correcta: 0,
                explicacion: "Construcción lleva -cción porque se relaciona con constructor."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "El público elogió el ____ del joven pianista.",
                opciones: ["coraje", "corage"],
                correcta: 0,
                explicacion: "Las palabras terminadas en -aje siempre se escriben con j."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "El ____ de abejas trabajaba sin descanso en el panal.",
                opciones: ["enjambre", "henjambre"],
                correcta: 0,
                explicacion: "Enjambre no comienza por hie- ni hue-, por lo tanto no lleva h."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "El médico le recetó un jarabe para ____ la tos.",
                opciones: ["aliviar", "alibiar"],
                correcta: 0,
                explicacion: "Aliviar y alivio se escriben con v."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "Debes apagar las ____ antes de salir de la habitación.",
                opciones: ["luces", "luses", "luzes"],
                correcta: 0,
                explicacion: "El plural de luz cambia la z por c: luces."
            },
            {
                modulo: "gj",
                etiquetaModulo: "G / J",
                pregunta: "Los científicos van a ____ los resultados del laboratorio.",
                opciones: ["corregir", "correjir"],
                correcta: 0,
                explicacion: "Corregir termina en -gir y se escribe con g."
            },
            {
                modulo: "h",
                etiquetaModulo: "H",
                pregunta: "El hospital ofrece un servicio de ____ las veinticuatro horas.",
                opciones: ["urgencias", "hurgencias"],
                correcta: 0,
                explicacion: "Urgencias proviene de urgir y se escribe sin h."
            },
            {
                modulo: "bv",
                etiquetaModulo: "B / V",
                pregunta: "Todos los estudiantes ____ con entusiasmo en el festival.",
                opciones: ["participaban", "participavan"],
                correcta: 0,
                explicacion: "Las formas verbales terminadas en -aban siempre se escriben con b."
            },
            {
                modulo: "csz",
                etiquetaModulo: "C / S / Z",
                pregunta: "La ____ del problema requiere trabajar en equipo.",
                opciones: ["solución", "solusión", "soluzión"],
                correcta: 0,
                explicacion: "Solución se escribe con c (-ción) porque se relaciona con resolutorio."
            }
        ]
    }
];

function formatearFechaISO(fecha) {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");
    return `${anio}-${mes}-${dia}`;
}

function obtenerFechaHoyISO() {
    return formatearFechaISO(new Date());
}

const NOMBRES_MESES = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

const NOMBRES_MESES_CORTOS = [
    "ene", "feb", "mar", "abr", "may", "jun",
    "jul", "ago", "sep", "oct", "nov", "dic"
];

const NOMBRES_DIAS_SEMANA = [
    "Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"
];

const indiceDiaHoy = new Date().getDay(); // 0 (Domingo) a 6 (Sábado)
let indiceRetoSeleccionado = indiceDiaHoy;

// Elementos de Vista 1 (Resumen)
const vistaResumen = document.getElementById("vistaResumenReto");
const vistaJuego = document.getElementById("vistaJuegoReto");
const rachaTopbar = document.getElementById("rachaTopbar");
const etiquetaDia = document.getElementById("etiquetaDia");
const descripcionReto = document.getElementById("descripcionReto");
const pillEjercicios = document.getElementById("pillEjercicios");
const pillTiempo = document.getElementById("pillTiempo");
const pillModulos = document.getElementById("pillModulos");
const tituloDesafio = document.getElementById("tituloDesafio");
const puntosRecompensa = document.getElementById("puntosRecompensa");
const textoRachaRecompensa = document.getElementById("textoRachaRecompensa");
const bannerCompletado = document.getElementById("bannerCompletado");
const btnEmpezarReto = document.getElementById("btnEmpezarReto");
const textoBtnEmpezar = document.getElementById("textoBtnEmpezar");
const selectDiaPrueba = document.getElementById("selectDiaPrueba");
const tituloMesCalendario = document.getElementById("tituloMesCalendario");
const gridCalendarioDias = document.getElementById("gridCalendarioDias");
const listaUltimos7Dias = document.getElementById("listaUltimos7Dias");

// Elementos de Vista 2 (Juego)
const btnSalirReto = document.getElementById("btnSalirReto");
const contadorPregunta = document.getElementById("contadorPregunta");
const temporizadorReto = document.getElementById("temporizadorReto");
const porcentajeReto = document.getElementById("porcentajeReto");
const barraInternaReto = document.getElementById("barraInternaReto");
const badgeModuloPregunta = document.getElementById("badgeModuloPregunta");
const textoPregunta = document.getElementById("textoPregunta");
const contenedorOpciones = document.getElementById("contenedorOpciones");
const panelResultadoReto = document.getElementById("panelResultadoReto");
const tituloResultadoReto = document.getElementById("tituloResultadoReto");
const explicacionReto = document.getElementById("explicacionReto");
const btnAceptarReto = document.getElementById("btnAceptarReto");
const btnContinuarReto = document.getElementById("btnContinuarReto");

// Estado del juego activo
let indicePregunta = 0;
let aciertosSesion = 0;
let respuestaSeleccionada = null;
let indiceCorrectoActual = 0;
let ultimaPosicionCorrecta = -1;
let posicionesSeguidas = 0;
let segundosRestantes = 0;
let intervaloTemporizador = null;

function guardarUsuario() {
    localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
    localStorage.setItem("usuarioTipika", JSON.stringify(usuario));
}

function obtenerClaveCompletado(reto, fechaObj = new Date()) {
    return `${formatearFechaISO(fechaObj)}_dia_${reto.diaNumero}`;
}

function buscarRegistroCompletadoFecha(fechaObj) {
    const iso = formatearFechaISO(fechaObj);
    const diaNum = fechaObj.getDay() + 1;
    const completados = (usuario.retoDiario && usuario.retoDiario.completados) || {};

    const claveExacta = `${iso}_dia_${diaNum}`;
    if (completados[claveExacta]) {
        return completados[claveExacta];
    }

    const claveAlterna = Object.keys(completados).find((k) => k.startsWith(`${iso}_dia_`) && completados[k]);
    return claveAlterna ? completados[claveAlterna] : null;
}

function poblarSelectorDias() {
    selectDiaPrueba.innerHTML = "";
    retosSemanales.forEach((reto, idx) => {
        const option = document.createElement("option");
        option.value = idx;
        const marcaHoy = idx === indiceDiaHoy ? " (Hoy)" : "";
        option.textContent = `Día ${reto.diaNumero} - ${reto.nombreDia}${marcaHoy}`;
        if (idx === indiceRetoSeleccionado) {
            option.selected = true;
        }
        selectDiaPrueba.appendChild(option);
    });
}

function renderizarCalendarioMensual() {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = hoy.getMonth();
    const diaActual = hoy.getDate();

    tituloMesCalendario.textContent = NOMBRES_MESES[mes];
    gridCalendarioDias.innerHTML = "";

    const primerDiaSemana = new Date(anio, mes, 1).getDay(); // 0 = Domingo
    const totalDiasMes = new Date(anio, mes + 1, 0).getDate();

    for (let i = 0; i < primerDiaSemana; i++) {
        const celdaVacia = document.createElement("div");
        celdaVacia.className = "dia-calendario vacio";
        gridCalendarioDias.appendChild(celdaVacia);
    }

    for (let dia = 1; dia <= totalDiasMes; dia++) {
        const fechaCelda = new Date(anio, mes, dia);
        const celda = document.createElement("div");
        celda.className = "dia-calendario";
        celda.textContent = dia;

        if (buscarRegistroCompletadoFecha(fechaCelda)) {
            celda.classList.add("completado");
            celda.title = "Reto diario completado";
        }

        if (dia === diaActual) {
            celda.classList.add("hoy");
            celda.title = "Hoy";
        }

        gridCalendarioDias.appendChild(celda);
    }
}

function renderizarUltimos7Dias() {
    const hoy = new Date();
    listaUltimos7Dias.innerHTML = "";

    const iconoCalendarioSVG = `
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="3" ry="3"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
            <circle cx="8" cy="14" r="1"></circle>
            <circle cx="12" cy="14" r="1"></circle>
            <circle cx="16" cy="14" r="1"></circle>
            <circle cx="8" cy="18" r="1"></circle>
            <circle cx="12" cy="18" r="1"></circle>
            <circle cx="16" cy="18" r="1"></circle>
        </svg>
    `;

    const iconoCheckSVG = `
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    `;

    for (let offset = 0; offset < 7; offset++) {
        const fecha = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - offset);
        const nombreDia = NOMBRES_DIAS_SEMANA[fecha.getDay()];
        const tituloFila = offset === 0 ? `Hoy - ${nombreDia}` : nombreDia;
        const fechaTexto = `${fecha.getDate()} ${NOMBRES_MESES_CORTOS[fecha.getMonth()]} ${fecha.getFullYear()}`;

        const registro = buscarRegistroCompletadoFecha(fecha);
        const estaCompletado = Boolean(registro);

        const fila = document.createElement("div");
        fila.className = "fila-dia-historial";

        let textoEstado = "Pendiente";
        if (estaCompletado) {
            if (typeof registro === "object" && registro.aciertos !== undefined) {
                textoEstado = `Completado - ${registro.aciertos}/${registro.total || 10}`;
            } else {
                textoEstado = "Completado - 10/10";
            }
        }

        fila.innerHTML = `
            <div class="info-dia-izquierda">
                <div class="circulo-estado-dia ${estaCompletado ? "completado" : "pendiente"}">
                    ${estaCompletado ? iconoCheckSVG : iconoCalendarioSVG}
                </div>
                <div class="textos-dia-historial">
                    <span class="nombre-dia-historial">${tituloFila}</span>
                    <span class="fecha-dia-historial">${fechaTexto}</span>
                </div>
            </div>
            <span class="estado-dia-texto ${estaCompletado ? "completado" : "pendiente"}">
                ${textoEstado}
            </span>
        `;

        listaUltimos7Dias.appendChild(fila);
    }
}

function renderizarResumenReto() {
    const reto = retosSemanales[indiceRetoSeleccionado];
    const claveReto = obtenerClaveCompletado(reto);
    const yaCompletado = Boolean(
        usuario.retoDiario &&
        usuario.retoDiario.completados &&
        usuario.retoDiario.completados[claveReto]
    );

    if (window.TipikaRacha) {
        TipikaRacha.renderizarWidgetRacha(usuario);
    }

    const sufijoHoy = indiceRetoSeleccionado === indiceDiaHoy ? " · Hoy" : "";
    etiquetaDia.textContent = `Día ${reto.diaNumero} · ${reto.nombreDia}${sufijoHoy}`;

    if (reto.descripcion.startsWith("Completa ")) {
        descripcionReto.innerHTML = `<strong>Completa</strong> ${reto.descripcion.slice(9)}`;
    } else {
        descripcionReto.textContent = reto.descripcion;
    }

    pillEjercicios.textContent = `${reto.preguntas.length} ejercicios`;
    const minsPill = Math.floor(reto.segundos / 60);
    const segsPill = String(reto.segundos % 60).padStart(2, "0");
    pillTiempo.textContent =
        segsPill === "00"
            ? `${minsPill} ${minsPill === 1 ? "minuto" : "minutos"}`
            : `${minsPill}:${segsPill} min`;
    pillModulos.textContent = reto.etiquetaModulos;

    tituloDesafio.textContent = reto.titulo;
    puntosRecompensa.textContent = `+ ${reto.puntosBono} puntos`;
    textoRachaRecompensa.textContent = "Bono especial por completar el desafío del día";

    if (yaCompletado) {
        bannerCompletado.classList.remove("oculto");
        textoBtnEmpezar.textContent = "Practicar de nuevo";
    } else {
        bannerCompletado.classList.add("oculto");
        textoBtnEmpezar.textContent = "Empezar reto diario";
    }

    renderizarCalendarioMensual();
    renderizarUltimos7Dias();
}

selectDiaPrueba.addEventListener("change", (e) => {
    indiceRetoSeleccionado = Number(e.target.value);
    renderizarResumenReto();
});

function actualizarTextoTemporizador() {
    const mins = String(Math.floor(segundosRestantes / 60)).padStart(2, "0");
    const segs = String(segundosRestantes % 60).padStart(2, "0");
    temporizadorReto.textContent = `⏱ ${mins}:${segs}`;
    temporizadorReto.style.color = segundosRestantes <= 15 ? "#ff5757" : "#5e54eb";
}

function detenerTemporizador() {
    if (intervaloTemporizador) {
        clearInterval(intervaloTemporizador);
        intervaloTemporizador = null;
    }
}

function iniciarTemporizador(segundos) {
    detenerTemporizador();
    segundosRestantes = segundos;
    actualizarTextoTemporizador();

    intervaloTemporizador = setInterval(() => {
        segundosRestantes--;
        actualizarTextoTemporizador();

        if (segundosRestantes <= 0) {
            detenerTemporizador();
            alert("¡Se acabó el tiempo del reto diario! Inténtalo nuevamente.");
            volverAResumen();
        }
    }, 1000);
}

function volverAResumen() {
    detenerTemporizador();
    vistaJuego.classList.add("oculto");
    vistaResumen.classList.remove("oculto");
    renderizarResumenReto();
}

btnSalirReto.addEventListener("click", () => {
    volverAResumen();
});

btnEmpezarReto.addEventListener("click", () => {
    const reto = retosSemanales[indiceRetoSeleccionado];
    indicePregunta = 0;
    aciertosSesion = 0;
    ultimaPosicionCorrecta = -1;
    posicionesSeguidas = 0;

    vistaResumen.classList.add("oculto");
    vistaJuego.classList.remove("oculto");

    iniciarTemporizador(reto.segundos);
    cargarPreguntaReto();
});

function actualizarBarraJuego(respondidas) {
    const reto = retosSemanales[indiceRetoSeleccionado];
    const total = reto.preguntas.length;
    const porcentaje = Math.round((respondidas / total) * 100);

    contadorPregunta.textContent = `Pregunta ${Math.min(indicePregunta + 1, total)} de ${total}`;
    porcentajeReto.textContent = `${porcentaje}%`;
    barraInternaReto.style.width = `${porcentaje}%`;
}

function cargarPreguntaReto() {
    const reto = retosSemanales[indiceRetoSeleccionado];
    const actual = reto.preguntas[indicePregunta];

    respuestaSeleccionada = null;
    btnAceptarReto.disabled = true;
    btnContinuarReto.classList.add("oculto");
    panelResultadoReto.classList.add("oculto");

    badgeModuloPregunta.textContent = actual.etiquetaModulo;
    textoPregunta.textContent = actual.pregunta;
    contenedorOpciones.innerHTML = "";

    const opcionesMezcladas = actual.opciones.map((texto, i) => ({
        texto: texto,
        esCorrecta: i === actual.correcta
    }));

    for (let i = opcionesMezcladas.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [opcionesMezcladas[i], opcionesMezcladas[j]] = [opcionesMezcladas[j], opcionesMezcladas[i]];
    }

    indiceCorrectoActual = opcionesMezcladas.findIndex((op) => op.esCorrecta);

    if (
        opcionesMezcladas.length >= 2 &&
        indiceCorrectoActual === ultimaPosicionCorrecta
    ) {
        posicionesSeguidas++;
        if (posicionesSeguidas > 2) {
            const otroIndice = indiceCorrectoActual === 0 ? 1 : 0;
            [opcionesMezcladas[indiceCorrectoActual], opcionesMezcladas[otroIndice]] =
                [opcionesMezcladas[otroIndice], opcionesMezcladas[indiceCorrectoActual]];
            indiceCorrectoActual = otroIndice;
            posicionesSeguidas = 1;
        }
    } else {
        posicionesSeguidas = 1;
    }

    ultimaPosicionCorrecta = indiceCorrectoActual;

    opcionesMezcladas.forEach((opcion, posicion) => {
        const boton = document.createElement("button");
        boton.textContent = opcion.texto;
        boton.className = "opcion";

        boton.addEventListener("click", () => {
            document.querySelectorAll("#contenedorOpciones .opcion").forEach((o) => {
                o.classList.remove("seleccionada");
            });
            boton.classList.add("seleccionada");
            respuestaSeleccionada = posicion;
            btnAceptarReto.disabled = false;
        });

        contenedorOpciones.appendChild(boton);
    });

    actualizarBarraJuego(indicePregunta);
}

btnAceptarReto.addEventListener("click", () => {
    const reto = retosSemanales[indiceRetoSeleccionado];
    const actual = reto.preguntas[indicePregunta];
    const botones = document.querySelectorAll("#contenedorOpciones .opcion");

    panelResultadoReto.classList.remove("oculto");
    botones.forEach((b) => (b.disabled = true));
    botones[indiceCorrectoActual].classList.add("correcta");

    if (!usuario.estadisticas[actual.modulo]) {
        usuario.estadisticas[actual.modulo] = { aciertos: 0, errores: 0 };
    }

    if (respuestaSeleccionada === indiceCorrectoActual) {
        tituloResultadoReto.textContent = "¡Correcto!";
        panelResultadoReto.className = "panel-resultado correcto";
        aciertosSesion++;
        usuario.estadisticas[actual.modulo].aciertos =
            (usuario.estadisticas[actual.modulo].aciertos || 0) + 1;
        usuario.aciertos = (usuario.aciertos || 0) + 1;
        usuario.puntos = (usuario.puntos || 0) + 10;
    } else {
        tituloResultadoReto.textContent = "Consejo";
        panelResultadoReto.className = "panel-resultado error";
        botones[respuestaSeleccionada].classList.add("incorrecta");
        usuario.estadisticas[actual.modulo].errores =
            (usuario.estadisticas[actual.modulo].errores || 0) + 1;
        usuario.errores = (usuario.errores || 0) + 1;
    }

    explicacionReto.textContent = actual.explicacion;

    guardarUsuario();
    actualizarBarraJuego(indicePregunta + 1);

    btnAceptarReto.disabled = true;
    btnContinuarReto.classList.remove("oculto");
});

btnContinuarReto.addEventListener("click", () => {
    const reto = retosSemanales[indiceRetoSeleccionado];
    indicePregunta++;

    if (indicePregunta >= reto.preguntas.length) {
        detenerTemporizador();

        const fechaHoy = obtenerFechaHoyISO();
        const claveReto = obtenerClaveCompletado(reto);
        const registroPrevio =
            usuario.retoDiario.completados &&
            usuario.retoDiario.completados[claveReto];

        let mensajeFinal = `¡Completaste el ${reto.titulo} con ${aciertosSesion} de ${reto.preguntas.length} aciertos!`;

        if (!registroPrevio) {
            usuario.puntos = (usuario.puntos || 0) + reto.puntosBono;
            usuario.retoDiario.completados[claveReto] = {
                aciertos: aciertosSesion,
                total: reto.preguntas.length,
                fecha: fechaHoy
            };

            mensajeFinal += `\nGanaste +${reto.puntosBono} puntos de bono por completar el reto diario.`;
        } else if (typeof registroPrevio === "object") {
            registroPrevio.aciertos = Math.max(registroPrevio.aciertos || 0, aciertosSesion);
        }

        guardarUsuario();
        alert(mensajeFinal);
        volverAResumen();
        return;
    }

    cargarPreguntaReto();
});

poblarSelectorDias();
renderizarResumenReto();