import { obtenerUsuarios, obtenerUsuarioPorId } from "./peticiones.js";

let btnlogin = document.getElementById("btn-login");
let registro = document.getElementById("btn-registro");
let email = document.getElementById("email");
let password = document.getElementById("password");
let offcanvas = document.getElementById("offcanvas-panel");
let contenidoOffCanvas = offcanvas.innerHTML;


btnlogin.addEventListener("click", () => {
    console.log("AAA")
});

async function iniciarSesion(event) {
    console.log("AAA")
    event.preventDefault();

    let usuarios = await obtenerUsuarios();
    usuarios.forEach(usuario => {
        if(usuario.email == email.value) {
            localStorage.setItem("isLogged", "true");
            localStorage.setItem("userId", usuario.id);
            return;
        }
        else{
            localStorage.setItem("isLogged", "false");
        }
    });

    actualizarOffCanvas();
}

async function actualizarOffCanvas()  {
    if(localStorage.getItem("isLogged") == "true") {
        offcanvas.innerHTML = "";
        let user = await obtenerUsuarioPorId(localStorage.getItem("userId"));
        if(user.rol == "ADMIN") {


        }
        else {

        }

        let logout = document.createElement("button");
            logout.classList.add("btn");
            logout.classList.add("btn-primary");
            logout.textContent = "CERRAR SESION";
            logout.addEventListener("click", cerrarSesion);

            offcanvas.appendChild(logout);
    }
    else{
        offcanvas.innerHTML = contenidoOffCanvas;
    }
}

function cerrarSesion() {
    localStorage.setItem("isLogged", "false");
    actualizarOffCanvas();
}

actualizarOffCanvas();