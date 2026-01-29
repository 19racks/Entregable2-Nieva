// Productos disponibles
const productos = [
    { id: 1, nombre: "Remera", precio: 5000 },
    { id: 2, nombre: "Pantalón", precio: 8000 },
    { id: 3, nombre: "Zapatillas", precio: 15000 }
];

// Elementos del DOM
const listaProductos = document.getElementById("lista-productos");
const carritoHTML = document.getElementById("carrito");
const totalHTML = document.getElementById("total");
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador") || { textContent: "" };
const btnVaciar = document.getElementById("vaciar");
const btnFinalizar = document.getElementById("finalizar");

// Carrito (se carga desde localStorage)
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Mostrar productos
productos.forEach(producto => {
    const div = document.createElement("div");
    div.innerHTML = `
        <p>${producto.nombre} - $${producto.precio}</p>
        <button>Agregar</button>
    `;

    div.querySelector("button").addEventListener("click", () => {
        agregarAlCarrito(producto);
    });

    listaProductos.appendChild(div);
});

// Agregar producto
function agregarAlCarrito(producto) {
    carrito.push(producto);
    actualizarCarrito();
    mensaje.textContent = `${producto.nombre} agregado al carrito`;
}

// Actualizar carrito + guardar
function actualizarCarrito() {
    carritoHTML.innerHTML = "";

    let total = 0;

    carrito.forEach(producto => {
        const li = document.createElement("li");
        li.textContent = `${producto.nombre} - $${producto.precio}`;
        carritoHTML.appendChild(li);
        total += producto.precio;
    });

    totalHTML.textContent = `Total: $${total}`;
    contador.textContent = `Productos en el carrito: ${carrito.length}`;

    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Vaciar carrito con confirm
btnVaciar.addEventListener("click", () => {
    if (carrito.length === 0) {
        mensaje.textContent = "No se puede vaciar el carrito porque está vacío";
        return;
    }

    // Confirmación antes de vaciar
    const seguro = confirm("¿Estás seguro de que querés vaciar el carrito?");
    if (seguro) {
        carrito = [];
        actualizarCarrito();
        mensaje.textContent = "Carrito vaciado";
    } else {
        mensaje.textContent = "Se canceló la acción";
    }
});

// Finalizar compra
btnFinalizar.addEventListener("click", () => {
    if (carrito.length === 0) {
        mensaje.textContent = "No se puede finalizar la compra porque el carrito está vacío";
        return;
    }
    carrito = [];
    actualizarCarrito();
    mensaje.textContent = "Compra finalizada con éxito";
});

// Cargar carrito al iniciar
actualizarCarrito();
