// Cojo las funciones de la API que voy a utilizar
import { obtenerUsuarios, obtenerUsuarioPorId } from "./peticiones.js";

// Guardo el panel de login y su contenido
let offcanvas = document.getElementById("offcanvas-panel");
let offcanvasLabel = document.getElementById("offcanvasLabel");
let contenidoOffCanvas = offcanvas.innerHTML;
let toastLogin = document.getElementById("toast-login");
let toastLoginTexto = document.getElementById("toast-login-texto");

// Funcion que comprueba que el email introducido existe en la bbdd
// (No se gestiona la contraseña)
async function iniciarSesion(email) {
    let btnLogin = document.getElementById("btn-login");
    if (btnLogin != null && btnLogin.disabled == true) {
        return;
    }

    let emailLimpio = email.trim().toLowerCase();

    if (emailLimpio == "") {
        toastLoginTexto.textContent = "Introduce un email.";
        let toast = bootstrap.Toast.getOrCreateInstance(toastLogin);
        toast.show();
        return;
    }

    if (btnLogin != null) {
        btnLogin.disabled = true;
    }

    try {
        let usuarios = await obtenerUsuarios();
        let encontrado = false;

        usuarios.forEach(usuario => {
            if(usuario.email.toLowerCase() == emailLimpio) {
                localStorage.setItem("isLogged", "true");
                localStorage.setItem("userId", usuario.id);
                encontrado = true;
            }
        });

        if (encontrado == true) {
            await actualizarOffCanvas();
        } else {
            toastLoginTexto.textContent = "No existe ningún usuario con ese email.";
            let toast = bootstrap.Toast.getOrCreateInstance(toastLogin);
            toast.show();
        }
    } catch (error) {
        console.error("Error al iniciar sesión:", error);
    }

    if (btnLogin != null) {
        btnLogin.disabled = false;
    }
}

// Funcion que actualiza el offcanvas en funcion de is se esta logueado y con que tipo
// de usuario se esta logeado
async function actualizarOffCanvas()  {
    if(localStorage.getItem("isLogged") == "true" && localStorage.getItem("userId") != null && localStorage.getItem("userId") != "") {
        let user;
        try {
            user = await obtenerUsuarioPorId(localStorage.getItem("userId"));
        } catch (error) {
            console.log("Error al obtener el usuario:", error);
            return;
        }

        offcanvas.innerHTML = "";
        offcanvasLabel.textContent = user.nombre + " " + user.apellidos;

        let divBotones = document.createElement("div");
        divBotones.classList.add("d-grid");
        divBotones.classList.add("gap-2");

        switch(user.rol) {
            case "ADMIN":
                let admin = document.createElement("button");
                admin.classList.add("btn");
                admin.classList.add("btn-primary");
                admin.textContent = "ADMINISTRAR CINE";

                admin.addEventListener("click", () => {
                    window.location.href = "paginas/admin/Despliegue_Admin.html";
                });

                divBotones.appendChild(admin);
                break;
            case "CLIENTE":
                let hacerseVip = document.createElement("button");
                hacerseVip.classList.add("btn");
                hacerseVip.classList.add("btn-primary");
                hacerseVip.textContent = "HACERSE VIP";

                hacerseVip.addEventListener("click", () => {
                    window.location.href = "paginas/cliente/vip.html";
                });

                divBotones.appendChild(hacerseVip);
                break;
            case "VIP":
                let verPromos = document.createElement("button");
                verPromos.classList.add("btn");
                verPromos.classList.add("btn-primary");
                verPromos.textContent = "VER PROMOCIONES";

                verPromos.addEventListener("click", () => {
                    window.location.href = "paginas/cliente/promos.html";
                });

                divBotones.appendChild(verPromos);
                break;
        }

        let logout = document.createElement("button");
        logout.classList.add("btn");
        logout.classList.add("btn-primary");
        logout.textContent = "CERRAR SESIÓN";
        logout.addEventListener("click", cerrarSesion);

        divBotones.appendChild(logout);
        offcanvas.appendChild(divBotones);
    }
    else{
        // Deja el offcanvas como el inicio
        // Tampoco se gestiona el crear usuarios
        offcanvas.innerHTML = contenidoOffCanvas;
        let formLogin = document.getElementById("form-login");
        let email = document.getElementById("email");
        offcanvasLabel.textContent = "Login";

        formLogin.addEventListener("submit", (event) => {
            event.preventDefault();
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