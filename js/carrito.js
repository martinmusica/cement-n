import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";
import {
    eliminarDelCarrito,
    aumentarCantidad,
    disminuirCantidad,
    vaciarCarrito
} from "./funcionesCarrito.js";

const contenedorCarrito = document.getElementById("contenedor-carrito");
const total = document.getElementById("total");

const btnVaciar = document.getElementById("vaciar-carrito");
const btnFinalizar = document.getElementById("finalizar-compra");

function mostrarCarrito() {

    const carrito = obtenerCarrito();

    contenedorCarrito.innerHTML = "";

    if (carrito.length === 0) {

        contenedorCarrito.innerHTML = `
            <h2 style="text-align:center; margin:40px 0;">
                El carrito está vacío
            </h2>
        `;

        total.textContent = "Total: $0";

        return;
    }

    let totalCompra = 0;

    carrito.forEach(producto => {

        totalCompra += producto.precio * producto.cantidad;

        const card = document.createElement("article");

        card.classList.add("card-carrito");

        card.innerHTML = `

            <img src="${producto.imagen}" alt="${producto.nombre}">

            <div class="info-carrito">

                <h2>${producto.nombre}</h2>

                <p>$${producto.precio.toLocaleString("es-AR")}</p>

                <div class="cantidad">

                    <button class="btn-restar">−</button>

                    <span>${producto.cantidad}</span>

                    <button class="btn-sumar">+</button>

                </div>

                <button class="btn-eliminar">
                    Eliminar
                </button>

            </div>

        `;

        card.querySelector(".btn-sumar").addEventListener("click", () => {

            aumentarCantidad(producto.id);

            actualizarContador();

            mostrarCarrito();

        });

        card.querySelector(".btn-restar").addEventListener("click", () => {

            disminuirCantidad(producto.id);

            actualizarContador();

            mostrarCarrito();

        });

        card.querySelector(".btn-eliminar").addEventListener("click", () => {

            eliminarDelCarrito(producto.id);

            actualizarContador();

            mostrarCarrito();

        });

        contenedorCarrito.appendChild(card);

    });

    total.textContent = `Total: $${totalCompra.toLocaleString("es-AR")}`;

}

// BOTÓN VACIAR CARRITO

btnVaciar.addEventListener("click", () => {

    if (confirm("¿Vaciar el carrito?")) {

        vaciarCarrito();

        actualizarContador();

        mostrarCarrito();

    }

});

// BOTÓN FINALIZAR COMPRA

btnFinalizar.addEventListener("click", () => {

    const carrito = obtenerCarrito();

    if (carrito.length === 0) {

        alert("El carrito está vacío");

        return;

    }

    alert("¡Gracias por tu compra!");

    vaciarCarrito();

    actualizarContador();

    mostrarCarrito();

});

// CARGAR CARRITO AL INICIAR

mostrarCarrito();
actualizarContador();