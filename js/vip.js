import { actualizarUsuarioPorId } from "./peticiones.js";

const btnHacerseVip = document.getElementById("btn-hacerse-vip");
const btnCerrarSesion = document.getElementById("btn-cerrar-sesion");

btnHacerseVip.addEventListener("click", async () => {
    const isLogged = localStorage.getItem("isLogged") === "true";
    const userId = localStorage.getItem("userId");

    if (!isLogged || !userId) {
        window.location.href = "../../index.html";
        return;
    }

    btnHacerseVip.disabled = true;

    try {
        await actualizarUsuarioPorId(userId, { rol: "VIP" });
        window.location.href = "../../index.html";
    } catch (error) {
        console.error("Error al actualizar a VIP:", error);
        btnHacerseVip.disabled = false;
    }
});

btnCerrarSesion.addEventListener("click", () => {
    localStorage.setItem("isLogged", "false");
    localStorage.removeItem("userId");
    window.location.href = "../../index.html";
});
