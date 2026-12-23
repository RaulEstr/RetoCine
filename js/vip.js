// Cojo solo las funciones que voy a utilizar
import { actualizarUsuarioPorId, obtenerUsuarioPorId } from "./peticiones.js";

// Referencias a los elementos de la pagina
let btnHacerseVip = document.getElementById("btn-hacerse-vip");
let btnCerrarSesion = document.getElementById("btn-cerrar-sesion");
let toastError = document.getElementById("toast-error");

// Funcion que comprueba que solo esten accediendo los uusarios no-vips
// Por si el usuario entra por url directamente, si es el admin va a index y si es uno ya vip va a las promos
async function comprobarAcceso() {
    let userId = comprobarLocalStorage();
    if (userId == null) {
        return;
    }

    try {
        let user = await obtenerUsuarioPorId(userId);

        if (user.rol == "VIP") {
            window.location.href = "promos.html";
            return;
        }

        if (user.rol != "CLIENTE") {
            window.location.href = "../../index.html";
            return;
        }

        btnHacerseVip.disabled = false;
    } catch (error) {
        console.error("Error al comprobar el usuario:", error);
        let toast = bootstrap.Toast.getOrCreateInstance(toastError);
        toast.show();
    }
}

// Boton que actualiza en la api el estado de vip del usuario
btnHacerseVip.addEventListener("click", async () => {
    let userId = comprobarLocalStorage();
    if (userId == null) {
        return;
    }

    // Deshabilito el boton porque hice dobleclick sin querer y me dio un error
    btnHacerseVip.disabled = true;

    try {
        await actualizarUsuarioPorId(userId, { rol: "VIP" });
        window.location.href = "../../index.html";
    } catch (error) {
        console.error("Error al actualizar a VIP:", error);
        let toast = bootstrap.Toast.getOrCreateInstance(toastError);
        toast.show();
        btnHacerseVip.disabled = false;
    }
});

// Funcion que comprueba el localStorage para ver si esta la sesion iniciada
function comprobarLocalStorage() {
    let isLogged = localStorage.getItem("isLogged") == "true";
    let userId = localStorage.getItem("userId");

    if (!isLogged || userId == null || userId == "") {
        window.location.href = "../../index.html";
        return null;
    }

    return userId;
}

// Boton de cerrar sesion que vuelve a index con la sesion cerrada
btnCerrarSesion.addEventListener("click", () => {
    localStorage.setItem("isLogged", "false");
    localStorage.removeItem("userId");
    window.location.href = "../../index.html";
});

comprobarAcceso();
