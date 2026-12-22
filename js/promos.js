import { obtenerUsuarioPorId } from "./peticiones.js";

// Array local de promociones (no existe endpoint en la API)
const promociones = [
    {
        id: 1,
        titulo: "Miércoles 2x1 en Entradas",
        descripcion: "Compra una entrada VIP cualquier miércoles y llévate la segunda totalmente gratis para la misma sesión.",
        descuento: "2x1",
        codigo: "VIP2X1MIE",
        validez: "Válido todos los miércoles",
        categoria: "Entradas",
        icono: "bi-ticket-perforated"
    },
    {
        id: 2,
        titulo: "Menú Palomitas + Bebida",
        descripcion: "Disfruta de un 40% de descuento en el combo grande de palomitas recién hechas y bebida a elegir.",
        descuento: "-40%",
        codigo: "COMBOVIP40",
        validez: "Válido de lunes a domingo",
        categoria: "Comida",
        icono: "bi-cup-straw"
    },
    {
        id: 3,
        titulo: "Estrenos con Descuento",
        descripcion: "Ahorra un 30% en tus entradas durante el fin de semana de estreno en todas las salas.",
        descuento: "-30%",
        codigo: "ESTRENO30",
        validez: "Primera semana de estreno",
        categoria: "Entradas",
        icono: "bi-film"
    },
    {
        id: 4,
        titulo: "Entrada Gratis por tu Cumpleaños",
        descripcion: "Celebra tu cumpleaños con nosotros: entrada gratuita para cualquier película durante la semana de tu cumpleaños.",
        descuento: "GRATIS",
        codigo: "CUMPLEVIP",
        validez: "Una vez al año",
        categoria: "Eventos",
        icono: "bi-gift"
    },
    {
        id: 5,
        titulo: "Sesiones Matinales a Mitad de Precio",
        descripcion: "Todas las sesiones anteriores a las 14:00 al 50% de descuento para socios VIP.",
        descuento: "-50%",
        codigo: "MATINAL50",
        validez: "Sábados y domingos hasta las 14:00",
        categoria: "Entradas",
        icono: "bi-sun"
    },
    {
        id: 6,
        titulo: "Preestrenos Exclusivos",
        descripcion: "Acceso prioritario a pases privados y preestrenos antes de su llegada oficial a cartelera.",
        descuento: "EXCLUSIVO",
        codigo: "PREESTRENOVIP",
        validez: "Según calendario de estrenos",
        categoria: "Eventos",
        icono: "bi-star-fill"
    }
];

const contenedorPromos = document.getElementById("contenedor-promos");
const avisoUsuario = document.getElementById("aviso-usuario");
const botonesFiltro = document.querySelectorAll("#filtros-promos button");

let categoriaActiva = "Todas";

// Comprueba el estado del usuario logueado para mostrar un mensaje informativo
async function comprobarUsuario() {
    const isLogged = localStorage.getItem("isLogged") === "true";
    const userId = localStorage.getItem("userId");

    if (!isLogged || !userId) {
        avisoUsuario.innerHTML = `
            <div class="card p-3 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2">
                <div>
                    <strong>¿Aún no has iniciado sesión?</strong> Inicia sesión con una cuenta VIP o hazte socio para aplicar estos códigos.
                </div>
                <a href="vip.html" class="btn btn-primary btn-sm">Hazte VIP</a>
            </div>
        `;
        return;
    }

    try {
        const usuario = await obtenerUsuarioPorId(userId);

        if (usuario.rol === "VIP") {
            const cardAviso = document.createElement("div");
            cardAviso.classList.add("card", "p-3");
            const span = document.createElement("span");
            const icono = document.createElement("i");
            icono.classList.add("bi", "bi-patch-check-fill", "me-2");
            const nombre = document.createElement("strong");
            nombre.textContent = `${usuario.nombre} ${usuario.apellidos}`;

            span.append(icono, "Hola, ", nombre, ". Tus ventajas VIP están activas: copia cualquier código y úsalo en tu compra.");
            cardAviso.appendChild(span);
            avisoUsuario.replaceChildren(cardAviso);
        } else {
            avisoUsuario.innerHTML = `
                <div class="card p-3 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2">
                    <div>
                        <strong>Tu cuenta actual no es VIP.</strong> Pásate al plan VIP para poder canjear estas ofertas exclusivas.
                    </div>
                    <a href="vip.html" class="btn btn-primary btn-sm">Hacerme VIP</a>
                </div>
            `;
        }
    } catch (error) {
        console.error("Error al comprobar el usuario:", error);
    }
}

// Dibuja las tarjetas de promociones filtradas por categoría
function renderizarPromos() {
    contenedorPromos.innerHTML = "";

    const filtradas = categoriaActiva === "Todas"
        ? promociones
        : promociones.filter(promo => promo.categoria === categoriaActiva);

    if (filtradas.length === 0) {
        const vacio = document.createElement("div");
        vacio.classList.add("col-12");
        vacio.innerHTML = `<div class="card p-4 text-center">No hay promociones disponibles en esta categoría.</div>`;
        contenedorPromos.appendChild(vacio);
        return;
    }

    filtradas.forEach(promo => {
        const col = document.createElement("div");
        col.classList.add("col");

        const card = document.createElement("div");
        card.classList.add("card", "h-100", "p-3", "d-flex", "flex-column", "justify-content-between");

        card.innerHTML = `
            <div>
                <div class="d-flex justify-content-between align-items-start mb-3">
                    <span class="fs-2"><i class="bi ${promo.icono}"></i></span>
                    <span class="badge bg-primary fs-6">${promo.descuento}</span>
                </div>
                <h2 class="h5 card-title">${promo.titulo}</h2>
                <p class="card-text mb-3">${promo.descripcion}</p>
            </div>
            <div>
                <p class="small mb-2"><i class="bi bi-calendar-event me-1"></i>${promo.validez}</p>
                <div class="d-flex align-items-center justify-content-between gap-2 pt-2 border-top border-dark">
                    <code class="fw-bold fs-6 text-dark">${promo.codigo}</code>
                    <button type="button" class="btn btn-primary btn-sm btn-copiar" data-codigo="${promo.codigo}">
                        <i class="bi bi-clipboard me-1"></i>Copiar
                    </button>
                </div>
            </div>
        `;

        const btnCopiar = card.querySelector(".btn-copiar");
        btnCopiar.addEventListener("click", async () => {
            try {
                if (navigator.clipboard) {
                    await navigator.clipboard.writeText(promo.codigo);
                }
            } catch (error) {
                console.warn("No se pudo copiar al portapapeles:", error);
            }

            btnCopiar.innerHTML = `<i class="bi bi-check2 me-1"></i>Copiado`;
            btnCopiar.disabled = true;

            setTimeout(() => {
                btnCopiar.innerHTML = `<i class="bi bi-clipboard me-1"></i>Copiar`;
                btnCopiar.disabled = false;
            }, 1800);
        });

        col.appendChild(card);
        contenedorPromos.appendChild(col);
    });
}

// Eventos de los botones de categoría
botonesFiltro.forEach(boton => {
    boton.addEventListener("click", () => {
        categoriaActiva = boton.dataset.categoria;

        botonesFiltro.forEach(b => {
            b.classList.remove("btn-primary");
            b.classList.add("btn-outline-primary");
        });
        boton.classList.remove("btn-outline-primary");
        boton.classList.add("btn-primary");

        renderizarPromos();
    });
});

comprobarUsuario();
renderizarPromos();
