//consigo el boton logOut
const botonLogOut = document.getElementById("logOut")
//añado el evento al boton
botonLogOut.addEventListener("click",cerrarSesion);
//evento para cerrar la sesion del administrador
function cerrarSesion() {
    
    localStorage.setItem("isLogged", "false");
    localStorage.removeItem("userId");
    window.location.href = "../../index.html";

}



