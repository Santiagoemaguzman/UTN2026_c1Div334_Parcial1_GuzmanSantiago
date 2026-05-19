//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{
    const productos = localStorage.getItem("productos")
    if (productos) {
        return JSON.parse(productos);
    } else {
        return [];
    }
}

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    localStorage.setItem("productos", JSON.stringify(carrito));
}



function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;
    let contenedorPadreProducto = elementoClickeado.parentElement;

    let nombreComida = contenedorPadreProducto.querySelector(".nombre-producto").textContent;
    let precioComida= contenedorPadreProducto.querySelector(".precio-producto").textContent;
     
    let carritoActual = obtenerCarrito();
    
    let comidaEncontrado = carritoActual.find(comida =>
        comida.nombre === nombreComida
    );

    if(comidaEncontrado){
        comidaEncontrado.cantidad+=1;
    }
    else{
        carritoActual.push({
            nombre: nombreComida,
            precio: precioComida,
            cantidad: 1
        });
    }

    // el alert de cuando se agrega.
    alert(`Una: ${nombreComida} se agrego al carrito ;)`);

    // En teoria el Mostrar carrito o el estado del mismo antes de guardar
    console.log(carritoActual);
    // Si todo salio bien --> guardaddo del mismo
    guardarCarrito(carritoActual);
    
}

function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;
}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});
