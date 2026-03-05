// Constante que define el tipo de cambio interno usado para convertir de Quetzales a dolares.
const TIPO_CAMBIO_USD = 7.8;

// Limite practico de asientos que un usuario puede reservar en una sola compra.
const LIMITE_ASIENTOS = 8;

// Arreglo que representa las filas fisicas del cine para construir el mapa visual.
const FILAS_ASIENTOS = ["A", "B", "C", "D", "E", "F", "G", "H"];

// Cantidad de butacas por cada fila del cine.
const ASIENTOS_POR_FILA = 8;

// Formateador de moneda para mostrar precios en Quetzales con formato local.
const FORMATO_QUETZALES = new Intl.NumberFormat("es-GT", {
    style: "currency",
    currency: "GTQ",
    minimumFractionDigits: 2
});

// Formateador de moneda para mostrar precios en dolares con dos decimales.
const FORMATO_DOLARES = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2
});

// Funcion auxiliar que fabrica un poster SVG embebido para no depender de archivos de imagen externos.
function crearPosterSVG(titulo, subtitulo, colorInicio, colorFin) {
    // SVG en texto que combina gradiente, sombras y tipografia para simular un poster.
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 900">
            <defs>
                <linearGradient id="fondo" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="${colorInicio}" />
                    <stop offset="100%" stop-color="${colorFin}" />
                </linearGradient>
            </defs>
            <rect width="600" height="900" fill="url(#fondo)" />
            <circle cx="120" cy="160" r="120" fill="rgba(255,255,255,0.14)" />
            <circle cx="470" cy="240" r="150" fill="rgba(255,255,255,0.12)" />
            <circle cx="310" cy="730" r="190" fill="rgba(0,0,0,0.18)" />
            <text x="52" y="580" fill="white" font-size="92" font-family="Arial" font-weight="700">${titulo}</text>
            <text x="56" y="660" fill="rgba(255,255,255,0.82)" font-size="34" font-family="Arial">${subtitulo}</text>
            <text x="56" y="790" fill="rgba(255,255,255,0.78)" font-size="28" font-family="Arial">Cinema Q Experience</text>
        </svg>
    `;

    // Se convierte el SVG en una data URL para poder usarlo directamente como src de una imagen.
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Catalogo principal de peliculas con nombre, descripcion, horarios, precio y poster.
// IMPORTANTE: en la propiedad "poster" puedes pegar el enlace directo de la imagen de la pelicula.
// Ejemplo real de uso:
// poster: "https://tusitio.com/imagenes/mi-pelicula.jpg"
// Si no tienes una imagen todavia, puedes seguir usando crearPosterSVG(...) como poster temporal.
const peliculas = [
    {
        id: "aurora-final",
        nombre: "Aurora Final",
        descripcion: "Ciencia ficcion sobre una tripulacion que debe reactivar una ciudad orbital antes del amanecer final.",
        horarios: ["13:00", "16:20", "20:00"],
        precioQ: 48,
        // Aqui puedes pegar el enlace directo del poster de esta pelicula.
        poster: crearPosterSVG("Aurora", "Sci-Fi Premiere", "#1d4ed8", "#ec4899")
    },
    {
        id: "codigo-jaguar",
        nombre: "Codigo Jaguar",
        descripcion: "Thriller de accion donde un analista de seguridad descubre una conspiracion en medio de la selva.",
        horarios: ["12:45", "17:10", "21:15"],
        precioQ: 52,
        // Reemplaza esta linea con una URL si ya tienes la imagen real del poster.
        poster: crearPosterSVG("Jaguar", "Action Night", "#f97316", "#7c3aed")
    },
    {
        id: "luna-en-antigua",
        nombre: "Luna en Antigua",
        descripcion: "Drama romantico ambientado en calles coloniales, con una fotografa que regresa para cerrar una vieja historia.",
        horarios: ["14:10", "18:00", "20:45"],
        precioQ: 42,
        poster: crearPosterSVG("Luna", "Romance Story", "#db2777", "#f59e0b")
    },
    {
        id: "ruta-del-volcan",
        nombre: "Ruta del Volcan",
        descripcion: "Aventura familiar animada en la que un grupo de amigos sigue un mapa secreto por las montanas de Guatemala.",
        horarios: ["11:30", "15:00", "19:30"],
        precioQ: 38,
        poster: crearPosterSVG("Volcan", "Family Adventure", "#059669", "#0ea5e9")
    },
    {
        id: "neon-13",
        nombre: "Neon 13",
        descripcion: "Suspenso futurista sobre una hacker que descubre mensajes codificados en la publicidad luminosa de una megaciudad.",
        horarios: ["12:20", "16:50", "21:40"],
        precioQ: 50,
        poster: crearPosterSVG("Neon 13", "Cyber Thriller", "#06b6d4", "#7c3aed")
    },
    {
        id: "cafe-media-noche",
        nombre: "Cafe de Medianoche",
        descripcion: "Drama emotivo donde un pequeno cafe recibe cada noche a personas que necesitan una segunda oportunidad.",
        horarios: ["13:40", "17:30", "20:20"],
        precioQ: 44,
        poster: crearPosterSVG("Cafe", "Midnight Drama", "#92400e", "#ef4444")
    },
    {
        id: "guardianes-del-coral",
        nombre: "Guardianes del Coral",
        descripcion: "Aventura ecologica en la que un equipo de buzos protege un arrecife de una operacion industrial clandestina.",
        horarios: ["11:50", "15:40", "19:10"],
        precioQ: 46,
        poster: crearPosterSVG("Coral", "Ocean Mission", "#0ea5e9", "#14b8a6")
    },
    {
        id: "la-ultima-orbita",
        nombre: "La Ultima Orbita",
        descripcion: "Epic space opera donde una piloto debe completar una maniobra imposible para salvar a miles de colonos.",
        horarios: ["12:10", "18:25", "22:00"],
        precioQ: 55,
        poster: crearPosterSVG("Orbita", "Galactic Epic", "#1e3a8a", "#f43f5e")
    },
    {
        id: "ritmo-salvaje",
        nombre: "Ritmo Salvaje",
        descripcion: "Musical urbano en el que dos crews rivales convierten una competencia callejera en una historia de amistad.",
        horarios: ["14:30", "18:40", "21:00"],
        precioQ: 40,
        poster: crearPosterSVG("Ritmo", "Street Musical", "#f97316", "#ec4899")
    },
    {
        id: "misterio-en-tikal",
        nombre: "Misterio en Tikal",
        descripcion: "Aventura arqueologica con enigmas ancestrales, pasadizos ocultos y una carrera contra el tiempo en plena selva.",
        horarios: ["11:15", "16:10", "20:35"],
        precioQ: 49,
        poster: crearPosterSVG("Tikal", "Ancient Mystery", "#166534", "#ca8a04")
    }
];

// Estado de asientos ya comprados por funcion para simular ocupacion real del cine.
const reservasConfirmadas = {
    "aurora-final_13:00": ["A3", "A4", "B5", "C6"],
    "codigo-jaguar_17:10": ["B2", "B3", "C4", "D4", "E4"],
    "luna-en-antigua_18:00": ["A1", "A2", "D5"],
    "ruta-del-volcan_15:00": ["C1", "C2", "C3", "F6"],
    "neon-13_16:50": ["A5", "A6", "D3"],
    "cafe-media-noche_17:30": ["B1", "B2", "E6"],
    "guardianes-del-coral_19:10": ["C5", "C6", "F2"],
    "la-ultima-orbita_18:25": ["A7", "B7", "C7", "D7"],
    "ritmo-salvaje_18:40": ["D2", "D3", "E2"],
    "misterio-en-tikal_16:10": ["A1", "H8", "G4"]
};

// Variables de estado para la pelicula y horario activos durante la interaccion del usuario.
let peliculaActivaId = peliculas[0].id;
let horarioActivo = peliculas[0].horarios[0];

// Arreglo temporal donde se guardan los asientos aun no pagados pero ya seleccionados.
let asientosSeleccionados = [];

// Objeto que almacena la ultima compra confirmada para mostrarla y exportarla.
let ultimaReserva = null;

// Referencias a nodos del DOM para evitar buscarlos repetidamente.
const elementos = {
    botonTema: document.getElementById("botonTema"),
    tipoCambioInfo: document.getElementById("tipoCambioInfo"),
    listaPeliculas: document.getElementById("listaPeliculas"),
    posterSeleccionado: document.getElementById("posterSeleccionado"),
    tituloSeleccionado: document.getElementById("tituloSeleccionado"),
    descripcionSeleccionada: document.getElementById("descripcionSeleccionada"),
    horariosPeliculas: document.getElementById("horariosPeliculas"),
    precioQuetzales: document.getElementById("precioQuetzales"),
    precioDolares: document.getElementById("precioDolares"),
    mapaAsientos: document.getElementById("mapaAsientos"),
    resumenPelicula: document.getElementById("resumenPelicula"),
    resumenHorario: document.getElementById("resumenHorario"),
    resumenCantidad: document.getElementById("resumenCantidad"),
    listaAsientosSeleccionados: document.getElementById("listaAsientosSeleccionados"),
    totalQuetzales: document.getElementById("totalQuetzales"),
    totalDolares: document.getElementById("totalDolares"),
    formularioPago: document.getElementById("formularioPago"),
    nombreCliente: document.getElementById("nombreCliente"),
    correoCliente: document.getElementById("correoCliente"),
    metodoPago: document.getElementById("metodoPago"),
    numeroTarjeta: document.getElementById("numeroTarjeta"),
    vencimientoTarjeta: document.getElementById("vencimientoTarjeta"),
    codigoSeguridad: document.getElementById("codigoSeguridad"),
    aceptaPago: document.getElementById("aceptaPago"),
    botonCancelar: document.getElementById("botonCancelar"),
    botonPagar: document.getElementById("botonPagar"),
    vistaBoleto: document.getElementById("vistaBoleto"),
    botonPdf: document.getElementById("botonPdf")
};

// Devuelve el objeto completo de la pelicula actualmente seleccionada.
function obtenerPeliculaActiva() {
    return peliculas.find((pelicula) => pelicula.id === peliculaActivaId) || peliculas[0];
}

// Arma una clave unica para identificar una funcion especifica por pelicula y horario.
function obtenerClaveFuncion() {
    return `${peliculaActivaId}_${horarioActivo}`;
}

// Obtiene el arreglo de asientos ya ocupados para la funcion activa.
function obtenerAsientosReservados() {
    return reservasConfirmadas[obtenerClaveFuncion()] || [];
}

// Convierte una cantidad en Quetzales a dolares con el tipo de cambio interno.
function convertirADolares(valorEnQuetzales) {
    return valorEnQuetzales / TIPO_CAMBIO_USD;
}

// Devuelve el texto de Quetzales con formato amigable para la interfaz.
function formatearQuetzales(valor) {
    return FORMATO_QUETZALES.format(valor);
}

// Devuelve el texto de dolares con formato amigable para la interfaz.
function formatearDolares(valor) {
    return FORMATO_DOLARES.format(valor);
}

// Ordena codigos de asientos para mostrarlos siempre en orden natural por fila y numero.
function ordenarAsientos(listaAsientos) {
    return [...listaAsientos].sort((asientoA, asientoB) => {
        const filaA = FILAS_ASIENTOS.indexOf(asientoA.charAt(0));
        const filaB = FILAS_ASIENTOS.indexOf(asientoB.charAt(0));
        const numeroA = Number(asientoA.slice(1));
        const numeroB = Number(asientoB.slice(1));

        // Primero se compara la fila y despues el numero de asiento dentro de esa fila.
        return filaA - filaB || numeroA - numeroB;
    });
}

// Escapa caracteres especiales para prevenir que texto del usuario rompa el HTML generado dinamicamente.
function escaparHtml(texto) {
    return String(texto)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

// Genera un codigo corto de reserva para identificar el ticket y la exportacion PDF.
function generarCodigoReserva() {
    const parteTiempo = Date.now().toString(36).slice(-6).toUpperCase();
    const parteAzar = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `CQ-${parteTiempo}${parteAzar}`;
}

// Carga el tema guardado en el navegador para respetar la ultima preferencia del usuario.
function aplicarTemaGuardado() {
    const temaGuardado = localStorage.getItem("cinema-q-tema") || "light";
    document.documentElement.dataset.theme = temaGuardado;
    actualizarBotonTema(temaGuardado);
}

// Ajusta el texto y estado accesible del boton de tema segun el modo actual.
function actualizarBotonTema(temaActual) {
    const estaOscuro = temaActual === "dark";
    elementos.botonTema.textContent = estaOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
    elementos.botonTema.setAttribute("aria-pressed", String(estaOscuro));
}

// Alterna entre modo claro y oscuro y guarda la seleccion en localStorage.
function alternarTema() {
    const temaActual = document.documentElement.dataset.theme;
    const nuevoTema = temaActual === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nuevoTema;
    localStorage.setItem("cinema-q-tema", nuevoTema);
    actualizarBotonTema(nuevoTema);
}

// Muestra el tipo de cambio interno en la parte superior de la cartelera.
function renderizarTipoCambio() {
    elementos.tipoCambioInfo.textContent = `Cambio interno: ${formatearDolares(1)} = ${formatearQuetzales(TIPO_CAMBIO_USD)}`;
}

// Construye las tarjetas de peliculas para que el usuario pueda cambiar de titulo.
function renderizarPeliculas() {
    elementos.listaPeliculas.innerHTML = peliculas
        .map((pelicula) => {
            const esActiva = pelicula.id === peliculaActivaId;

            // Tarjeta con poster, nombre y precio dual para resumir la pelicula disponible.
            return `
                <button class="tarjeta-pelicula ${esActiva ? "activa" : ""}" type="button" data-pelicula="${pelicula.id}">
                    <img class="poster-mini" src="${pelicula.poster}" alt="Poster de ${escaparHtml(pelicula.nombre)}" loading="lazy">
                    <div>
                        <h3>${escaparHtml(pelicula.nombre)}</h3>
                        <p class="meta-pelicula">${escaparHtml(pelicula.horarios.join(" | "))}</p>
                        <p class="meta-pelicula">${formatearQuetzales(pelicula.precioQ)} por boleto</p>
                        <p class="meta-pelicula">${formatearDolares(convertirADolares(pelicula.precioQ))} por boleto</p>
                    </div>
                </button>
            `;
        })
        .join("");
}

// Actualiza el bloque central con informacion detallada de la pelicula activa.
function renderizarDetallePelicula() {
    const pelicula = obtenerPeliculaActiva();

    // Se cargan los datos basicos del titulo, descripcion, poster y precios unitarios.
    elementos.posterSeleccionado.src = pelicula.poster;
    elementos.posterSeleccionado.alt = `Poster de ${pelicula.nombre}`;
    elementos.tituloSeleccionado.textContent = pelicula.nombre;
    elementos.descripcionSeleccionada.textContent = pelicula.descripcion;
    elementos.precioQuetzales.textContent = formatearQuetzales(pelicula.precioQ);
    elementos.precioDolares.textContent = formatearDolares(convertirADolares(pelicula.precioQ));

    // Despues de cargar la pelicula, se pintan sus horarios para permitir el cambio de funcion.
    renderizarHorarios();
}

// Renderiza los horarios disponibles y marca visualmente el que esta seleccionado.
function renderizarHorarios() {
    const pelicula = obtenerPeliculaActiva();

    elementos.horariosPeliculas.innerHTML = pelicula.horarios
        .map((horario) => `
            <button class="chip-horario ${horario === horarioActivo ? "activo" : ""}" type="button" data-horario="${horario}">
                ${horario}
            </button>
        `)
        .join("");
}

// Dibuja el mapa de asientos mezclando estados disponibles, seleccionados y ocupados.
function renderizarMapaAsientos() {
    const asientosOcupados = new Set(obtenerAsientosReservados());
    const asientosActivos = new Set(asientosSeleccionados);

    // Se limpia el contenedor antes de volver a construir todas las filas.
    elementos.mapaAsientos.innerHTML = "";

    FILAS_ASIENTOS.forEach((fila) => {
        // Cada fila se representa con una etiqueta lateral y ocho botones de asiento.
        const filaContenedor = document.createElement("div");
        filaContenedor.className = "fila-asientos";

        const etiquetaFila = document.createElement("span");
        etiquetaFila.className = "etiqueta-fila";
        etiquetaFila.textContent = fila;
        filaContenedor.appendChild(etiquetaFila);

        for (let numero = 1; numero <= ASIENTOS_POR_FILA; numero += 1) {
            // Codigo unico del asiento usando el formato fila + numero, por ejemplo A1 o C7.
            const codigoAsiento = `${fila}${numero}`;
            const botonAsiento = document.createElement("button");
            botonAsiento.type = "button";
            botonAsiento.className = "asiento";
            botonAsiento.dataset.asiento = codigoAsiento;
            botonAsiento.textContent = String(numero);
            botonAsiento.setAttribute("aria-label", `Asiento ${codigoAsiento}`);

            // Al quinto asiento se le agrega margen para simular el pasillo central del cine.
            if (numero === 5) {
                botonAsiento.classList.add("pasillo");
            }

            // Si el asiento ya fue comprado, se bloquea para impedir una doble reserva.
            if (asientosOcupados.has(codigoAsiento)) {
                botonAsiento.classList.add("ocupado");
                botonAsiento.disabled = true;
            }

            // Si el usuario actual lo eligio pero aun no paga, se marca como seleccionado.
            if (asientosActivos.has(codigoAsiento)) {
                botonAsiento.classList.add("seleccionado");
            }

            filaContenedor.appendChild(botonAsiento);
        }

        elementos.mapaAsientos.appendChild(filaContenedor);
    });
}

// Refresca el resumen de compra segun la pelicula activa y los asientos temporales.
function actualizarResumen() {
    const pelicula = obtenerPeliculaActiva();
    const cantidadBoletos = asientosSeleccionados.length;
    const totalQuetzales = cantidadBoletos * pelicula.precioQ;
    const totalDolares = convertirADolares(totalQuetzales);

    // Se sincroniza el encabezado del resumen con la funcion activa.
    elementos.resumenPelicula.textContent = pelicula.nombre;
    elementos.resumenHorario.textContent = horarioActivo;
    elementos.resumenCantidad.textContent = String(cantidadBoletos);
    elementos.totalQuetzales.textContent = formatearQuetzales(totalQuetzales);
    elementos.totalDolares.textContent = formatearDolares(totalDolares);

    // Si no hay asientos, se muestra un mensaje guia; si si hay, se listan ordenados.
    if (cantidadBoletos === 0) {
        elementos.listaAsientosSeleccionados.innerHTML = "<li>Sin asientos seleccionados.</li>";
    } else {
        elementos.listaAsientosSeleccionados.innerHTML = ordenarAsientos(asientosSeleccionados)
            .map((asiento) => `<li>${asiento}</li>`)
            .join("");
    }

    // Tambien se actualiza el estado de los botones que dependen de la reserva actual.
    actualizarEstadoAcciones();
}

// Ajusta disponibilidad y texto de botones segun si hay seleccion activa o una compra previa.
function actualizarEstadoAcciones() {
    const haySeleccion = asientosSeleccionados.length > 0;
    const hayReservaConfirmada = Boolean(ultimaReserva);

    elementos.botonPagar.disabled = !haySeleccion;
    elementos.botonPdf.disabled = !hayReservaConfirmada;

    // El boton cancelar cambia su mensaje para reflejar exactamente que accion realizara.
    if (haySeleccion) {
        elementos.botonCancelar.disabled = false;
        elementos.botonCancelar.textContent = "Cancelar seleccion";
    } else if (hayReservaConfirmada) {
        elementos.botonCancelar.disabled = false;
        elementos.botonCancelar.textContent = "Cancelar ultima compra";
    } else {
        elementos.botonCancelar.disabled = true;
        elementos.botonCancelar.textContent = "Cancelar reserva";
    }
}

// Pinta el ticket digital con la informacion de la ultima compra confirmada.
function renderizarBoleto() {
    if (!ultimaReserva) {
        elementos.vistaBoleto.className = "vista-boleto vista-boleto-vacia";
        elementos.vistaBoleto.textContent = "Completa la reserva para generar tu boleto.";
        return;
    }

    // Se activa la variante visual del ticket con todos los datos importantes de la reserva.
    elementos.vistaBoleto.className = "vista-boleto";
    elementos.vistaBoleto.innerHTML = `
        <div class="boleto-real">
            <div class="boleto-cabecera">
                <div>
                    <small>Codigo de reserva</small>
                    <h3>${escaparHtml(ultimaReserva.codigo)}</h3>
                    <small>${escaparHtml(ultimaReserva.fecha)}</small>
                </div>
                <img class="boleto-poster" src="${ultimaReserva.poster}" alt="Poster del boleto">
            </div>
            <div class="boleto-datos">
                <div class="boleto-linea">
                    <span>Pelicula</span>
                    <strong>${escaparHtml(ultimaReserva.pelicula)}</strong>
                </div>
                <div class="boleto-linea">
                    <span>Horario</span>
                    <strong>${escaparHtml(ultimaReserva.horario)}</strong>
                </div>
                <div class="boleto-linea">
                    <span>Cliente</span>
                    <strong>${escaparHtml(ultimaReserva.cliente)}</strong>
                </div>
                <div class="boleto-linea">
                    <span>Asientos</span>
                    <strong>${escaparHtml(ultimaReserva.asientos.join(", "))}</strong>
                </div>
                <div class="boleto-linea">
                    <span>Pago</span>
                    <strong>${escaparHtml(ultimaReserva.metodoPago)}</strong>
                </div>
                <div class="boleto-linea boleto-total">
                    <span>Total</span>
                    <strong>${formatearQuetzales(ultimaReserva.totalQ)} / ${formatearDolares(ultimaReserva.totalUsd)}</strong>
                </div>
            </div>
            <small>Presenta este ticket digital o exportalo en PDF para ingresar a la sala.</small>
        </div>
    `;
}

// Lee el formulario de pago y retorna todos sus valores ya limpios.
function obtenerDatosPago() {
    return {
        nombre: elementos.nombreCliente.value.trim(),
        correo: elementos.correoCliente.value.trim(),
        metodo: elementos.metodoPago.value,
        tarjeta: elementos.numeroTarjeta.value.replaceAll(" ", ""),
        vencimiento: elementos.vencimientoTarjeta.value.trim(),
        codigo: elementos.codigoSeguridad.value.trim(),
        acepta: elementos.aceptaPago.checked
    };
}

// Evalua si los datos del formulario y la reserva son suficientes para simular un pago.
function validarPago(datosPago) {
    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datosPago.correo);
    const tarjetaValida = /^\d{13,16}$/.test(datosPago.tarjeta);
    const vencimientoValido = /^(0[1-9]|1[0-2])\/\d{2}$/.test(datosPago.vencimiento);
    const codigoValido = /^\d{3,4}$/.test(datosPago.codigo);

    // Se revisa primero la reserva antes del formulario, porque sin asientos no hay compra.
    if (asientosSeleccionados.length === 0) {
        return "Selecciona al menos un asiento antes de intentar pagar.";
    }

    if (datosPago.nombre.length < 3) {
        return "Escribe un nombre valido para el cliente.";
    }

    if (!correoValido) {
        return "Ingresa un correo electronico valido.";
    }

    if (!datosPago.metodo) {
        return "Selecciona un metodo de pago.";
    }

    if (!tarjetaValida) {
        return "El numero de tarjeta debe tener entre 13 y 16 digitos.";
    }

    if (!vencimientoValido) {
        return "La fecha de vencimiento debe usar el formato MM/AA.";
    }

    if (!codigoValido) {
        return "El codigo de seguridad debe tener 3 o 4 digitos.";
    }

    if (!datosPago.acepta) {
        return "Debes aceptar que el pago es una simulacion educativa.";
    }

    return "";
}

// Muestra una confirmacion con SweetAlert2 antes de cambiar de pelicula o horario y perder seleccion temporal.
async function confirmarCambioDeFuncion() {
    if (asientosSeleccionados.length === 0) {
        return true;
    }

    const respuesta = await Swal.fire({
        icon: "warning",
        title: "Cambiar funcion",
        text: "Perderas los asientos seleccionados si cambias de pelicula u horario.",
        showCancelButton: true,
        confirmButtonText: "Continuar",
        cancelButtonText: "Seguir aqui"
    });

    return respuesta.isConfirmed;
}

// Cambia la pelicula activa y reinicia la seleccion temporal asociada a la funcion anterior.
async function cambiarPelicula(nuevaPeliculaId) {
    if (nuevaPeliculaId === peliculaActivaId) {
        return;
    }

    const puedeCambiar = await confirmarCambioDeFuncion();
    if (!puedeCambiar) {
        return;
    }

    // Al cambiar de pelicula se reinicia tambien el horario al primero disponible.
    const nuevaPelicula = peliculas.find((pelicula) => pelicula.id === nuevaPeliculaId);
    peliculaActivaId = nuevaPeliculaId;
    horarioActivo = nuevaPelicula ? nuevaPelicula.horarios[0] : horarioActivo;
    asientosSeleccionados = [];

    renderizarPeliculas();
    renderizarDetallePelicula();
    renderizarMapaAsientos();
    actualizarResumen();
}

// Cambia el horario activo dentro de la misma pelicula y limpia seleccion temporal previa.
async function cambiarHorario(nuevoHorario) {
    if (nuevoHorario === horarioActivo) {
        return;
    }

    const puedeCambiar = await confirmarCambioDeFuncion();
    if (!puedeCambiar) {
        return;
    }

    horarioActivo = nuevoHorario;
    asientosSeleccionados = [];
    renderizarHorarios();
    renderizarMapaAsientos();
    actualizarResumen();
}

// Agrega o quita un asiento temporalmente del carrito de reserva actual.
function alternarAsiento(codigoAsiento) {
    const yaEstaSeleccionado = asientosSeleccionados.includes(codigoAsiento);

    // Si ya estaba seleccionado, se remueve; si no estaba, se intenta agregar.
    if (yaEstaSeleccionado) {
        asientosSeleccionados = asientosSeleccionados.filter((asiento) => asiento !== codigoAsiento);
    } else {
        if (asientosSeleccionados.length >= LIMITE_ASIENTOS) {
            Swal.fire({
                icon: "info",
                title: "Limite alcanzado",
                text: `Solo puedes seleccionar hasta ${LIMITE_ASIENTOS} asientos por compra.`
            });
            return;
        }

        asientosSeleccionados = ordenarAsientos([...asientosSeleccionados, codigoAsiento]);
    }

    // Cada cambio de asiento obliga a refrescar mapa, resumen y botones.
    renderizarMapaAsientos();
    actualizarResumen();
}

// Procesa la simulacion de pago, confirma asientos y crea el ticket digital.
async function procesarPago() {
    const datosPago = obtenerDatosPago();
    const mensajeError = validarPago(datosPago);

    if (mensajeError) {
        await Swal.fire({
            icon: "warning",
            title: "Formulario incompleto",
            text: mensajeError
        });
        return;
    }
    
    const pelicula = obtenerPeliculaActiva();
    const totalQ = pelicula.precioQ * asientosSeleccionados.length;
    const totalUsd = convertirADolares(totalQ);

    // Resumen previo para que el usuario confirme los detalles antes del pago simulado.
    const confirmacion = await Swal.fire({
        icon: "question",
        title: "Confirmar pago",
        html: `
            <div style="text-align:left; line-height:1.7;">
                <strong>Pelicula:</strong> ${escaparHtml(pelicula.nombre)}<br>
                <strong>Horario:</strong> ${escaparHtml(horarioActivo)}<br>
                <strong>Asientos:</strong> ${escaparHtml(asientosSeleccionados.join(", "))}<br>
                <strong>Total:</strong> ${formatearQuetzales(totalQ)} / ${formatearDolares(totalUsd)}
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: "Pagar ahora",
        cancelButtonText: "Volver"
    });

    if (!confirmacion.isConfirmed) {
        return;
    }

    const claveFuncion = obtenerClaveFuncion();
    const ocupadosActuales = reservasConfirmadas[claveFuncion] || [];
    const hayConflicto = asientosSeleccionados.some((asiento) => ocupadosActuales.includes(asiento));

    // Esta validacion evita confirmar dos veces el mismo asiento si el estado cambio inesperadamente.
    if (hayConflicto) {
        await Swal.fire({
            icon: "error",
            title: "Asientos no disponibles",
            text: "Uno o mas asientos fueron ocupados. Revisa el mapa y selecciona de nuevo."
        });

        asientosSeleccionados = [];
        renderizarMapaAsientos();
        actualizarResumen();
        return;
    }

    // Los asientos temporales pasan a ser parte de las reservas definitivas de esa funcion.
    reservasConfirmadas[claveFuncion] = ordenarAsientos([...ocupadosActuales, ...asientosSeleccionados]);

    // Se construye el objeto de la compra para mostrar el boleto y exportarlo luego a PDF.
    ultimaReserva = {
        codigo: generarCodigoReserva(),
        peliculaId: pelicula.id,
        pelicula: pelicula.nombre,
        horario: horarioActivo,
        asientos: [...asientosSeleccionados],
        cliente: datosPago.nombre,
        correo: datosPago.correo,
        metodoPago: datosPago.metodo,
        totalQ,
        totalUsd,
        fecha: new Date().toLocaleString("es-GT", {
            dateStyle: "medium",
            timeStyle: "short"
        }),
        poster: pelicula.poster
    };

    // Se limpia la seleccion temporal porque ya fue comprada, y tambien el formulario demo.
    asientosSeleccionados = [];
    elementos.formularioPago.reset();

    renderizarMapaAsientos();
    actualizarResumen();
    renderizarBoleto();

    // Al finalizar el pago se ofrece la opcion inmediata de generar el PDF del ticket.
    const resultadoFinal = await Swal.fire({
        icon: "success",
        title: "Pago aprobado",
        text: `Reserva confirmada con codigo ${ultimaReserva.codigo}.`,
        showDenyButton: true,
        confirmButtonText: "Cerrar",
        denyButtonText: "Generar PDF"
    });

    if (resultadoFinal.isDenied) {
        generarPDF();
    }
}

// Cancela una seleccion temporal o, si no existe, libera la ultima compra confirmada.
async function cancelarReserva() {
    if (asientosSeleccionados.length > 0) {
        const confirmacionSeleccion = await Swal.fire({
            icon: "warning",
            title: "Cancelar seleccion",
            text: "Se quitaran los asientos elegidos antes del pago.",
            showCancelButton: true,
            confirmButtonText: "Si, cancelar",
            cancelButtonText: "No"
        });

        if (!confirmacionSeleccion.isConfirmed) {
            return;
        }

        asientosSeleccionados = [];
        renderizarMapaAsientos();
        actualizarResumen();

        await Swal.fire({
            icon: "success",
            title: "Seleccion limpiada",
            text: "Los asientos volvieron a estar disponibles para elegir."
        });

        return;
    }

    if (!ultimaReserva) {
        await Swal.fire({
            icon: "info",
            title: "Nada que cancelar",
            text: "No existe una reserva activa para cancelar."
        });
        return;
    }

    const confirmacionCompra = await Swal.fire({
        icon: "warning",
        title: "Cancelar ultima compra",
        text: `Se liberaran los asientos ${ultimaReserva.asientos.join(", ")} de ${ultimaReserva.pelicula}.`,
        showCancelButton: true,
        confirmButtonText: "Liberar asientos",
        cancelButtonText: "Conservar compra"
    });

    if (!confirmacionCompra.isConfirmed) {
        return;
    }

    const claveReserva = `${ultimaReserva.peliculaId}_${ultimaReserva.horario}`;
    const asientosOcupados = reservasConfirmadas[claveReserva] || [];
    reservasConfirmadas[claveReserva] = asientosOcupados.filter(
        (asiento) => !ultimaReserva.asientos.includes(asiento)
    );

    // Si ya no quedan asientos reservados en esa funcion, se elimina la clave para mantener limpio el estado.
    if (reservasConfirmadas[claveReserva].length === 0) {
        delete reservasConfirmadas[claveReserva];
    }

    const estabaEnLaFuncionActiva = claveReserva === obtenerClaveFuncion();
    ultimaReserva = null;

    if (estabaEnLaFuncionActiva) {
        renderizarMapaAsientos();
    }

    renderizarBoleto();
    actualizarResumen();

    await Swal.fire({
        icon: "success",
        title: "Reserva cancelada",
        text: "La ultima compra fue anulada y los asientos quedaron libres."
    });
}

// Construye y descarga un PDF simple con la informacion del ticket confirmado.
function generarPDF() {
    if (!ultimaReserva) {
        Swal.fire({
            icon: "info",
            title: "Sin boleto",
            text: "Primero debes confirmar una reserva para generar el PDF."
        });
        return;
    }

    // Se extrae la clase jsPDF que la libreria expone en el objeto global window.
    const { jsPDF } = window.jspdf;
    const documento = new jsPDF();

    // Franja superior del documento para simular un encabezado institucional del cine.
    documento.setFillColor(20, 33, 61);
    documento.roundedRect(14, 12, 182, 28, 8, 8, "F");
    documento.setTextColor(255, 255, 255);
    documento.setFontSize(25);
    documento.text("Cinema Q", 22, 28);
    documento.setFontSize(11);
    documento.text(`Codigo: ${ultimaReserva.codigo}`, 22, 36);

    // Seccion central con los datos de la funcion y del cliente.
    documento.setTextColor(20, 33, 61);
    documento.setFontSize(16);
    documento.text("Boleto digital", 20, 56);
    documento.setDrawColor(255, 123, 84);
    documento.setLineWidth(0.8);
    documento.line(20, 60, 190, 60);

    documento.setFontSize(12);
    documento.text(`Pelicula: ${ultimaReserva.pelicula}`, 20, 74);
    documento.text(`Horario: ${ultimaReserva.horario}`, 20, 84);
    documento.text(`Cliente: ${ultimaReserva.cliente}`, 20, 94);
    documento.text(`Correo: ${ultimaReserva.correo}`, 20, 104);
    documento.text(`Asientos: ${ultimaReserva.asientos.join(", ")}`, 20, 114);
    documento.text(`Metodo de pago: ${ultimaReserva.metodoPago}`, 20, 124);
    documento.text(`Fecha: ${ultimaReserva.fecha}`, 20, 134);

    // Caja destacada para los montos finales en ambas monedas.
    documento.setFillColor(255, 244, 238);
    documento.roundedRect(20, 146, 170, 28, 6, 6, "F");
    documento.setFontSize(14);
    documento.text(`Total en Quetzales: ${formatearQuetzales(ultimaReserva.totalQ)}`, 28, 160);
    documento.text(`Total en Dolares: ${formatearDolares(ultimaReserva.totalUsd)}`, 28, 169);

    // Nota inferior para indicar que el ticket puede presentarse en digital o impreso.
    documento.setFontSize(11);
    documento.setTextColor(81, 96, 125);
    documento.text("Presenta este boleto en el acceso de la sala.", 20, 192);
    documento.text("Documento generado automaticamente por la demo de reserva.", 20, 200);

    // Nombre del archivo usando el codigo de la reserva para reconocerlo facilmente.
    documento.save(`boleto-${ultimaReserva.codigo}.pdf`);
}

// Da formato al numero de tarjeta insertando un espacio cada cuatro digitos.
function formatearNumeroTarjeta() {
    const soloDigitos = elementos.numeroTarjeta.value.replace(/\D/g, "").slice(0, 16);
    const bloques = soloDigitos.match(/.{1,4}/g) || [];
    elementos.numeroTarjeta.value = bloques.join(" ");
}

// Fuerza el formato MM/AA para la fecha de vencimiento de la tarjeta.
function formatearVencimiento() {
    const soloDigitos = elementos.vencimientoTarjeta.value.replace(/\D/g, "").slice(0, 4);

    // Si hay mas de dos digitos se inserta automaticamente la barra separadora.
    if (soloDigitos.length <= 2) {
        elementos.vencimientoTarjeta.value = soloDigitos;
        return;
    }

    elementos.vencimientoTarjeta.value = `${soloDigitos.slice(0, 2)}/${soloDigitos.slice(2)}`;
}

// Limita el codigo de seguridad a digitos y un maximo de cuatro caracteres.
function formatearCodigoSeguridad() {
    elementos.codigoSeguridad.value = elementos.codigoSeguridad.value.replace(/\D/g, "").slice(0, 4);
}

// Centraliza todos los eventos para mantener ordenada la inicializacion de la pagina.
function vincularEventos() {
    elementos.botonTema.addEventListener("click", alternarTema);

    // Delegacion de eventos para peliculas y horarios, evitando un listener individual por boton.
    elementos.listaPeliculas.addEventListener("click", async (evento) => {
        const tarjeta = evento.target.closest("[data-pelicula]");

        if (!tarjeta) {
            return;
        }

        await cambiarPelicula(tarjeta.dataset.pelicula);
    });

    elementos.horariosPeliculas.addEventListener("click", async (evento) => {
        const chip = evento.target.closest("[data-horario]");

        if (!chip) {
            return;
        }

        await cambiarHorario(chip.dataset.horario);
    });

    elementos.mapaAsientos.addEventListener("click", (evento) => {
        const asiento = evento.target.closest("[data-asiento]");

        if (!asiento || asiento.disabled) {
            return;
        }

        alternarAsiento(asiento.dataset.asiento);
    });

    // Eventos de la mini pasarela para mantener formato y validar mejor la entrada del usuario.
    elementos.numeroTarjeta.addEventListener("input", formatearNumeroTarjeta);
    elementos.vencimientoTarjeta.addEventListener("input", formatearVencimiento);
    elementos.codigoSeguridad.addEventListener("input", formatearCodigoSeguridad);
    elementos.botonPagar.addEventListener("click", procesarPago);
    elementos.botonCancelar.addEventListener("click", cancelarReserva);
    elementos.botonPdf.addEventListener("click", generarPDF);
}

// Inicializa toda la aplicacion una vez que el archivo se carga en el navegador.
function inicializarAplicacion() {
    aplicarTemaGuardado();
    renderizarTipoCambio();
    renderizarPeliculas();
    renderizarDetallePelicula();
    renderizarMapaAsientos();
    actualizarResumen();
    renderizarBoleto();
    vincularEventos();
}

// Punto de entrada de la interfaz: se lanza la inicializacion cuando el DOM ya esta listo.
document.addEventListener("DOMContentLoaded", inicializarAplicacion);
