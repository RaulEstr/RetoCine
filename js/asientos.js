//1.Necesito tres datos de localstorage
const cantidadEntradas= localStorage.getItem("cantidad-entradas");
const sesionActual = localStorage.getItem("idsesion");
const idUsuario = localStorage.getItem("userId");

//1.1 Variables que se rellenan con lo que responde la API
let precio = 0
let sala = 0
let asientosSala = []
const asientosOcupados = []

//1.2 Contador y elementos del HTML
let seleccionados = 0 //cuantos asientos lleva elegidos
const textoSeleccionados = document.getElementById("asientos-seleccionados")
const textoRestantes = document.getElementById("asientos-restantes")
const btnConfirmar = document.getElementById("confirmar")

textoRestantes.textContent = cantidadEntradas //al empezar le quedan todos por elegir


//2.Necesito pedirle 4 cosas a la API

//2.1 En que sala estoy y el precio y se lo pido a la sesionActual
fetch("https://backend-despliegue-atum.onrender.com/api/sesiones/" + sesionActual + "/", {
})
  .then((res) => {
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    return res.json();
  })
  .then((data) => {
    precio = Number(data.precio_base)
    sala = data.sala

    //2.2 Pedir el usuario con idUsuario pero no lo guardo, solo compruebo si es vip o no, si es vip aplico descuento
    return fetch("https://backend-despliegue-atum.onrender.com/api/usuarios/" + idUsuario + "/")
  })
  .then((res) => {
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    return res.json();
  })
  .then((dataUsuario) => {
    if (dataUsuario.rol === "VIP") {
      precio = Number((precio * 0.85).toFixed(2)); // -15% para VIP, redondeado a 2 decimales (la API no acepta mas)
    }

    //2.3 pedir los asientos de la sala. hay que filtrar porque la api me da todos de todas las salas
    return fetch("https://backend-despliegue-atum.onrender.com/api/asientos/", {
    })
  })
  .then((res) => {
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    return res.json();
  })
  .then((dataAsientos) => {
    dataAsientos.forEach(asiento => {
      if(asiento.sala == sala){ //asiento.sala es la sala de cada asiento (viene de la API). sala es la de mi sesion (la guarde en el .then de la sesion)
        asientosSala.push(asiento)
      }
    });

    //2.4 De todas las entradas vendidas, me quedo con las de mi sesion y apunto su asiento
    return fetch("https://backend-despliegue-atum.onrender.com/api/entradas/", {
    })
  })
  .then((res) => {
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    return res.json();
  })
  .then((dataEntradasVend) => {
    dataEntradasVend.forEach( entrada => {
        if(entrada.sesion == Number(sesionActual)){ //number porque localstorage manda en formato texto
            asientosOcupados.push(entrada.asiento) //aqui no se mete el asiento entero, solo su id
        }
    });

    //3.Pintar los asientos, que seran botones
    
const mapaAsientos = document.getElementById("mapa-asientos")

asientosSala.forEach(asiento => {
    //3.1 creo el boton
    const boton = document.createElement("button")
    boton.classList.add("asiento")

    //3.2 si su id esta en la lista de ocupados, gris y no se puede pulsar. Si no, libre
    if(asientosOcupados.includes(asiento.id)){
        boton.classList.add("ocupado")
        boton.disabled = true
    } else {
        boton.classList.add("libre")
    }

    //3.3 le pego dos etiquetas al boton, para saber luego que asiento es
    boton.setAttribute("data-id", asiento.id)                          //para guardar la entrada en la API
    boton.setAttribute("data-nombre", asiento.fila + asiento.numero)   //para el resumen, ej: "A5"

    //3.4 al pulsarlo se selecciona o se quita (solo los libres, los ocupados estan disabled)
    //esta aqui porque fuera de estas llaves js no sabe que es boton (los asientos)
    boton.addEventListener("click", alternar)

    //3.5 lo meto en la pagina
    mapaAsientos.appendChild(boton)
});

  })
  .catch((err) => {
    console.error("Error en fetch:", err);
  });




//4. seleccionar y quitar asientos
function alternar(evento) {
   //no crea nada, coge el que se acaba de pulsar de los que se han creado arriba
  const boton = evento.target //el asiento que acaban de pulsar

  //4.1 si quiere uno nuevo pero ya los ha elegido todos, aviso y salgo
  if (boton.classList.contains("libre") && seleccionados >= Number(cantidadEntradas)) {
    alert("Ya has elegido todos tus asientos. Quita uno si quieres cambiarlo.")
    return
  }

  //4.2 si estaba libre, lo selecciono y sumo. Si no, lo libero y resto
  if (boton.classList.contains("libre")) {
    boton.classList.remove("libre")
    boton.classList.add("seleccionado")
    seleccionados++
  } else {
    boton.classList.remove("seleccionado")
    boton.classList.add("libre")
    seleccionados--
  }

  //4.3 actualizo los numeros de la pagina
  const restantes = Number(cantidadEntradas) - seleccionados
  textoSeleccionados.textContent = seleccionados
  textoRestantes.textContent = restantes

  //4.4 confirmar solo funciona cuando no queda ninguno por elegir, activa y desactiva
  if(restantes !== 0){
    btnConfirmar.disabled = true   //quedan por elegir: apagado
} else {
    btnConfirmar.disabled = false  //ya estan todos: encendido
}
}


//5. Al pulsar Confirmar pasan tres cosas, en este orden:
/* 1. Creo la compra: quien paga y cuanto. La API me devuelve su numero (id)
   2. Creo una entrada por cada asiento, con ese numero de compra
   3. Cuando estan todas guardadas, voy al resumen */


btnConfirmar.addEventListener("click", confirmarCompra)

function confirmarCompra(){
    //5.1 cojo todos los asientos que ha elegido
    const elegidos = document.querySelectorAll(".asiento.seleccionado")

    //5.2 creo la compra en la API
    fetch("https://backend-despliegue-atum.onrender.com/api/compras/", {
        method: "POST",                                    
        headers: { "Content-Type": "application/json" },   
        body: JSON.stringify({         
            //El id y la fecha no los envio, la API los pone sola                    
            usuario: Number(idUsuario),
            precio_total: Number((precio * elegidos.length).toFixed(2))
          //son estos dos porque es loq ue pide el backend
          })
    })
        .then((res) => {
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res.json();
    })
    .then((compra) => {
        //5.3 la API me devuelve la compra ya creada, con su id que lo voy a necesitar para el siguiente paso
        let contadorEntradas = 0 //cuantas entradas se han guardado ya
        //esto no es obligtorio que este aqui..solo fuera de el foreach
                //5.4 creo una entrada por cada asiento elegido -> apunta A1,A2B3...
        elegidos.forEach(boton => {
            fetch("https://backend-despliegue-atum.onrender.com/api/entradas/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    compra: compra.id,
                    sesion: Number(sesionActual),
                    asiento: Number(boton.getAttribute("data-id")), //este atributo lo he definido arriba ala hora de crear los asientos
                    precio_final: precio
                })
            })
              .then((res) => { 
                if (!res.ok) {
                    throw new Error(`HTTP ${res.status}: ${res.statusText}`);
                }
                //5.5 una entrada mas guardada. Cuando estan todas, llamo a irAlResumen
                contadorEntradas++
                if (contadorEntradas == elegidos.length) {
                    irAlResumen(compra, elegidos)
                }
            })
            .catch((err) => {
                console.error("Error al guardar la entrada:", err);
                alert("No se ha podido guardar una de tus entradas.")
            }) 
        });
    })
    .catch((err) => {
        console.error("Error al comprar:", err);
        alert("No se ha podido completar la compra. Inténtalo de nuevo.")
    });
}

//6. Ir al resumen esto hace dos cosas -->
/* 1.Mete en el localstorage lo que la pagina de el resumen tiene que enseñar
2. cambia de pagina a resumen.html */

function irAlResumen(compra, elegidos){
/*   elegidos se usa 1 vez: para sacar los nombres.
compra se usa 2 veces: para el total y el número de compra. */

    //6.1 apunto el nombre de cada asiento elegido, ej: "A5"
    const nombresAsientos = []
    elegidos.forEach(boton => { //elegidos lo hemos cogido con queryselec...
        nombresAsientos.push(boton.getAttribute("data-nombre")) //B4
    });

    //6.2 junto todo en un objeto
    const resumen = {
        asientos: nombresAsientos,
        precioEntrada: precio.toFixed(2),
        precioTotal: compra.precio_total,
        idCompra: compra.id
    }

    //6.3 lo guardo como texto y cambio de pagina
    localStorage.setItem("resumen-compra", JSON.stringify(resumen))
    window.location.href = "resumen.html"
}

/* "Al confirmar, cojo los asientos elegidos y creo la compra 
con el usuario y el total. La API me devuelve su id, y con él 
creo una entrada por cada asiento. Un contador suma cada entrada 
guardada y, cuando están todas, apunto los nombres de los asientos, 
guardo el resumen en el localStorage y paso a la página siguiente." */





