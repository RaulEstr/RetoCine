// Cojo las funciones de la API que voy a utilizar
import { obtenerUsuarios, obtenerUsuarioPorId } from "./peticiones.js";

// Guardo el panel de login y su contenido
let offcanvas = document.getElementById("offcanvas-panel");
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

        // TODO: añadir los enlaces a las paginas
        switch(user.rol) {
            case "ADMIN":
                let admin = document.createElement("button");
                admin.textContent = "Administrar cine";
                offcanvas.appendChild(admin);
                break;
            case "CLIENTE":
                let hacerseVip = document.createElement("button");
                hacerseVip.textContent = "HACERSE VIP";
                offcanvas.appendChild(hacerseVip);
                break;
            case "VIP":
                let verPromos = document.createElement("verPromos");
                verPromos.textContent = "VER PROMOCIONES";
                offcanvas.appendChild(verPromos);
                break;
        }

        let logout = document.createElement("button");
            logout.classList.add("btn");
            logout.classList.add("btn-primary");
            logout.textContent = "CERRAR SESION";
            logout.addEventListener("click", cerrarSesion);

            offcanvas.appendChild(logout);
    }
    else{
        // Deja el offcanvas como el inicio
        // Tampoco se gestiona el crear usuarios
        offcanvas.innerHTML = contenidoOffCanvas;
        let btnlogin = document.getElementById("btn-login");
        let registro = document.getElementById("btn-registro");
        let email = document.getElementById("email");
        let password = document.getElementById("password");
        

        btnlogin.addEventListener("click", () => {
            iniciarSesion(email.value);
        });
    }
}

// Funcion que cierra la sesion
function cerrarSesion() {
    localStorage.setItem("isLogged", "false");
    actualizarOffCanvas();
}

actualizarOffCanvas();