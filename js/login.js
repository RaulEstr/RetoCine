// Cojo las funciones de la API que voy a utilizar
import { obtenerUsuarios, obtenerUsuarioPorId } from "./peticiones.js";

// Guardo el panel de login y su contenido
let offcanvas = document.getElementById("offcanvas-panel");
let offcanvasLabel = document.getElementById("offcanvasLabel");
let contenidoOffCanvas = offcanvas.innerHTML;

// Funcion que comprueba que el email introducido existe en la bbdd
// (No se gestiona la contraseña)
async function iniciarSesion(email) {
    let usuarios = await obtenerUsuarios();
    usuarios.forEach(usuario => {
        if(usuario.email == email) {
            localStorage.setItem("isLogged", "true");
            localStorage.setItem("userId", usuario.id);
        }
    });

    actualizarOffCanvas();
}

// Funcion que actualiza el offcanvas en funcion de is se esta logueado y con que tipo
// de usuario se esta logeado
async function actualizarOffCanvas()  {
    if(localStorage.getItem("isLogged") == "true") {
        offcanvas.innerHTML = "";
        let user = await obtenerUsuarioPorId(localStorage.getItem("userId"));
        offcanvasLabel.textContent = user.nombre + " " + user.apellidos;

        switch(user.rol) {
            case "ADMIN":
                let admin = document.createElement("button");
                admin.classList.add("btn");
                admin.classList.add("btn-primary");
                admin.textContent = "ADMINISTRAR CINE";

                admin.addEventListener("click", () => {
                    window.location.href = "paginas/admin/Despliegue_Admin.html";
                });

                offcanvas.appendChild(admin);
                break;
            case "CLIENTE":
                let hacerseVip = document.createElement("button");
                hacerseVip.classList.add("btn");
                hacerseVip.classList.add("btn-primary");
                hacerseVip.textContent = "HACERSE VIP";

                hacerseVip.addEventListener("click", () => {
                    window.location.href = "paginas/cliente/vip.html";
                })

                offcanvas.appendChild(hacerseVip);
                break;
            case "VIP":
                let verPromos = document.createElement("verPromos");
                verPromos.classList.add("btn");
                verPromos.classList.add("btn-primary");
                verPromos.textContent = "VER PROMOCIONES";

                verPromos.addEventListener("click", () => {
                    window.location.href = "paginas/cliente/promos.html";
                })

                offcanvas.appendChild(verPromos);
                break;
        }

        let br = document.createElement("br");
        offcanvas.appendChild(br);

        let logout = document.createElement("button");
            logout.classList.add("btn");
            logout.classList.add("btn-primary");
            logout.classList.add("m-2")
            logout.textContent = "CERRAR SESION";
            logout.addEventListener("click", cerrarSesion);

            offcanvas.appendChild(logout);
    }
    else{
        // Deja el offcanvas como el inicio
        // Tampoco se gestiona el crear usuarios
        offcanvas.innerHTML = contenidoOffCanvas;
        let btnlogin = document.getElementById("btn-login");
        let email = document.getElementById("email");
        offcanvasLabel.textContent = "Login";

        btnlogin.addEventListener("click", () => {
            iniciarSesion(email.value);
        });
    }
}

// Funcion que cierra la sesion
function cerrarSesion() {
    localStorage.setItem("isLogged", "false");
    localStorage.removeItem("userId");
    actualizarOffCanvas();
}

actualizarOffCanvas();